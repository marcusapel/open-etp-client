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
 * Shared pieces of the Wellbore DDMS import routes (well logs, trajectories).
 *
 * Every import reads a work-product-component record + its bulk from
 * `{RDMS_OSDU_URL}{RDMS_WDMS_PATH}`, anchors it on a `witsml21.Wellbore`
 * (existing, or derived from the record's `WellboreID` together with its
 * `witsml21.Well`), and writes everything in one transaction. The record type
 * specific mapping stays in the controller; this module owns the rest.
 */

import { BadRequestException, NotFoundException } from "@nestjs/common";
import express from "express";
import { decode, JwtPayload } from "jsonwebtoken";

import { OSDUContext } from "../../jsonTypes/OsduContext";
import { wdmsPath } from "../../common/config";
import { uuidV5 } from "../../builders/core";
import { EtpUri } from "../../common/EtpUri";
import {
    OsduRecord,
    WdmsSplitData,
    WdmsWellData,
    WdmsWellboreData,
    wdmsWellToWitsml,
    wdmsWellboreToWitsml
} from "../../wellbore/wdms";

import {
    commitTransaction,
    createTransaction,
    extractDataPartitionId,
    extractToken,
    extractUserInfo,
    httpErrorFromEtpError,
    rollbackTransaction
} from "../ControllerUtils";

/** Body members every WDMS import route shares. */
export interface WdmsImportDto {
    /** Work-product-component record id. */
    id: string;
    /** Record version (latest when omitted). */
    version?: number;
    /** Existing `witsml21.Wellbore` to attach to; otherwise derived from the WDMS `WellboreID`. */
    wellboreUuid?: string;
    /** Existing `witsml21.Well` (only read when the Wellbore is created here). */
    wellUuid?: string;
    /** Citation originator (defaults to the token's `unique_name`). */
    originator?: string;
}

/** Swagger property schemas for {@link WdmsImportDto} (merged into each route's body schema). */
export const wdmsImportBodyProperties = {
    version: { type: "number", description: "Record version (latest when omitted)." },
    wellboreUuid: {
        type: "string",
        description:
            "Existing witsml21.Wellbore UUID to attach to; otherwise derived from the WDMS WellboreID " +
            "(uuidV5 of the master-data id) and written with an osdu alias."
    },
    wellUuid: { type: "string", description: "Existing witsml21.Well UUID (used only when the Wellbore is created here)." },
    originator: { type: "string" }
};

/** Caller identity for one import call. */
export interface WdmsImportCaller {
    bearer: string;
    partition: string | undefined;
    userInfo: string;
    originator: string | undefined;
    osdu: OSDUContext;
}

/**
 * Resolve bearer, partition, originator and an OSDU client from the request.
 * `originator` falls back to the token's `unique_name`.
 */
export function importCaller(request: express.Request | undefined, originator?: string): WdmsImportCaller {
    const bearer = extractToken(request);
    const partition = extractDataPartitionId(request);
    const jwt = bearer ? (decode(bearer) as JwtPayload | null) : null;
    originator = originator ?? (jwt && typeof jwt === "object" ? jwt.unique_name : undefined);
    const osdu = new OSDUContext(partition ?? "osdu", originator ?? "etpclient");
    osdu.bearer = bearer;
    return { bearer, partition, userInfo: extractUserInfo(request), originator, osdu };
}

/** Fetch a WDMS record (`/{collection}/{id}[/versions/{v}]`) and its `orient=split` bulk. */
export async function fetchWdmsRecord<T>(
    caller: WdmsImportCaller,
    collection: string,
    body: WdmsImportDto,
    label: string
): Promise<{ record: OsduRecord<T>; bulk: WdmsSplitData }> {
    if (!body?.id || typeof body.id !== "string") {
        throw new BadRequestException({ description: `Body requires the ${label} record 'id'` });
    }
    const recordPath = `${wdmsPath}/${collection}/${encodeURIComponent(body.id)}`;
    const record = await caller.osdu.fetchOSDU<OsduRecord<T>>(
        body.version !== undefined ? `${recordPath}/versions/${body.version}` : recordPath
    );
    if (!record?.data) {
        throw new NotFoundException({ description: `${label} ${body.id} not found in the Wellbore DDMS` });
    }
    const bulk = await caller.osdu.fetchOSDU<WdmsSplitData>(`${recordPath}/data?orient=split`, {
        headers: { Accept: "application/json" }
    });
    if (!bulk?.columns) {
        throw new BadRequestException({ description: `${label} ${body.id} has no bulk data` });
    }
    return { record, bulk };
}

/** Wellbore/Well anchors resolved for an import. */
export interface WdmsAnchors {
    wellboreUuid: string;
    wellboreTitle: string | undefined;
    wellUuid: string | undefined;
    wellId: string | undefined;
    /** WITSML objects to store before the imported one (empty when `wellboreUuid` was given). */
    objects: Record<string, unknown>[];
}

/**
 * Resolve the `witsml21.Wellbore` (and `witsml21.Well`) the imported object
 * hangs off: reuse `body.wellboreUuid`, else derive deterministic UUIDs from
 * the WDMS master-data ids and build the anchor objects with osdu aliases.
 */
export async function resolveWdmsAnchors(
    caller: WdmsImportCaller,
    body: WdmsImportDto,
    wellboreId: string | undefined,
    label: string
): Promise<WdmsAnchors> {
    let wellbore: OsduRecord<WdmsWellboreData> | undefined;
    let well: OsduRecord<WdmsWellData> | undefined;
    if (!body.wellboreUuid) {
        if (!wellboreId) {
            throw new BadRequestException({
                description: `${label} ${body.id} has no WellboreID; pass wellboreUuid to attach it to a stored Wellbore`
            });
        }
        wellbore = await caller.osdu.fetchOSDU<OsduRecord<WdmsWellboreData>>(
            `${wdmsPath}/wellbores/${encodeURIComponent(wellboreId)}`
        );
        const wellId = wellbore?.data?.WellID;
        if (wellId && !body.wellUuid) {
            well = await caller.osdu.fetchOSDU<OsduRecord<WdmsWellData>>(`${wdmsPath}/wells/${encodeURIComponent(wellId)}`);
        }
    }
    const wellId = wellbore?.data?.WellID;
    const wellUuid = body.wellUuid ?? (wellId ? uuidV5(wellId) : undefined);
    const wellboreUuid = body.wellboreUuid ?? uuidV5(wellboreId as string);
    if (!body.wellboreUuid && !wellUuid) {
        throw new BadRequestException({
            description: `Wellbore ${wellboreId} has no WellID; pass wellUuid (or wellboreUuid) to anchor the ${label}`
        });
    }
    const wellTitle = well?.data?.FacilityName ?? wellId ?? "";
    const wellboreTitle = wellbore?.data?.FacilityName ?? wellboreId;

    const objects: Record<string, unknown>[] = [];
    if (!body.wellboreUuid) {
        const originator = caller.originator;
        if (!body.wellUuid && wellId) {
            objects.push(wdmsWellToWitsml(wellId, well?.data, wellUuid, { originator }));
        }
        objects.push(
            wdmsWellboreToWitsml(
                wellboreId as string,
                wellbore?.data,
                { uuid: wellUuid as string, title: wellTitle },
                wellboreUuid,
                { originator }
            )
        );
    }
    return { wellboreUuid, wellboreTitle, wellUuid, wellId, objects };
}

/**
 * Run `work` inside the caller's transaction, or inside a fresh one that is
 * committed on success and rolled back on failure.
 */
export async function withImportTransaction<T>(
    caller: WdmsImportCaller,
    dataspaceId: string,
    transactionId: string | undefined,
    work: (txId: string) => Promise<T>
): Promise<T> {
    const own = !transactionId;
    // createTransaction takes the dataspace URI (as POST /transactions does), not the path id.
    const dataspaceUri = EtpUri.createDataSpaceUri(dataspaceId).uri;
    const txId =
        transactionId ??
        (await createTransaction(caller.bearer, dataspaceUri, undefined, caller.partition, 300, 6, caller.userInfo).catch(err => {
            throw httpErrorFromEtpError(err);
        }));
    try {
        const result = await work(txId);
        if (own) {await commitTransaction(txId, caller.bearer, caller.partition, caller.userInfo);}
        return result;
    } catch (err) {
        if (own) {await rollbackTransaction(txId, caller.bearer, caller.partition, caller.userInfo).catch(() => undefined);}
        throw err;
    }
}
