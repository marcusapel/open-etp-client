// ============================================================================
// Copyright 2019-2026 Open ETP Client contributors. All rights reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ============================================================================

/**
 * OSDU *Wellbore DDMS*-compatible REST shim.
 *
 * A thin domain lane that lets existing Wellbore-DDMS consumers keep their
 * `POST /ddms/v3/welllogs/...` surface while the data lives natively in RDDMS
 * (WITSML 2.1 wells/logs + a thin RESQML geomodelling graph). See the design
 * record `rddmsmg/rddms/WellboreDdmsReplacement.md` §5.2/§8.
 *
 * The routes reuse the pure converters under `src/lib/wellbore/` and the
 * established ETP write path:
 *
 *   - `POST /ddms/v3/welllogs/las|csv` — parse LAS/CSV → WITSML `ChannelSet` +
 *     `Channel`s and store the objects **over the existing `/witsml/store`**
 *     (§8 step 3). Curve *bulk* columns are returned as descriptors and written
 *     via the Protocol-6 `PutParts` path (§8 step 4, server-touching) — they are
 *     not persisted here.
 *   - `GET /ddms/v3/welllogs/{id}/las` — read the stored `ChannelSet` + channels
 *     back into LAS 2.0 text.
 *   - `POST /ddms/v3/wellbores/resqml` — author a **native, design-first** RESQML
 *     wellbore (a planned well with no WITSML backing): a standalone
 *     `WellboreFeature` + `WellboreInterpretation` onto which trajectory and log
 *     frames are later hung. Lets a well be designed in RESQML *before* it is
 *     drilled.
 *   - `POST /ddms/v3/wellbores/{id}/resqml` — bridge an existing WITSML wellbore
 *     into the RESQML graph (`WellboreFeature` + `WellboreInterpretation`),
 *     binding the design-first (or freshly created) RESQML well to its
 *     authoritative WITSML wellbore once it is drilled and sampled.
 *   - `POST /ddms/v3/wellboretrajectories/{id}/resqml` — build a
 *     `WellboreTrajectoryRepresentation` (min-curvature geometry) from survey
 *     stations.
 *   - `POST /ddms/v3/welllogs/{id}/resqml` — author a `WellboreFrameRepresentation`
 *     (MD nodes) + one `ContinuousProperty` per curve.
 *
 * **Identity model.** A well may begin in either store — drilled-and-sampled in
 * WITSML, or designed in RESQML — and the two cross-reference each other. Both
 * are *representations of one physical well*; in OSDU that single identity is
 * the `master-data--Well` / `master-data--Wellbore` record, so whichever store
 * is authoritative the catalog identity stays single (the same identity-vs-
 * representation split used for CRS reference-data vs. geometry placement).
 */

import {
    BadRequestException,
    Body,
    Controller,
    Get,
    Param,
    Post,
    Query,
    Req,
    UseGuards
} from "@nestjs/common";

import {
    ApiBearerAuth,
    ApiBody,
    ApiForbiddenResponse,
    ApiHeader,
    ApiInternalServerErrorResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiQuery,
    ApiTags
} from "@nestjs/swagger";

import {
    ArrayMaxSize,
    IsArray,
    IsIn,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
    Matches,
    MaxLength,
    ValidateNested
} from "class-validator";
import { Type } from "class-transformer";

import express from "express";

import {
    DataObject as EtpDataObject,
    Energistics,
    EtpUri,
    IArrayId,
    ResqmlClient,
    URI
} from "../../client/ResqmlClient";

import { IDataArray } from "../../common/EtpTypes";

import {
    HasBearerGuard,
    HasDataPartitionGuard,
    createSession,
    dataspaceNamePattern,
    errorMessageSchema,
    extractDataPartitionId,
    extractToken,
    httpErrorFromEtpError,
    partitionPattern,
    patternString,
    swaggerServers,
    transactionIdQueryParam
} from "../ControllerUtils";

import { XMLBuilder } from "../../mlTypes/Json2Xml";
import { bigIntToString } from "../../mlTypes/XmlJsonUtil";
import { qualifiedTypeRegex } from "../../common/EtpQualifiedType";

import logging from "../../common/Logging";

import type { DataObject, DataArrayInput } from "../../builders/types";
import { parseLas, serializeLas, type ParsedLas, type LasCurve } from "../../wellbore/las";
import { lasToWitsmlChannelSetXml } from "../../wellbore/witsmlChannels";
import { parseCsvLog, parsedToCbt } from "../../wellbore/csv";
import { parseDlis } from "../../wellbore/dlis";
import { bridgeWellbore } from "../../wellbore/bridge";
import { buildWellboreTrajectory, type TrajectoryStation } from "../../wellbore/trajectory";
import { buildWellboreFrame } from "../../builders/wellbore";
import { buildContinuousProperty } from "../../builders/property";

import WitsmlController from "../witsml.module/Witsml.controller";

const logger = logging.getLogger("EtpClient");

const partitionId = process.env.DATA_PARTITION_ID ?? "data-partition-id";

// ── Request DTOs ────────────────────────────────────────────────────────────

/** Log wire formats accepted by the single ingest/export route. */
const LOG_FORMATS = ["las", "csv", "dlis"] as const;
type LogFormat = (typeof LOG_FORMATS)[number];

/**
 * Ingest a well log in any supported wire format through **one** route.
 *
 * `format` is the discriminator flag (`las` | `csv` | `dlis`, …) so adding a new
 * log format never adds a new Swagger route. `data` carries the raw document
 * (LAS/CSV text, or a base64-encoded DLIS blob); the `csv*` fields are honoured
 * only when `format === "csv"` and ignored otherwise.
 */
class WellLogIngestDto {
    @IsString()
    @IsNotEmpty()
    @Matches(dataspaceNamePattern)
    dataspace!: string;

    @IsIn(LOG_FORMATS as unknown as string[])
    format!: LogFormat;

    /** Raw log document: LAS 2.0 text, CSV table, or a base64-encoded DLIS blob (matching `format`). */
    @IsString()
    @IsNotEmpty()
    @MaxLength(50_000_000)
    data!: string;

    @IsOptional()
    @IsString()
    wellboreUuid?: string;

    @IsOptional()
    @IsString()
    @MaxLength(256)
    title?: string;

    // ── CSV-only options (ignored unless format === "csv") ──
    @IsOptional()
    @IsString()
    @MaxLength(4)
    csvDelimiter?: string;

    @IsOptional()
    @IsNumber()
    csvNullValue?: number;

    @IsOptional()
    @IsString()
    csvIndexColumn?: string;

    // ── Output target (default "channels") ──
    /**
     * Where to land the parsed columns:
     *   - `channels` (default) → WITSML 2.1 `ChannelSet` + `Channel`s (`/witsml/store`);
     *   - `cbt` → RESQML 2.2 / 2.3 `ColumnBasedTable` (`resources.put` + `arrays.put`).
     */
    @IsOptional()
    @IsIn(["channels", "cbt"])
    target?: "channels" | "cbt";

    /** EpcExternalPartReference (HDF proxy) UUID owning the CBT column arrays. Required when `target === "cbt"`. */
    @IsOptional()
    @IsString()
    hdfUuid?: string;

    /** EML 2.3 line for the CBT (`2.2.0`). Ignored unless `target === "cbt"`. */
    @IsOptional()
    @IsIn(["2.2.0"])
    resqmlVersion?: "2.2.0";

    /** Column mnemonics to treat as key/index columns of the CBT (defaults to the index column). */
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    keyColumns?: string[];
}

/** Bridge a WITSML wellbore into the RESQML graph. */
class WellboreResqmlDto {
    @IsString()
    @IsNotEmpty()
    @Matches(dataspaceNamePattern)
    dataspace!: string;

    @IsOptional()
    @IsString()
    @MaxLength(256)
    title?: string;

    @IsOptional()
    @IsString()
    wellboreTitle?: string;

    @IsOptional()
    @IsString()
    qualifiedType?: string;

    @IsOptional()
    @IsIn(["depth", "time", "mixed"])
    domain?: "depth" | "time" | "mixed";
}

/**
 * Author a *native* (design-first) RESQML wellbore — a planned well created in
 * the geomodel before it is drilled, with no WITSML backing object. The emitted
 * WellboreFeature carries no `WitsmlWellbore` reference; trajectory and log
 * frames are later hung off the returned `interpretationUuid`.
 */
class WellDesignResqmlDto {
    @IsString()
    @IsNotEmpty()
    @Matches(dataspaceNamePattern)
    dataspace!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(256)
    title!: string;

    @IsOptional()
    @IsString()
    featureUuid?: string;

    @IsOptional()
    @IsString()
    interpretationUuid?: string;

    @IsOptional()
    @IsIn(["depth", "time", "mixed"])
    domain?: "depth" | "time" | "mixed";
}

/** A single directional-survey station. */
class StationDto implements TrajectoryStation {
    @IsNumber()
    md!: number;

    @IsNumber()
    inclination!: number;

    @IsNumber()
    azimuth!: number;
}

/** Build a RESQML trajectory representation from survey stations. */
class TrajectoryResqmlDto {
    @IsString()
    @IsNotEmpty()
    @Matches(dataspaceNamePattern)
    dataspace!: string;

    @IsString()
    @IsNotEmpty()
    hdfUuid!: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(256)
    title!: string;

    @IsArray()
    @ArrayMaxSize(100_000)
    @ValidateNested({ each: true })
    @Type(() => StationDto)
    stations!: StationDto[];

    @IsOptional()
    @IsString()
    mdUom?: string;

    @IsOptional()
    @IsString()
    interpretationUuid?: string;

    @IsOptional()
    @IsString()
    mdDatumUuid?: string;
}

/** A single log curve to project onto a RESQML wellbore frame as a ContinuousProperty. */
class WellLogCurveDto {
    /** Curve mnemonic / property title (e.g. "TCMR", "T2_DIST"). */
    @IsString()
    @IsNotEmpty()
    @MaxLength(256)
    mnemonic!: string;

    /** RESQML/PWLS property kind (e.g. "nmr porosity", "nmr t2 distribution"). */
    @IsString()
    @IsNotEmpty()
    kind!: string;

    /** Unit of measure ("euc" for dimensionless). */
    @IsString()
    uom!: string;

    /** Curve values, row-major flattened when N-D (length = product of `dimensions`). */
    @IsArray()
    @IsNumber({}, { each: true })
    values!: number[];

    /** Array shape; defaults to `[values.length]` (1-D). Use `[nodeCount, width]` for N-D curves. */
    @IsOptional()
    @IsArray()
    @IsNumber({}, { each: true })
    dimensions?: number[];
}

/**
 * Build a RESQML `WellboreFrameRepresentation` (MD nodes along a trajectory) and
 * one `ContinuousProperty` per curve, backed by external `Float64` arrays. The
 * `:id` is used as the frame UUID.
 */
class WellLogResqmlDto {
    @IsString()
    @IsNotEmpty()
    @Matches(dataspaceNamePattern)
    dataspace!: string;

    /** EpcExternalPartReference (HDF proxy) UUID owning the frame/property arrays. */
    @IsString()
    @IsNotEmpty()
    hdfUuid!: string;

    /** The RESQML trajectory the frame is sampled along. */
    @IsString()
    @IsNotEmpty()
    trajectoryUuid!: string;

    @IsOptional()
    @IsString()
    trajectoryType?: string;

    @IsOptional()
    @IsString()
    interpretationUuid?: string;

    @IsOptional()
    @IsString()
    interpretationType?: string;

    @IsOptional()
    @IsString()
    @MaxLength(256)
    frameTitle?: string;

    /** Measured depth of each frame node, monotonically increasing. */
    @IsArray()
    @IsNumber({}, { each: true })
    nodeMd!: number[];

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => WellLogCurveDto)
    curves!: WellLogCurveDto[];
}

/** Summary of an ETP write (objects + bulk arrays committed). */
interface WriteSummary {
    objects: number;
    arrays: number;
}

/**
 * Wellbore-DDMS-compatible log/trajectory shim exposed over REST.
 *
 * @export
 * @class DdmsWellLogAPI
 */
@ApiBearerAuth("HTTPBearer")
@UseGuards(HasBearerGuard("jwt"))
@ApiHeader({
    name: "data-partition-id",
    description: "Data partition id (ex. 'osdu')",
    schema: {
        type: "string",
        example: partitionId,
        maxLength: 1048,
        pattern: patternString(partitionPattern)
    }
})
@UseGuards(HasDataPartitionGuard())
@ApiTags("Well")
@ApiForbiddenResponse(errorMessageSchema("Forbidden", 403))
@ApiNotFoundResponse(errorMessageSchema("Not found", 404))
@ApiInternalServerErrorResponse(errorMessageSchema(`Unknown Error`, 500))
@Controller("ddms/v3")
export default class DdmsWellLogAPI {
    /** Reuse the proven WITSML store for object (metadata) persistence. */
    private readonly witsml = new WitsmlController();

    /**
     * Ingest a well log in any supported format through a single route. `format`
     * selects the parser (`las` | `csv` | `dlis`); the resulting WITSML `ChannelSet` +
     * `Channel`s are stored over the existing `/witsml/store`. Curve bulk columns
     * are returned as descriptors and written via the Protocol-6 `PutParts` path.
     */
    @Post("welllogs")
    @ApiOperation({
        summary: "Ingest a well log (LAS/CSV/DLIS) as WITSML channels",
        description:
            "Parse a well log into a WITSML 2.1 ChannelSet + Channels and store the objects via " +
            "the existing `/witsml/store` path. Set `format` to select the parser (`las` | `csv` | " +
            "`dlis`) — one route serves every log format, so no route explosion in Swagger. DLIS " +
            "payloads are sent base64-encoded in `data`. The `csv*` options apply only when " +
            "`format` is `csv`. Set `target` to `cbt` to land the columns as a RESQML 2.2/2.3 " +
            "`ColumnBasedTable` (requires `hdfUuid`) instead of WITSML channels. Curve *bulk* " +
            "columns are returned as `arrays` descriptors; persisting them uses the growing-object " +
            "`PutParts` path.",
        servers: swaggerServers
    })
    @ApiBody({ type: WellLogIngestDto })
    @ApiQuery(transactionIdQueryParam)
    @ApiOkResponse({ description: "Channel set stored (objects)" })
    public async ingestWellLog(
        @Body() body: WellLogIngestDto,
        @Query("transactionId") transactionId?: string,
        @Req() request?: express.Request
    ): Promise<Record<string, unknown>> {
        if (body.target === "cbt") {
            if (!body.hdfUuid) {
                throw new BadRequestException("`hdfUuid` is required when `target` is 'cbt'");
            }
            const parsed =
                body.format === "csv"
                    ? parseCsvLog(body.data, {
                        delimiter: body.csvDelimiter,
                        nullValue: body.csvNullValue,
                        indexColumn: body.csvIndexColumn
                    })
                    : body.format === "dlis"
                        ? parseDlis(Buffer.from(body.data, "base64"), { title: body.title })
                        : parseLas(body.data);
            const built = parsedToCbt(parsed, {
                hdfUuid: body.hdfUuid,
                version: body.resqmlVersion,
                title: body.title,
                keyColumns: body.keyColumns
            });
            const written = await this.writeResqmlParts(request, body.dataspace, transactionId, [built]);
            return { tableUuid: built.object.Uuid, ...written };
        }
        const parsed: ParsedLas =
            body.format === "csv"
                ? parseCsvLog(body.data, {
                    delimiter: body.csvDelimiter,
                    nullValue: body.csvNullValue,
                    indexColumn: body.csvIndexColumn
                })
                : body.format === "dlis"
                    ? parseDlis(Buffer.from(body.data, "base64"), { title: body.title })
                    : parseLas(body.data);
        const { xml, setUuid, mnemonics, arrays } = lasToWitsmlChannelSetXml(parsed, {
            wellboreUuid: body.wellboreUuid,
            title: body.title
        });
        return this.storeChannelSetXml(request, body.dataspace, transactionId, xml, setUuid, mnemonics, arrays);
    }

    /**
     * Read a stored `ChannelSet` (and its channels) back as a log document. The
     * `format` query flag selects the serializer (`las` today); curve bulk is
     * included when the arrays are present in the store.
     */
    @Get("welllogs/:id")
    @ApiOperation({
        summary: "Export a WITSML channel set as a log document",
        description:
            "Fetch the ChannelSet `:id` from `dataspace` and serialise it. `format` selects the " +
            "output (`las` today) — one route serves every export format. Curve values are " +
            "included when their bulk arrays exist.",
        servers: swaggerServers
    })
    @ApiQuery({ name: "dataspace", required: true, description: "Dataspace path (e.g. 'demo/drogon')" })
    @ApiQuery({ name: "format", required: false, enum: LOG_FORMATS, description: "Output format (default 'las')" })
    @ApiOkResponse({ description: "Log document", schema: { type: "string" } })
    public async readWellLog(
        @Param("id") id: string,
        @Query("dataspace") dataspace: string,
        @Query("format") format: string = "las",
        @Req() request?: express.Request
    ): Promise<string> {
        if (!dataspace) {
            throw new BadRequestException("Query parameter 'dataspace' is required");
        }
        if (format !== "las") {
            throw new BadRequestException(`Export format '${format}' is not supported yet (use 'las')`);
        }
        let c: ResqmlClient | undefined;
        try {
            c = await createSession(extractToken(request), extractDataPartitionId(request));
            const setUri = EtpUri.createObjectUri(dataspace, "witsml", "2.1", "ChannelSet", id).uri;
            const [setObj] = await c.getDataObjects([setUri]);
            if (!setObj || !(setObj as EtpDataObject).data) {
                throw new BadRequestException(`ChannelSet ${id} not found in ${dataspace}`);
            }
            const xml = Buffer.from((setObj as EtpDataObject).data as Uint8Array).toString("utf-8");
            const las = await this.channelSetXmlToLas(c, setUri, id, xml);
            return serializeLas(las);
        } catch (err) {
            logger.error(`Error reading well log ${id}: ${err}`);
            throw httpErrorFromEtpError(err);
        } finally {
            await c?.closeSession();
        }
    }

    /**
     * Author a *native* (design-first) RESQML wellbore with no WITSML backing:
     * create the standalone `WellboreFeature` + `WellboreInterpretation` for a
     * planned well. The trajectory and log-frame routes later reference the
     * returned `interpretationUuid`; a WITSML wellbore can be bound afterwards
     * (via `wellbores/{id}/resqml`) once the well is drilled and sampled.
     */
    @Post("wellbores/resqml")
    @ApiOperation({
        summary: "Author a native (design-first) RESQML wellbore",
        description:
            "Create a standalone RESQML WellboreFeature + WellboreInterpretation for a well designed " +
            "directly in the geomodel (no WITSML source object). Use this to plan a wellbore before " +
            "drilling; attach trajectory geometry and sampled log curves later via " +
            "`wellboretrajectories/{id}/resqml` and `welllogs/{id}/resqml` (referencing the returned " +
            "`interpretationUuid`). Once the well is drilled and sampled in WITSML, it can be bound to " +
            "its authoritative WITSML wellbore with `wellbores/{id}/resqml`.",
        servers: swaggerServers
    })
    @ApiBody({ type: WellDesignResqmlDto })
    @ApiQuery(transactionIdQueryParam)
    @ApiOkResponse({ description: "Feature + interpretation stored" })
    public async designWellboreInResqml(
        @Body() body: WellDesignResqmlDto,
        @Query("transactionId") transactionId?: string,
        @Req() request?: express.Request
    ): Promise<Record<string, unknown>> {
        const { feature, interpretation } = bridgeWellbore({
            title: body.title,
            featureUuid: body.featureUuid,
            interpretationUuid: body.interpretationUuid,
            domain: body.domain
        });
        const written = await this.writeResqmlParts(request, body.dataspace, transactionId, [
            { object: feature, arrays: [] },
            { object: interpretation, arrays: [] }
        ]);
        return { featureUuid: feature.Uuid, interpretationUuid: interpretation.Uuid, ...written };
    }

    /**
     * Bridge a WITSML wellbore into the RESQML graph: create the `WellboreFeature`
     * + `WellboreInterpretation` that reference the WITSML `Wellbore` `:id`.
     */
    @Post("wellbores/:id/resqml")
    @ApiOperation({
        summary: "Bridge a WITSML wellbore into RESQML",
        description:
            "Create the RESQML WellboreFeature + WellboreInterpretation that reference the WITSML " +
            "Wellbore `:id` (FIRP bridge, by reference — the WITSML object stays the source of truth).",
        servers: swaggerServers
    })
    @ApiBody({ type: WellboreResqmlDto })
    @ApiQuery(transactionIdQueryParam)
    @ApiOkResponse({ description: "Feature + interpretation stored" })
    public async wellboreToResqml(
        @Param("id") id: string,
        @Body() body: WellboreResqmlDto,
        @Query("transactionId") transactionId?: string,
        @Req() request?: express.Request
    ): Promise<Record<string, unknown>> {
        const { feature, interpretation } = bridgeWellbore({
            witsmlWellbore: {
                uuid: id,
                title: body.wellboreTitle,
                qualifiedType: body.qualifiedType
            },
            title: body.title,
            domain: body.domain
        });
        const written = await this.writeResqmlParts(request, body.dataspace, transactionId, [
            { object: feature, arrays: [] },
            { object: interpretation, arrays: [] }
        ]);
        return { featureUuid: feature.Uuid, interpretationUuid: interpretation.Uuid, ...written };
    }

    /**
     * Build a `WellboreTrajectoryRepresentation` (min-curvature geometry) from
     * survey stations and store it with its control-point arrays.
     */
    @Post("wellboretrajectories/:id/resqml")
    @ApiOperation({
        summary: "Build a RESQML trajectory from survey stations",
        description:
            "Convert WITSML survey stations (MD/inclination/azimuth) into a RESQML " +
            "WellboreTrajectoryRepresentation (minimum-curvature → XYZ) and store it, with the " +
            "`:id` used as the RESQML representation UUID.",
        servers: swaggerServers
    })
    @ApiBody({ type: TrajectoryResqmlDto })
    @ApiQuery(transactionIdQueryParam)
    @ApiOkResponse({ description: "Trajectory representation stored" })
    public async trajectoryToResqml(
        @Param("id") id: string,
        @Body() body: TrajectoryResqmlDto,
        @Query("transactionId") transactionId?: string,
        @Req() request?: express.Request
    ): Promise<Record<string, unknown>> {
        const built = buildWellboreTrajectory({
            uuid: id,
            title: body.title,
            hdfUuid: body.hdfUuid,
            stations: body.stations,
            mdUom: body.mdUom,
            interpretationUuid: body.interpretationUuid,
            mdDatumUuid: body.mdDatumUuid
        });
        const written = await this.writeResqmlParts(request, body.dataspace, transactionId, [built]);
        return { trajectoryUuid: built.object.Uuid, ...written };
    }

    /**
     * Build a `WellboreFrameRepresentation` (MD nodes along a trajectory) and one
     * `ContinuousProperty` per curve, backed by external `Float64` arrays, and
     * store them. The `:id` is used as the frame UUID. N-D curves (e.g. an NMR
     * `T2_DIST [nodes, width]`) are supported via each curve's `dimensions`.
     */
    @Post("welllogs/:id/resqml")
    @ApiOperation({
        summary: "Build a RESQML well-log frame + ContinuousProperty curves",
        description:
            "Author a RESQML WellboreFrameRepresentation (MD nodes along a trajectory) and one " +
            "ContinuousProperty per curve (backed by external Float64 arrays, N-D preserved), and " +
            "store them. The `:id` is used as the RESQML frame UUID.",
        servers: swaggerServers
    })
    @ApiBody({ type: WellLogResqmlDto })
    @ApiQuery(transactionIdQueryParam)
    @ApiOkResponse({ description: "Frame + property curves stored" })
    public async wellLogToResqml(
        @Param("id") id: string,
        @Body() body: WellLogResqmlDto,
        @Query("transactionId") transactionId?: string,
        @Req() request?: express.Request
    ): Promise<Record<string, unknown>> {
        if (!body.curves || body.curves.length === 0) {
            throw new BadRequestException("At least one curve is required");
        }
        const frame = buildWellboreFrame({
            uuid: id,
            title: body.frameTitle ?? "Well log frame",
            hdfUuid: body.hdfUuid,
            trajectoryUuid: body.trajectoryUuid,
            trajectoryType: body.trajectoryType,
            interpretationUuid: body.interpretationUuid,
            interpretationType: body.interpretationType,
            nodeMd: body.nodeMd
        });
        const parts: { object: DataObject; arrays: DataArrayInput[] }[] = [frame];
        const propertyUuids: string[] = [];
        for (const curve of body.curves) {
            const prop = buildContinuousProperty({
                title: curve.mnemonic,
                hdfUuid: body.hdfUuid,
                supportingRepUuid: id,
                supportingRepType: "obj_WellboreFrameRepresentation",
                kind: curve.kind,
                uom: curve.uom,
                values: curve.values,
                dimensions: curve.dimensions
            });
            propertyUuids.push(prop.object.Uuid as string);
            parts.push({ object: prop.object, arrays: prop.arrays });
        }
        const written = await this.writeResqmlParts(request, body.dataspace, transactionId, parts);
        return { frameUuid: id, propertyUuids, ...written };
    }

    // ── Write helpers ────────────────────────────────────────────────────────

    /**
     * Store WITSML channel *objects* (metadata) over the existing `/witsml/store`.
     * Bulk `arrays` are returned as descriptors only (persisted via `PutParts`).
     */
    private async storeWitsmlMetadata(
        request: express.Request | undefined,
        dataspace: string,
        transactionId: string | undefined,
        objects: DataObject[],
        arrays: DataArrayInput[]
    ): Promise<Record<string, unknown>> {
        if (objects.length === 0) {
            throw new BadRequestException("No channels parsed from the input");
        }
        const stored = await this.witsml.putWitsmlObjects(
            { dataspace, json: objects as unknown as Record<string, unknown>[] },
            request as express.Request,
            transactionId
        );
        const set = objects.find(o => o.$type === "witsml21.ChannelSet");
        const channels = objects.filter(o => o.$type === "witsml21.Channel");
        return {
            channelSetUuid: (set?.Uuid as string) ?? "",
            mnemonics: channels.map(c => (c as { Mnemonic?: string }).Mnemonic ?? ""),
            objectsStored: stored,
            // Bulk columns are NOT written here — Protocol-6 PutParts path (§8 step 4).
            arrays: arrays.map(a => ({
                pathInResource: a.PathInResource,
                dimensions: a.Dimensions,
                arrayType: a.ArrayType
            })),
            bulkWritten: false
        };
    }

    /**
     * Store a single schema-complete WITSML 2.1 `ChannelSet` (authored as XML)
     * over the working `/witsml/store` (`xml` field) path. Bulk `arrays` are
     * returned as descriptors only (persisted via the arrays `PutParts` path).
     */
    private async storeChannelSetXml(
        request: express.Request | undefined,
        dataspace: string,
        transactionId: string | undefined,
        xml: string,
        setUuid: string,
        mnemonics: string[],
        arrays: DataArrayInput[]
    ): Promise<Record<string, unknown>> {
        if (!xml) {
            throw new BadRequestException("No channels parsed from the input");
        }
        const stored = await this.witsml.putWitsmlObjects(
            { dataspace, xml },
            request as express.Request,
            transactionId
        );
        return {
            channelSetUuid: setUuid,
            mnemonics,
            objectsStored: stored,
            // Bulk columns are NOT written here — arrays PutParts path (§8 step 4).
            arrays: arrays.map(a => ({
                pathInResource: a.PathInResource,
                dimensions: a.Dimensions,
                arrayType: a.ArrayType
            })),
            bulkWritten: false
        };
    }

    /**
     * Write RESQML objects (as XML) followed by their bulk arrays, opening an
     * auto-commit transaction unless a `transactionId` is supplied.
     */
    private async writeResqmlParts(
        request: express.Request | undefined,
        dataspace: string,
        transactionId: string | undefined,
        parts: { object: DataObject; arrays: DataArrayInput[] }[]
    ): Promise<WriteSummary> {
        let c: ResqmlClient | undefined;
        try {
            c = await createSession(
                extractToken(request),
                extractDataPartitionId(request),
                undefined,
                transactionId
            );
            const dataspaceUri = `eml:///dataspace('${dataspace}')`;
            let txId: Awaited<ReturnType<ResqmlClient["startTransaction"]>> | undefined;
            try {
                txId = transactionId
                    ? undefined
                    : await c.startTransaction(false, [dataspaceUri], "DDMS RESQML write");

                const written = await this.putResqmlParts(c, dataspace, parts);

                if (txId) {
                    await c.commitTransaction(txId);
                }
                if (!transactionId) {
                    await c.closeSession();
                }
                return written;
            } catch (err) {
                // Roll back the transaction we opened so a failed write does not
                // leave the dataspace with a dangling write transaction.
                if (txId) {
                    await c.rollbackTransaction(txId).catch(() => { });
                }
                throw err;
            }
        } catch (err) {
            logger.error(`Error during DDMS RESQML write: ${err}`);
            if (!transactionId) {
                await c?.closeSession();
            }
            throw httpErrorFromEtpError(err);
        }
    }

    /** PutDataObjects (XML) then PutDataArray for every bulk array. */
    private async putResqmlParts(
        c: ResqmlClient,
        dataspace: string,
        parts: { object: DataObject; arrays: DataArrayInput[] }[]
    ): Promise<WriteSummary> {
        const xmlBuilder = new XMLBuilder();

        const etpObjects = parts.map(p => {
            const obj = p.object;
            const m = obj.$type?.match(qualifiedTypeRegex);
            if (!m?.groups) {
                throw new BadRequestException(`Object has an invalid $type '${obj.$type}'`);
            }
            const uri = EtpUri.createObjectUri(
                dataspace,
                m.groups.domainFamily ?? "",
                m.groups.domainVersion ?? "",
                m.groups.dataType ?? "",
                obj.Uuid
            ).uri;
            const xml = xmlBuilder.JSONtoEnergistics(JSON.stringify(obj, bigIntToString));
            return {
                resource: {
                    uri,
                    name: obj.Citation?.Title ?? "",
                    alternateUris: [],
                    sourceCount: null,
                    targetCount: null,
                    lastChanged: BigInt(0),
                    storeCreated: BigInt(0),
                    storeLastWrite: BigInt(0),
                    activeStatus: Energistics.Etp.v12.Datatypes.Object.ActiveStatusKind.Active,
                    customData: new Map()
                },
                data: Buffer.from(xml),
                format: "xml",
                blobId: null
            };
        });

        await c.putDataObjects(etpObjects as unknown as EtpDataObject[], { throwOnError: true });

        let arrayCount = 0;
        for (const p of parts) {
            for (const a of p.arrays) {
                if (a.Data === undefined) continue;
                const m = qualifiedTypeRegex.exec(a.ContainerType);
                const uri = EtpUri.createObjectUri(
                    dataspace,
                    m?.groups?.domainFamily ?? "",
                    m?.groups?.domainVersion ?? "",
                    m?.groups?.dataType ?? "",
                    a.ContainerUuid
                ).uri;
                const dataArray: IArrayId = { uri, pathInResource: a.PathInResource };
                await c.putDataArray(dataArray, a.Dimensions, this.toTypedArray(a.Data, a.ArrayType));
                arrayCount++;
            }
        }

        return { objects: etpObjects.length, arrays: arrayCount };
    }

    /** Builder array data (number[]) → the typed array ETP expects. */
    private toTypedArray(data: number[] | string, arrayType: string): Float64Array | Int32Array {
        if (typeof data === "string") {
            throw new BadRequestException("Base64 array data is not supported by the DDMS lane");
        }
        return arrayType === "Int32Array" ? Int32Array.from(data) : Float64Array.from(data);
    }

    // ── Read helpers ───────────────────────────────────────────────────────────

    /**
     * Rebuild a {@link ParsedLas} from a stored `ChannelSet` XML plus its channel
     * arrays. Channel mnemonics/units are lifted from the XML; each channel's bulk
     * column is fetched by `PathInResource` and included when present.
     */
    private async channelSetXmlToLas(
        c: ResqmlClient,
        setUri: URI,
        setUuid: string,
        xml: string
    ): Promise<ParsedLas> {
        const indexMnemonic = this.firstMatch(xml, /<(?:\w+:)?IndexMnemonic>\s*([^<]+?)\s*<\//i);

        // Each <Channel> reference carries a Mnemonic; units live on the Channel
        // objects, but the ChannelSet lists the mnemonic order we serialise in.
        const mnemonics: string[] = [];
        const re = /<(?:\w+:)?Mnemonic>\s*([^<]+?)\s*<\//gi;
        let mMatch: RegExpExecArray | null;
        while ((mMatch = re.exec(xml)) !== null) {
            const name = mMatch[1].trim();
            if (name && !mnemonics.includes(name)) mnemonics.push(name);
        }

        // Put the index mnemonic first, matching the LAS convention (curves[0]).
        if (indexMnemonic) {
            const at = mnemonics.indexOf(indexMnemonic);
            if (at > 0) {
                mnemonics.splice(at, 1);
                mnemonics.unshift(indexMnemonic);
            } else if (at < 0) {
                mnemonics.unshift(indexMnemonic);
            }
        }

        const curves: LasCurve[] = [];
        for (const mnemonic of mnemonics) {
            const data = await this.readChannelArray(c, setUri, setUuid, mnemonic);
            curves.push({ mnemonic, unit: "", description: mnemonic, data });
        }

        return {
            version: "2.0",
            wrap: false,
            nullValue: -999.25,
            well: {},
            curves
        };
    }

    /** Fetch one channel's bulk column; empty array when the bulk is not stored. */
    private async readChannelArray(
        c: ResqmlClient,
        setUri: URI,
        setUuid: string,
        mnemonic: string
    ): Promise<number[]> {
        try {
            const arr: IDataArray | null = await c.getDataArray(
                setUri,
                `/WITSML/${setUuid}/${mnemonic}`
            );
            const any = arr?.data?.data;
            if (!any) return [];
            const keyed = any.item as { __keyName: string } & Record<string, { values?: ArrayLike<number> }>;
            const values = keyed[keyed.__keyName]?.values;
            return values ? Array.from(values) : [];
        } catch {
            return [];
        }
    }

    private firstMatch(text: string, re: RegExp): string | undefined {
        const m = re.exec(text);
        return m ? m[1].trim() : undefined;
    }
}

