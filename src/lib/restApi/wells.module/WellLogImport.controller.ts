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
 * Well-log import from the OSDU Wellbore DDMS.
 *
 * `POST /dataspaces/{dataspaceId}/wells/logs/import` copies one
 * `work-product-component--WellLog` (record + bulk) into the dataspace as a
 * WITSML 2.1 `ChannelSet` with channel arrays, anchored on `Wellbore` / `Well`
 * objects that carry the OSDU master-data ids as `osdu` aliases. The record
 * mapping is pure (`src/lib/wellbore/wdms.ts`); this controller only fetches
 * (`OSDUContext.fetchOSDU`) and stores (`WitsmlController.putWitsmlObjects`)
 * inside one transaction.
 */

import {
    BadRequestException,
    Body,
    Controller,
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
    ApiOperation,
    ApiQuery,
    ApiTags
} from "@nestjs/swagger";
import express from "express";

import {
    FindInDataSpaceParams,
    HasBearerGuard,
    HasDataPartitionGuard,
    errorMessageSchema,
    partitionPattern,
    patternString,
    swaggerServers,
    transactionIdQueryParam
} from "../ControllerUtils";
import WitsmlController from "../witsml.module/Witsml.controller";
import { buildChannelSet } from "../../builders/channelSet";
import { WdmsWellLogData, wdmsWellLogToChannelSetSpec } from "../../wellbore/wdms";
import logging from "../../common/Logging";
import {
    WdmsImportDto,
    fetchWdmsRecord,
    resolveWdmsAnchors,
    importCaller,
    wdmsImportBodyProperties,
    withImportTransaction
} from "./WdmsImport";

const logger = logging.getLogger("EtpClient");
const partitionId = process.env.DATA_PARTITION_ID ?? "data-partition-id";

/** `osdu:work-product-component--WellLog:...` record to import. */
export type WellLogImportDto = WdmsImportDto;

/**
 * Wellbore DDMS well-log import exposed over REST.
 *
 * @export
 * @class WellLogImportAPI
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
@Controller("dataspaces/:dataspaceId/wells/logs")
export default class WellLogImportAPI {
    private readonly witsml = new WitsmlController();

    @Post("import")
    @ApiQuery(transactionIdQueryParam)
    @ApiBody({
        description:
            "Wellbore DDMS WellLog to copy. The record and its bulk are read from " +
            "`{RDMS_OSDU_URL}{RDMS_WDMS_PATH}` with the caller's bearer and partition.",
        schema: {
            type: "object",
            required: ["id"],
            properties: {
                id: { type: "string", description: "WellLog record id." },
                ...wdmsImportBodyProperties
            },
            example: {
                id: "osdu:work-product-component--WellLog:8b1c2d3e-4f50-4a61-b728-9c0d1e2f3a4b",
                wellboreUuid: "f8158c5d-1265-429b-89ce-ea60bee1274c"
            }
        }
    })
    @ApiOperation({
        summary: "Import a Wellbore DDMS well log",
        description:
            "Copy one OSDU Wellbore DDMS WellLog (record + bulk) into the dataspace as a WITSML 2.1 " +
            "ChannelSet with channel arrays. The ChannelSet carries the WellLog id as an osdu alias and " +
            "source provenance (id, version, legal tags, ACL) as ExtraMetadata; Wellbore/Well anchors carry " +
            "the master-data ids as osdu aliases, so the catalog identity stays the master-data record.\n\n" +
            "Use it to bring an existing OSDU WellLog into the reservoir dataspace next to trajectories, " +
            "markers and grids, instead of re-uploading the curves. Requires the gateway to be configured " +
            "with a reachable Wellbore DDMS and a token valid for it. For logs that are not in OSDU, write " +
            "the ChannelSet with `PUT /dataspaces/{dataspaceId}/resources` or the WITSML store route.",
        servers: swaggerServers
    })
    public async importWellLog(
        @Body() body: WellLogImportDto,
        @Param() params: FindInDataSpaceParams,
        @Query("transactionId") transactionId?: string,
        @Req() request?: express.Request
    ): Promise<Record<string, unknown>> {
        const caller = importCaller(request, body.originator);

        // 1. WellLog record + bulk
        const { record, bulk } = await fetchWdmsRecord<WdmsWellLogData>(caller, "welllogs", body, "WellLog");

        // 2. Master-data anchors
        const wellboreId = record.data.WellboreID;
        const anchors = await resolveWdmsAnchors(caller, body, wellboreId, "log");
        const { wellboreUuid, wellUuid, wellId } = anchors;

        // 3. ChannelSet
        let spec;
        try {
            spec = wdmsWellLogToChannelSetSpec(record, bulk, {
                originator: caller.originator,
                wellbore: { uuid: wellboreUuid, title: anchors.wellboreTitle }
            });
        } catch (err) {
            throw new BadRequestException({ description: String((err as Error).message ?? err) });
        }
        const built = buildChannelSet(spec);

        // 4. Store (one transaction)
        let objectsStored = 0;
        let arraysStored = 0;
        await withImportTransaction(caller, params.dataspaceId, transactionId, async txId => {
            logger.info(
                `WDMS import: WellLog ${body.id} -> ChannelSet ${built.uuid} (${built.arrays.length} arrays) into ${params.dataspaceId}`
            );
            if (anchors.objects.length > 0) {
                const r = await this.witsml.putWitsmlObjects(
                    { dataspace: params.dataspaceId, json: anchors.objects },
                    request as express.Request,
                    txId
                );
                objectsStored += r.stored.length;
            }
            const r = await this.witsml.putWitsmlObjects(
                {
                    dataspace: params.dataspaceId,
                    xml: built.xml,
                    arrays: built.arrays.map(a => ({ mnemonic: a.mnemonic, dimensions: a.dimensions, data: a.data }))
                },
                request as express.Request,
                txId
            );
            objectsStored += r.stored.length;
            arraysStored = r.arraysStored;
        });

        // 5. Result
        return {
            channelSetUuid: built.uuid,
            wellboreUuid,
            wellUuid,
            mnemonics: spec.channels.map(c => c.mnemonic),
            resolution: built.resolution,
            source: { id: record.id, version: record.version, kind: record.kind, wellboreId, wellId },
            objectsStored,
            arraysStored
        };
    }
}
