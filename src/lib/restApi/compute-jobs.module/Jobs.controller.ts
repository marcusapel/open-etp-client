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

// One job surface for every asynchronous operation of the gateway. Jobs are
// created by the routes that accept `async: true` (array compute, manifest
// build, remote dataspace copy) and all land in the same process-local queue;
// this controller lists, polls and cancels them regardless of their `type`.
// `/compute/jobs*` is the pre-M28 spelling and stays as a deprecated alias.

import {
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Query,
  Req,
  Res
} from "@nestjs/common";
import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags
} from "@nestjs/swagger";
import express from "express";

import { applyDeprecatedRouteHeaders, splitRequestUrl } from "../ControllerUtils";
import {
  computeJobQueue,
  ComputeJobStatus,
  ComputeJobView
} from "./ComputeJobQueue";

/** Known job `type` values (free-form string in the queue; listed for docs). */
export const JOB_TYPES = [
  "compute",
  "manifest-build",
  "dataspace-remote-copy"
] as const;

const JOB_STATUSES: ComputeJobStatus[] = [
  "queued",
  "running",
  "succeeded",
  "failed",
  "canceled"
];

const COMPUTE_JOBS_DEPRECATED_AT = new Date("2026-12-01T00:00:00Z");

/** `/compute/jobs…` → `/jobs…` on the same service prefix (absolute successor). */
export const computeJobsSuccessor = (req: express.Request | undefined, suffix = ""): string => {
  const [path] = splitRequestUrl(req);
  return path.replace(/\/compute\/jobs(\/[^/]*)?$/, "/jobs$1") + suffix;
};

export const listJobs = (
  type?: string,
  status?: string
): ComputeJobView[] => {
  let jobs = computeJobQueue.list();
  if (type) {
    const wanted = type.split(",").map(t => t.trim()).filter(Boolean);
    // Legacy compute job types are `stats`/`reduce`/`where`/…; `compute`
    // selects all of them (anything that is not another known family).
    jobs = jobs.filter(j =>
      wanted.some(
        w =>
          j.type === w ||
          (w === "compute" &&
            !(JOB_TYPES as readonly string[]).includes(j.type))
      )
    );
  }
  if (status) {
    const wanted = status.split(",").map(s => s.trim()).filter(Boolean);
    jobs = jobs.filter(j => wanted.includes(j.status));
  }
  return jobs;
};

export const getJob = (id: string): ComputeJobView => {
  const job = computeJobQueue.get(id);
  if (!job) {
    throw new NotFoundException({
      description: `Job ${id} not found (unknown, evicted, or owned by another replica)`
    });
  }
  return job;
};

export const cancelJob = (id: string): { canceled: boolean } => {
  getJob(id);
  return { canceled: computeJobQueue.cancel(id) };
};

@ApiTags("Jobs")
@Controller()
export default class JobsController {
  @Get("jobs")
  @ApiOperation({
    summary: "List jobs",
    description:
      "Returns every asynchronous job the gateway still retains (oldest first) with `id`, `type`, `status` " +
      "(`queued` | `running` | `succeeded` | `failed` | `canceled`), timestamps, `done/total` progress and the `result` of finished jobs. " +
      "Jobs are created by any route that accepts `async: true`: `POST …/arrays/compute` (type = the compute operation, e.g. `stats`, `where-multi`), " +
      "`POST /manifests/build` (type `manifest-build`) and `POST /dataspaces/{id}/clone` with `Remote.Async` (type `dataspace-remote-copy`). " +
      "Filter with `?type=` and `?status=` (comma-separated lists accepted). Finished jobs are evicted after `RDMS_COMPUTE_JOB_TTL_MS` (default 1 h) " +
      "or when more than `RDMS_COMPUTE_JOB_MAX` (default 100) jobs are retained. " +
      "The queue is process-local: it is not shared between gateway replicas and is cleared on restart."
  })
  @ApiQuery({
    name: "type",
    required: false,
    description:
      "Keep only jobs of these types (comma-separated). `compute` selects every array-compute operation; " +
      "`manifest-build` and `dataspace-remote-copy` select the other families."
  })
  @ApiQuery({
    name: "status",
    required: false,
    enum: JOB_STATUSES,
    description: "Keep only jobs in these states (comma-separated)."
  })
  @ApiOkResponse({ description: "Known jobs, oldest first." })
  public listJobs(
    @Query("type") type?: string,
    @Query("status") status?: string
  ): ComputeJobView[] {
    return listJobs(type, status);
  }

  @Get("jobs/:id")
  @ApiParam({ name: "id", description: "Job id returned by the 202 response." })
  @ApiOperation({
    summary: "Get a job status and result",
    description:
      "Returns one job view: `type`, `status`, progress and, once `succeeded`, the `result` exactly as the synchronous call would have answered it " +
      "(compute: the result array; manifest-build: `{ manifest, diagnostics }`; dataspace-copy: the copy summary); `failed` carries the error message. " +
      "Poll this after any 202. Answers 404 when the id is unknown or the job has already been evicted."
  })
  public getJob(@Param("id") id: string): ComputeJobView {
    return getJob(id);
  }

  @Delete("jobs/:id")
  @ApiParam({ name: "id", description: "Job id returned by the 202 response." })
  @ApiOperation({
    summary: "Cancel a queued or running job",
    description:
      "Cancels a job: a `queued` job is removed from the queue and marked `canceled`; a `running` job gets its abort signal and finishes as `canceled` " +
      "as soon as its runner observes it. Jobs already finished are left untouched and `canceled: false` is returned."
  })
  public cancelJob(@Param("id") id: string): { canceled: boolean } {
    return cancelJob(id);
  }

  // ── Deprecated aliases (pre-M28 `/compute/jobs*`) ────────────────────────

  @Get("compute/jobs")
  @ApiOperation({
    summary: "Deprecated → use GET /jobs?type=compute",
    description:
      "Alias of `GET /jobs` restricted to array-compute jobs. Kept for one release; answers with `Deprecation` and `Link: rel=successor-version` headers.",
    deprecated: true
  })
  public listComputeJobs(
    @Req() req: express.Request,
    @Res({ passthrough: true }) res: express.Response
  ): ComputeJobView[] {
    applyDeprecatedRouteHeaders(res, COMPUTE_JOBS_DEPRECATED_AT, computeJobsSuccessor(req, "?type=compute"));
    return listJobs("compute");
  }

  @Get("compute/jobs/:id")
  @ApiOperation({
    summary: "Deprecated → use GET /jobs/{id}",
    description: "Alias of `GET /jobs/{id}`. Kept for one release.",
    deprecated: true
  })
  public getComputeJob(
    @Param("id") id: string,
    @Req() req: express.Request,
    @Res({ passthrough: true }) res: express.Response
  ): ComputeJobView {
    applyDeprecatedRouteHeaders(res, COMPUTE_JOBS_DEPRECATED_AT, computeJobsSuccessor(req));
    return getJob(id);
  }

  @Delete("compute/jobs/:id")
  @ApiOperation({
    summary: "Deprecated → use DELETE /jobs/{id}",
    description: "Alias of `DELETE /jobs/{id}`. Kept for one release.",
    deprecated: true
  })
  public cancelComputeJob(
    @Param("id") id: string,
    @Req() req: express.Request,
    @Res({ passthrough: true }) res: express.Response
  ): { canceled: boolean } {
    applyDeprecatedRouteHeaders(res, COMPUTE_JOBS_DEPRECATED_AT, computeJobsSuccessor(req));
    return cancelJob(id);
  }
}
