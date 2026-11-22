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

// Lifecycle of asynchronous compute jobs. Jobs are created by
// `POST /dataspaces/{dataspaceId}/arrays/compute` with `async: true`
// (see ArrayCompute.controller.ts); this controller lists, polls and cancels
// them. Results are retained in memory until evicted by the queue.

import { Controller, Delete, Get, NotFoundException, Param } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";

import { computeJobQueue, ComputeJobView } from "./ComputeJobQueue";

@ApiTags("Query")
@Controller()
export default class ComputeJobsController {
  @Get("compute/jobs")
  @ApiOperation({
    summary: "List compute jobs",
    description:
      "Returns every compute job the gateway still retains (oldest first) with id, type, status " +
      "(`queued` | `running` | `succeeded` | `failed` | `canceled`), timestamps, `done/total` progress and the result of finished jobs. " +
      "Jobs are created by `POST /dataspaces/{dataspaceId}/arrays/compute` with `async: true`. " +
      "Use it to find jobs whose id you lost or to watch the queue. Finished jobs are evicted after `RDMS_COMPUTE_JOB_TTL_MS` (default 1 h) " +
      "or when more than `RDMS_COMPUTE_JOB_MAX` (default 100) jobs are retained. " +
      "The queue is process-local: it is not shared between gateway replicas and is cleared on restart."
  })
  @ApiOkResponse({ description: "Known jobs, oldest first." })
  public listJobs(): ComputeJobView[] {
    return computeJobQueue.list();
  }

  @Get("compute/jobs/:id")
  @ApiOperation({
    summary: "Get a compute job status and result",
    description:
      "Returns one job view: status, progress and, once `succeeded`, the `result` exactly as the synchronous call would have answered it " +
      "(an array of results for `batches`); `failed` carries the error message. Poll this after a 202 from `.../arrays/compute`. " +
      "Answers 404 when the id is unknown or the job has already been evicted."
  })
  public getJob(@Param("id") id: string): ComputeJobView {
    const job = computeJobQueue.get(id);
    if (!job) {
      throw new NotFoundException({ description: `Job ${id} not found` });
    }
    return job;
  }

  @Delete("compute/jobs/:id")
  @ApiOperation({
    summary: "Cancel a queued or running compute job",
    description:
      "Cancels a job: a `queued` job is removed from the queue and marked `canceled`; a `running` job gets its abort signal and finishes as `canceled` " +
      "after the current batch stops. Jobs already finished are left untouched and `canceled: false` is returned. " +
      "Use it to free the compute slot when a long `where-multi` batch is no longer needed."
  })
  public cancelJob(@Param("id") id: string): { canceled: boolean } {
    const job = computeJobQueue.get(id);
    if (!job) {
      throw new NotFoundException({ description: `Job ${id} not found` });
    }
    return { canceled: computeJobQueue.cancel(id) };
  }
}
