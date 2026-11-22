/**
 * WITSML acquisition log → RESQML `WellboreFrame` import.
 *
 * One entry point, {@link importLogToFrame}, turns a set of log channels
 * (scalar curves AND N-D array channels such as UDAR azimuthal resistivity
 * `[station, spacing, frequency, azimuth-bin]`) sampled on a common index into
 * the RESQML side of the WITSML/RESQML bridge, on ANY supported RESQML line:
 *
 *   WellboreFrame(Representation)            ← index (MD) nodes
 *     └─ ContinuousProperty per channel      ← values; N-D ones carry
 *                                              `AxisDefinition[]` (3.0.0) or
 *                                              the 2.x `ExtraMetadata` fallback
 *
 * The WITSML objects stay the source of truth: the frame links back through
 * `WitsmlLog` (3.0.0) and the property arrays carry the chunk hint the store
 * needs for station-wise appends (ETP `preferredSubarrayDimensions`).
 *
 * Adapters bring the two acquisition shapes onto {@link LogChannelInput}:
 *   - {@link axisFromWitsml}: WITSML 2.x `LogChannelAxis`
 *     (AxisStart/AxisSpacing/AxisCount) → lattice {@link AxisSpec};
 *   - {@link regroupArrayCurves}: DLIS/LAS `MNEM[k]` scalar columns (as
 *     `parseDlis` flattens array channels) → one `[rows, …shape]` channel.
 */

import type { BuiltObject, ResqmlVersion } from "../builders/core";
import { newUuid } from "../builders/core";
import { AxisSpec, NdPropertySpec, buildNdContinuousProperty, defaultChunk } from "../builders/tensor";
import { buildWellboreFrame } from "../builders/wellbore";
import type { LasCurve, ParsedLas } from "./las";

/** One log channel (scalar or array) sampled on the frame index. */
export interface LogChannelInput {
    mnemonic: string;
    /** Property kind (PWLS-canonicalised upstream; e.g. "gamma ray", "resistivity"). */
    kind: string;
    uom: string;
    /** Row-major values, `product(dimensions)` long. */
    values: number[];
    /** `[rows, …axis counts]`; default `[values.length]` (scalar). */
    dimensions?: number[];
    /** One per `dimensions[1..]`. Unnamed ordinal axes are synthesised when omitted. */
    axes?: AxisSpec[];
    /** Chunk shape hint; default one row slab. */
    chunkDimensions?: number[];
    nullValue?: number;
    /** 3.0.0 `PropertyKind` object reference. */
    propertyKind?: { uuid: string; title?: string };
}

export interface LogToFrameSpec {
    version?: ResqmlVersion;
    hdfUuid: string;
    originator?: string;
    /** Frame index (measured depth per row). */
    nodeMd: number[];
    mdUom?: string;
    /** 2.x: trajectory the frame is sampled along (required on 2.x lines). */
    trajectoryUuid?: string;
    trajectoryType?: string;
    interpretationUuid?: string;
    interpretationType?: string;
    /** 3.0.0: the `Wellbore` feature. */
    wellboreUuid?: string;
    /** The WITSML `Log` / `ChannelSet` being imported (3.0.0 `WitsmlLog`). */
    witsmlLog?: { uuid: string; title?: string; qualifiedType?: string };
    /** Reuse an existing frame (only properties are emitted). */
    frameUuid?: string;
    /** UUID to assign to the frame being created (default: random). Ignored with `frameUuid`. */
    newFrameUuid?: string;
    frameTitle?: string;
    /** Frame still receiving appends (3.0.0 `GrowingObject.IsActive`). */
    growing?: boolean;
    channels: LogChannelInput[];
}

export interface LogToFrameResult {
    /** Objects + arrays in store order (frame, [MD channel], properties). */
    parts: BuiltObject[];
    frameUuid: string;
    /** 3.0.0 only: the MD `ReferenceChannel` property UUID. */
    referenceChannelUuid?: string;
    propertyUuids: string[];
}

/** WITSML 2.x `LogChannelAxis` (regular lattice) → {@link AxisSpec}. */
export function axisFromWitsml(axis: {
    AxisCount: number | string;
    AxisName?: string;
    AxisPropertyKind?: string;
    AxisStart?: number;
    AxisSpacing?: number;
    AxisUom?: string;
}): AxisSpec & { count: number } {
    const count = Number(axis.AxisCount);
    const hasLattice = typeof axis.AxisStart === "number" && typeof axis.AxisSpacing === "number";
    return {
        count,
        name: axis.AxisName ?? axis.AxisPropertyKind,
        uom: axis.AxisUom,
        ...(hasLattice ? { values: { start: axis.AxisStart as number, step: axis.AxisSpacing as number } } : {}),
    };
}

const ARRAY_CURVE_RE = /^(.*)\[(\d+)\]$/;

/**
 * Regroup `MNEM[k]` scalar curves (how `parseDlis` flattens DLIS array
 * channels) into one N-D {@link LogChannelInput} per base mnemonic, shaped
 * `[rows, …shape]` where `shape` comes from `arrayShapes` (DLIS `DIMENSION`)
 * or defaults to `[k]`. Scalar curves pass through unchanged. `kindOf` maps a
 * mnemonic to its property kind.
 */
export function regroupArrayCurves(
    curves: LasCurve[],
    kindOf: (mnemonic: string) => string,
    arrayShapes: Record<string, number[]> = {},
    nullValue?: number,
): LogChannelInput[] {
    const out: LogChannelInput[] = [];
    const groups = new Map<string, { curve: LasCurve; k: number }[]>();
    for (const c of curves) {
        const m = ARRAY_CURVE_RE.exec(c.mnemonic);
        if (!m) {
            out.push({ mnemonic: c.mnemonic, kind: kindOf(c.mnemonic), uom: c.unit, values: c.data, nullValue });
            continue;
        }
        const base = m[1];
        const list = groups.get(base) ?? [];
        list.push({ curve: c, k: Number(m[2]) });
        groups.set(base, list);
    }
    for (const [base, members] of groups) {
        members.sort((a, b) => a.k - b.k);
        const rows = members[0].curve.data.length;
        const shape = arrayShapes[base] ?? [members.length];
        const perRow = shape.reduce((a, b) => a * b, 1);
        if (perRow !== members.length) {
            throw new Error(`Array channel ${base}: ${members.length} columns do not fill shape [${shape.join(", ")}]`);
        }
        // Interleave columns → row-major [rows, …shape].
        const values = new Array<number>(rows * perRow);
        for (let r = 0; r < rows; r++) {
            for (let k = 0; k < perRow; k++) values[r * perRow + k] = members[k].curve.data[r];
        }
        out.push({
            mnemonic: base,
            kind: kindOf(base),
            uom: members[0].curve.unit,
            values,
            dimensions: [rows, ...shape],
            axes: shape.map((_, i) => ({ name: `component ${i + 1}`, role: "component" as const })),
            nullValue,
        });
    }
    return out;
}

/** Channels of a parsed LAS/DLIS document (index curve excluded), arrays regrouped. */
export function channelsFromParsedLog(las: ParsedLas, kindOf: (mnemonic: string) => string): LogChannelInput[] {
    return regroupArrayCurves(las.curves.slice(1), kindOf, las.arrayShapes ?? {}, las.nullValue);
}

/** Ordinal axes for the extra dimensions when the channel declares none. */
function axesFor(ch: LogChannelInput, dims: number[]): AxisSpec[] {
    if (ch.axes && ch.axes.length) return ch.axes;
    return dims.slice(1).map((_, i) => ({ name: `axis ${i + 1}` }));
}

/**
 * Import log channels onto a RESQML wellbore frame. Each channel becomes a
 * `ContinuousProperty` on the frame nodes; array channels carry their axes.
 * Throws when a channel's row count disagrees with `nodeMd`.
 */
export function importLogToFrame(spec: LogToFrameSpec): LogToFrameResult {
    const v = spec.version;
    const rows = spec.nodeMd.length;
    if (v !== "3.0.0" && !spec.frameUuid && !spec.trajectoryUuid) {
        throw new Error("trajectoryUuid is required to build a 2.x WellboreFrameRepresentation");
    }

    const parts: BuiltObject[] = [];
    let frameUuid = spec.frameUuid;
    let referenceChannelUuid: string | undefined;
    if (!frameUuid) {
        frameUuid = spec.newFrameUuid ?? newUuid();
        const frame = buildWellboreFrame({
            uuid: frameUuid,
            title: spec.frameTitle ?? spec.witsmlLog?.title ?? "Well log frame",
            hdfUuid: spec.hdfUuid,
            version: v,
            trajectoryUuid: spec.trajectoryUuid ?? "",
            trajectoryType: spec.trajectoryType,
            interpretationUuid: spec.interpretationUuid,
            interpretationType: spec.interpretationType,
            wellboreUuid: spec.wellboreUuid,
            nodeMd: spec.nodeMd,
            mdUom: spec.mdUom,
            witsmlLog: spec.witsmlLog,
            growing: spec.growing,
            originator: spec.originator,
        });
        parts.push(...frame.parts);
        referenceChannelUuid = frame.referenceChannel?.object.Uuid;
    }

    const propertyUuids: string[] = [];
    for (const ch of spec.channels) {
        const dims = ch.dimensions ?? [ch.values.length];
        if (dims[0] !== rows) {
            throw new Error(`Channel ${ch.mnemonic} has ${dims[0]} rows but the frame has ${rows} nodes`);
        }
        const nd: NdPropertySpec = {
            title: ch.mnemonic,
            hdfUuid: spec.hdfUuid,
            version: v,
            supportingRepUuid: frameUuid,
            supportingRepType: "obj_WellboreFrameRepresentation",
            kind: ch.kind,
            propertyKind: ch.propertyKind,
            uom: ch.uom,
            mnemonic: ch.mnemonic,
            dimensions: dims,
            axes: dims.length > 1 ? axesFor(ch, dims) : [],
            values: ch.values,
            chunkDimensions: ch.chunkDimensions ?? defaultChunk(dims),
            nullValue: ch.nullValue,
            indexable: "nodes",
            originator: spec.originator,
        };
        const built = buildNdContinuousProperty(nd);
        propertyUuids.push(built.object.Uuid);
        parts.push(built);
    }

    return { parts, frameUuid, referenceChannelUuid, propertyUuids };
}
