// ============================================================================
// Copyright 2019-2022 Emerson Paradigm Holding LLC. All rights reserved.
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

// Phase 4 REST surface for the dedicated-compute design: submit a *batch*
// of read-only where-multi targeting queries as one asynchronous job, poll it
// to completion, and read the aggregated results. The job drains against the
// compute endpoint (createSession is called with `etpComputeUrl`), so a heavy
// whole-dataspace recompute fans out over the stateless compute tier without
// adding latency to the store/transaction path.

import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Req
} from "@nestjs/common";
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from "@nestjs/swagger";
import { ArrayMaxSize, ArrayMinSize, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import express from "express";

import { etpComputeUrl } from "../../common/config";
import { EtpUri } from "../../common/EtpUri";
import { ResqmlClient } from "../../client/ResqmlClient";
import {
  createSession,
  dataObjectTypeRegexp,
  extractDataPartitionId,
  extractToken,
  httpErrorFromEtpError
} from "../ControllerUtils";
import {
  DataArrayWhereMultiRequestDto,
  MultiWherePredicateDto
} from "../read-etp.module/Array.controller";
import {
  computeJobQueue,
  ComputeJobView
} from "./ComputeJobQueue";

/** Body of a batch where-multi submission: the dataspace plus its batches. */
class ComputeWhereMultiJobDto {
  dataspaceId!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(256)
  @ValidateNested({ each: true })
  @Type(() => DataArrayWhereMultiRequestDto)
  batches!: DataArrayWhereMultiRequestDto[];
}

function resolvePredicate(
  dataspaceId: string,
  p: MultiWherePredicateDto
): { uri: string; pathInResource: string; range: { lo: number; hi: number } } {
  if (Number.isNaN(Number(p.rangeLo)) || Number.isNaN(Number(p.rangeHi))) {
    throw new BadRequestException({
      description: `rangeLo and rangeHi must both be finite numbers for every predicate`
    });
  }
  const m = dataObjectTypeRegexp.exec(p.dataObjectType);
  const uri = EtpUri.createObjectUri(
    dataspaceId,
    m?.groups?.domainFamily ?? "",
    m?.groups?.domainVersion ?? "",
    m?.groups?.dataType ?? "",
    p.guid,
    p.version
  ).uri;
  return {
    uri,
    pathInResource: p.pathInResource,
    range: { lo: Number(p.rangeLo), hi: Number(p.rangeHi) }
  };
}

@ApiTags("Compute jobs")
@Controller()
export default class ComputeJobsController {
  /**
   * Submit a batch of multi-array `where-multi` targeting queries as one
   * asynchronous compute job. Returns immediately with the job id; poll
   * `GET compute/jobs/{id}` for progress and results.
   */
  @Post("compute/jobs/where-multi")
  @ApiOperation({
    summary: "Submit a batch where-multi targeting job",
    description:
      "Accepts many `where-multi` predicate sets for one dataspace and runs " +
      "them asynchronously against the (optional) compute tier. The call " +
      "returns a job id; results are retained in memory and fetched via " +
      "`GET compute/jobs/{id}`. Read-only and idempotent."
  })
  @ApiBody({ type: ComputeWhereMultiJobDto })
  public async submitWhereMulti(
    @Body() body: ComputeWhereMultiJobDto,
    @Req() request?: express.Request
  ): Promise<ComputeJobView> {
    const batches = body?.batches ?? [];
    if (batches.length === 0) {
      throw new BadRequestException({
        description: `At least one batch must be supplied`
      });
    }
    // Resolve (and validate) every predicate up front so a malformed request
    // fails synchronously with 400 instead of asynchronously inside the job.
    const resolvedBatches = batches.map(batch => {
      const predicates = batch?.predicates ?? [];
      if (predicates.length === 0) {
        throw new BadRequestException({
          description: `Every batch must contain at least one predicate`
        });
      }
      return predicates.map(p => resolvePredicate(body.dataspaceId, p));
    });

    // Capture the caller identity so the detached job can open its own
    // compute-routed sessions. The token lives only in this process memory
    // for the job's lifetime (same trust boundary as a pooled session).
    const jwt = extractToken(request);
    const dataPartitionId = extractDataPartitionId(request);

    return computeJobQueue.submit({
      type: "where-multi",
      total: resolvedBatches.length,
      run: async (signal, onProgress) => {
        const results: unknown[] = [];
        for (let i = 0; i < resolvedBatches.length; i++) {
          if (signal.aborted) {
            break;
          }
          let c: ResqmlClient | undefined;
          try {
            c = await createSession(
              jwt,
              dataPartitionId,
              undefined,
              undefined,
              undefined,
              etpComputeUrl
            );
            results.push(await c.getDataArrayWhereMulti(resolvedBatches[i]));
          } catch (err) {
            throw httpErrorFromEtpError(err);
          } finally {
            await c?.closeSession();
          }
          onProgress(i + 1);
        }
        return results;
      }
    });
  }

  @Get("compute/jobs")
  @ApiOperation({ summary: "List compute jobs" })
  @ApiOkResponse({ description: "Known jobs, oldest first." })
  public listJobs(): ComputeJobView[] {
    return computeJobQueue.list();
  }

  @Get("compute/jobs/:id")
  @ApiOperation({ summary: "Get a compute job status and result" })
  public getJob(@Param("id") id: string): ComputeJobView {
    const job = computeJobQueue.get(id);
    if (!job) {
      throw new NotFoundException({ description: `Job ${id} not found` });
    }
    return job;
  }

  @Delete("compute/jobs/:id")
  @ApiOperation({ summary: "Cancel a queued or running compute job" })
  public cancelJob(@Param("id") id: string): { canceled: boolean } {
    const job = computeJobQueue.get(id);
    if (!job) {
      throw new NotFoundException({ description: `Job ${id} not found` });
    }
    return { canceled: computeJobQueue.cancel(id) };
  }
}
