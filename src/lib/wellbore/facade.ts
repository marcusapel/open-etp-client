/**
 * `WellboreBridge` — the user-friendly facade over the wellbore converters.
 *
 * Hides the WITSML-vs-RESQML split behind a small, discoverable API so callers
 * do not have to remember which store each object belongs to (see
 * `rddmsmg/rddms/WellboreDdmsReplacement.md` §3/§4). The rule it encodes:
 *
 *   - raw well inputs (LAS/CSV curves, headers, surveys) → **WITSML**;
 *   - geomodelling views (feature/interpretation, trajectory geometry, sampled
 *     logs) → **RESQML** that *references/derives from* the WITSML source.
 *
 * Accumulate with the fluent methods, then call {@link build} to get two
 * ready-to-send payloads: `witsml` (→ `PUT /dataspaces/{dataspaceId}/import/witsml`) and `resqml`
 * (→ `resources.put` + `arrays.put`).
 */

import type { DataObject, DataArrayInput } from "../builders/types";
import type { ResqmlVersion } from "../builders/core";
import { versionInfo } from "../builders/core";
import { parseLas } from "./las";
import { parseDlis } from "./dlis";
import { lasToWitsml } from "./witsmlChannels";
import { bridgeWellbore, type WitsmlWellboreRef, type WellboreDomain } from "./bridge";
import { buildMdDatum, buildWellboreTrajectory, type TrajectoryStation } from "./trajectory";
import { projectChannelOntoFrame, type LogCurveInput } from "./logProject";
import { channelsFromParsedLog, importLogToFrame, type LogToFrameResult, type LogToFrameSpec } from "./logToFrame";
import type { ParsedLas } from "./las";

export interface WellboreBridgeOptions {
    /** External-part (HDF) proxy UUID that owns the emitted RESQML arrays. */
    hdfUuid: string;
    /** RESQML schema line for emitted RESQML objects. */
    version?: ResqmlVersion;
    /** Citation originator stamped on every emitted object. */
    originator?: string;
}

/** Two store-scoped payloads produced by {@link WellboreBridge.build}. */
export interface WellborePayload {
    witsml: { objects: DataObject[]; arrays: DataArrayInput[] };
    resqml: { objects: DataObject[]; arrays: DataArrayInput[] };
}

export class WellboreBridge {
    private readonly opts: WellboreBridgeOptions;
    private readonly witsmlObjects: DataObject[] = [];
    private readonly witsmlArrays: DataArrayInput[] = [];
    private readonly resqmlObjects: DataObject[] = [];
    private readonly resqmlArrays: DataArrayInput[] = [];
    /** Parsed LAS/DLIS documents by the WITSML `ChannelSet` UUID they became. */
    private readonly importedLogs = new Map<string, ParsedLas>();

    constructor(opts: WellboreBridgeOptions) {
        this.opts = opts;
    }

    private importParsed(parsed: ParsedLas, opts: { wellboreUuid?: string; title?: string }): { channelSetUuid: string; mnemonics: string[] } {
        const { objects, arrays } = lasToWitsml(parsed, {
            originator: this.opts.originator,
            wellboreUuid: opts.wellboreUuid,
            title: opts.title,
        });
        this.witsmlObjects.push(...objects);
        this.witsmlArrays.push(...arrays);
        const set = objects.find((o) => o.$type === "witsml21.ChannelSet");
        const channelSetUuid = (set?.Uuid as string) ?? "";
        if (channelSetUuid) this.importedLogs.set(channelSetUuid, parsed);
        return { channelSetUuid, mnemonics: parsed.curves.map((c) => c.mnemonic) };
    }

    /** Import a LAS 2.0 document as WITSML `ChannelSet` + `Channel`s (raw data → WITSML). */
    importLas(text: string, opts: { wellboreUuid?: string; title?: string } = {}): { channelSetUuid: string; mnemonics: string[] } {
        return this.importParsed(parseLas(text), opts);
    }

    /** Import a DLIS (RP66 V1) blob as WITSML `ChannelSet` + `Channel`s (raw data → WITSML). */
    importDlis(
        input: Uint8Array | string,
        opts: { wellboreUuid?: string; title?: string; frameName?: string } = {},
    ): { channelSetUuid: string; mnemonics: string[] } {
        const bytes = typeof input === "string" ? Buffer.from(input, "base64") : input;
        return this.importParsed(parseDlis(bytes, { frameName: opts.frameName, title: opts.title }), opts);
    }
    linkWitsmlWellbore(
        witsmlWellbore: WitsmlWellboreRef,
        opts: { title?: string; domain?: WellboreDomain } = {},
    ): { featureUuid: string; interpretationUuid?: string } {
        const { feature, interpretation } = bridgeWellbore({
            version: this.opts.version,
            originator: this.opts.originator,
            witsmlWellbore,
            title: opts.title,
            domain: opts.domain,
        });
        this.resqmlObjects.push(feature);
        if (interpretation) this.resqmlObjects.push(interpretation);
        return {
            featureUuid: feature.Uuid,
            // undefined on 3.0.0 (no interpretation layer; link the feature).
            interpretationUuid: interpretation?.Uuid,
        };
    }

    /**
     * Convert WITSML survey stations into a RESQML trajectory (min-curvature
     * geometry). On 2.0.1 an MdDatum at `origin` is emitted when none is given.
     */
    convertTrajectory(
        stations: TrajectoryStation[],
        opts: {
            /** Local CRS of the control points. */
            crsUuid: string;
            /** Existing MD datum (2.0.1); derived at `origin` when omitted. */
            mdDatumUuid?: string;
            title?: string;
            interpretationUuid?: string;
            /** 3.0.0: the `WellboreFeature` the trajectory belongs to. */
            wellboreUuid?: string;
            origin?: { x: number; y: number; z: number };
            mdUom?: string;
        },
    ): { trajectoryUuid: string; mdDatumUuid?: string } {
        const title = opts.title ?? "Trajectory";
        let mdDatumUuid = opts.mdDatumUuid;
        if (!mdDatumUuid && versionInfo(this.opts.version).arrays !== "external") {
            const datum = buildMdDatum({
                title: `${title} MD datum`,
                version: this.opts.version,
                originator: this.opts.originator,
                crsUuid: opts.crsUuid,
                location: opts.origin,
            });
            this.resqmlObjects.push(datum.object);
            mdDatumUuid = datum.object.Uuid;
        }
        const built = buildWellboreTrajectory({
            title,
            hdfUuid: this.opts.hdfUuid,
            version: this.opts.version,
            originator: this.opts.originator,
            crsUuid: opts.crsUuid,
            stations,
            origin: opts.origin,
            mdUom: opts.mdUom,
            interpretationUuid: opts.interpretationUuid,
            wellboreUuid: opts.wellboreUuid,
            mdDatumUuid,
        });
        for (const part of built.parts) {
            this.resqmlObjects.push(part.object);
            this.resqmlArrays.push(...part.arrays);
        }
        return { trajectoryUuid: built.object.Uuid, mdDatumUuid };
    }

    /** Sample a WITSML curve onto a RESQML frame as a PWLS-typed `ContinuousProperty`. */
    projectCurve(spec: {
        trajectoryUuid: string;
        nodeMd: number[];
        curve: LogCurveInput;
        interpretationUuid?: string;
        frameUuid?: string;
        frameTitle?: string;
    }): { frameUuid: string; propertyUuid: string } {
        const res = projectChannelOntoFrame({
            version: this.opts.version,
            hdfUuid: this.opts.hdfUuid,
            originator: this.opts.originator,
            nodeMd: spec.nodeMd,
            trajectoryUuid: spec.trajectoryUuid,
            interpretationUuid: spec.interpretationUuid,
            curve: spec.curve,
            frameUuid: spec.frameUuid,
            frameTitle: spec.frameTitle,
        });
        this.resqmlObjects.push(...res.objects);
        this.resqmlArrays.push(...res.arrays);
        return { frameUuid: res.frameUuid, propertyUuid: res.propertyUuid };
    }

    /**
     * Import a whole acquisition log (scalar and N-D array channels) onto one
     * RESQML `WellboreFrame` — the WITSML→RESQML frame path for any RESQML line.
     */
    importLogToFrame(spec: Omit<LogToFrameSpec, "version" | "hdfUuid" | "originator">): LogToFrameResult {
        const res = importLogToFrame({
            ...spec,
            version: this.opts.version,
            hdfUuid: this.opts.hdfUuid,
            originator: this.opts.originator,
        });
        for (const p of res.parts) {
            this.resqmlObjects.push(p.object);
            this.resqmlArrays.push(...p.arrays);
        }
        return res;
    }

    /**
     * Frame a previously imported LAS/DLIS document (by its `ChannelSet` UUID):
     * the index curve becomes the frame MD, every other curve a property, and
     * DLIS array channels are regrouped into tensors. The WITSML set is linked
     * as `WitsmlLog` on 3.0.0.
     */
    frameFromImportedLog(
        channelSetUuid: string,
        opts: Omit<LogToFrameSpec, "version" | "hdfUuid" | "originator" | "nodeMd" | "channels" | "witsmlLog"> & {
            kindOf: (mnemonic: string) => string;
        },
    ): LogToFrameResult {
        const parsed = this.importedLogs.get(channelSetUuid);
        if (!parsed) throw new Error(`No imported log for ChannelSet ${channelSetUuid}`);
        const index = parsed.curves[0];
        if (!index) throw new Error("Imported log has no index curve");
        const { kindOf, ...rest } = opts;
        return this.importLogToFrame({
            ...rest,
            nodeMd: index.data,
            mdUom: rest.mdUom ?? index.unit,
            witsmlLog: { uuid: channelSetUuid, title: parsed.wellName, qualifiedType: "witsml21.ChannelSet" },
            channels: channelsFromParsedLog(parsed, kindOf),
        });
    }

    /** Return the two store-scoped payloads accumulated so far. */
    build(): WellborePayload {
        return {
            witsml: { objects: this.witsmlObjects, arrays: this.witsmlArrays },
            resqml: { objects: this.resqmlObjects, arrays: this.resqmlArrays },
        };
    }
}
