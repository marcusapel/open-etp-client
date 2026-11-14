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

// This is needed until we upgrade eslint, currently nestjs generate false positive
import fs from "fs";

import { APP_FILTER, NestFactory } from "@nestjs/core";
import {
  MiddlewareConsumer,
  Module,
  NestModule,
  ValidationPipe
} from "@nestjs/common";

import { NestExpressApplication } from "@nestjs/platform-express";

import express from "express";
import { globSync } from "glob";
import helmet from "helmet";
import yaml from "js-yaml";
import compression from "compression";

import { bigIntToString } from "../mlTypes/XmlJsonUtil";

import * as clouds from "../providers";
import Logging from "../common/Logging";

import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

import { restApiRoutePath, swaggerUIUrl } from "./ControllerUtils";
import { restApiBodyLimit } from "../common/config";

import { normalizeDataspacePath } from "./dataspacePath";

import ExceptionCounterFilter from "../restApi/monitoring.module/ExceptionCounter.filter";
import GqlModule from "./graphql.module/graphql.module";

Logging.getLogger("EtpClient");

// requires all the files which conform to the given pattern and returns the list of defaults exports
function requireDefaults(pattern: string) {
  return globSync(pattern, { cwd: __dirname, absolute: true })
    .map(require)
    .map(imported => imported.default);
}

// requires all the controllers in the app
const controllers = requireDefaults("*.module/*.controller.+(js|ts)");

// requires all the controllers in the app
const providers = requireDefaults("*.module/*.provider.+(js|ts)");

// requires all the global middleware in the app
const middleware = requireDefaults("*.module/*.middleware.+(js|ts)");

@Module({
  imports: [GqlModule],
  controllers,
  providers: [
    ...providers,
    {
      provide: APP_FILTER,
      useClass: ExceptionCounterFilter
    }
  ]
})
class ApplicationModule implements NestModule {
  configure(consumer: MiddlewareConsumer): MiddlewareConsumer | void {
    consumer.apply(...middleware).forRoutes("/");
  }
}

export default async function app(): Promise<NestExpressApplication> {
  if (process.env.CLOUD_PROVIDER) {
    clouds.Config.setCloudProvider(process.env.CLOUD_PROVIDER);
    await clouds.ConfigFactory.build(clouds.Config.CLOUD_PROVIDER).init();
  }

  const etpLogger = Logging.getLogger("EtpClient");
  etpLogger.info(
    `- Initializing ${clouds.Config.CLOUD_PROVIDER || "default"} configurations`
  );

  const nestApp =
    await NestFactory.create<NestExpressApplication>(ApplicationModule);

  // allows for validation to be used
  // Subclass that skips validation for GraphQL custom params (@Parent, @Context)
  class GqlSafeValidationPipe extends ValidationPipe {
    async transform(value: any, metadata: any) {
      if (metadata.type === 'custom') return value;
      return super.transform(value, metadata);
    }
  }
  nestApp.useGlobalPipes(
    new GqlSafeValidationPipe({
      transform: true,
      skipUndefinedProperties: true,
      transformerPackage: require("class-transformer"),
      validatorPackage: require("class-validator"),
      whitelist: true,
      forbidNonWhitelisted: true,
      disableErrorMessages: false,
      validateCustomDecorators: false,
      forbidUnknownValues: false,
      stopAtFirstError: false,
      dismissDefaultMessages: false,
      validationError: {
        target: false,
        value: false
      }
    })
  );

  etpLogger.info(`- Swagger running on ${swaggerUIUrl}`);

  // allows for NestJS's auto documentation feature to be used
  const config = new DocumentBuilder()
    .setTitle("Reservoir DMS")
    .setDescription(
      `REST API for OSDU Reservoir DMS (M28).`
    )
    .setVersion("1.3.0-M28")
    .setLicense(
      "Apache 2.0",
      "https://www.apache.org/licenses/LICENSE-2.0.html"
    )
    .addBearerAuth(
      { type: "http", scheme: "bearer" },
      "HTTPBearer"
    )
    .addServer(restApiRoutePath.replace(/\/$/, ""))
    .addTag("Dataspaces",
      "Manage dataspaces: list, create, get info, lock/unlock, validate, clone, and delete. " +
      "A dataspace is the top-level container; pass its URL-encoded id as the `dataspaceId` path segment for all resource operations."
    )
    .addTag("Manifest",
      "OSDU manifest generation from ETP dataspaces - read-only, no transaction required. " +
      "Common use case: browse resources, then generate a manifest in a single call. " +
      "Supported source domains: RESQML 2.0.1 & 2.2, PRODML 2.3, WITSML 2.1, EML 2.3. " +
      "Use `GET /health/converters` to list all registered source types and their target OSDU kinds."
    )
    .addTag("Resources",
      "Read-only access to ETP dataspaces, objects, relationships, and data arrays. " +
      "Use `dataspaceId` as a URL-encoded path (e.g., `foo%2Fdrogon` for `foo/drogon`). " +
      "Graph endpoints (`/graph/…`) return edges between resources; flat endpoints (`/resources/…`) return lists without edges. " +
      "**Graph scope**: `self` (direct), `targets` (referenced by), `sources` (referencing), `targetsOrSelf`, `sourcesOrSelf`. " +
      "**Depth**: 1 = immediate, N = recursive, 0 = unlimited (may timeout). " +
      "**Pagination**: `$skip`/`$top` are applied client-side after fetch (ETP has no server-side pagination). " +
      "**EPC export**: `GET /epc` gathers the dataspace (or a `uuids` subset) plus every DOR-referenced child and their HDF5 arrays into a self-contained `.epc` package — the read-side inverse of the EPC upload under Write. " +
      "No transaction required."
    )
    .addTag("Query",
      "Body-driven search and semantic-web metadata — everything you reach by a filter or batch rather than a single path-addressed `GET /resources/…` call. " +
      "**Search**: `POST /query/objects/find` returns matching objects with full content; `POST /query/graph/search` runs a batch graph search across multiple URIs (Discovery Protocol 3). " +
      "**Linked data**: the public, read-only `GET /rdf/context` (JSON-LD context), `GET /rdf/ontology` (graph ontology), and `GET /rdf/alignment` (RESQML→OSDU OWL alignment) complement the RDF/CSV/GraphML serializations of the resource graph."
    )
    .addTag("GraphQL",
      "Typed, field-selection access to the RESQML/ETP graph (Apollo at `POST /graphql`). " +
      "The record-retrieval sibling of the relationship-centric `/cypher` and the RDF `/sparql` endpoints: ask for exactly the objects, fields, arrays and nested `targets`/`sources` you need in one round-trip, with an interactive playground in non-production. " +
      "Body: `{ query, variables?, operationName? }`. An SDL snapshot is committed at `src/schema.gql` and served via introspection."
    )
    .addTag("Cypher",
      "Read-only openCypher over the RESQML/ETP property graph — the relationship/lineage sibling of `/graphql` and `/sparql`. " +
      "Nodes are RESQML resources; relationships are DataObjectReferences whose role is inferred from the RESQML tier chain (labels match the data-object type by substring, e.g. `Grid`, `Interpretation`, or a fully-qualified `resqml20.obj_IjkGridRepresentation`). " +
      "`POST /cypher` runs a single read-only `MATCH … [WHERE …] RETURN … [ORDER BY] [SKIP] [LIMIT]` over one dataspace, supporting directed/undirected and variable-length `*min..max` paths (capped at 10 hops), `AND/OR/NOT`, string predicates, `DISTINCT` and `AS` aliases. " +
      "Writes (`CREATE/MERGE/SET/DELETE`), `WITH`, `UNWIND`, `CALL` and `OPTIONAL MATCH` are rejected with HTTP 400."
    )
    .addTag("SPARQL",
      "Read-only SPARQL 1.1 subset over the RESQML/ETP graph as **RDF** — the semantic-web sibling of `/graphql` and `/cypher`, and the query counterpart to the `/rdf/*` endpoints that emit the same triples. " +
      "`POST /sparql` queries one dataspace projected into the published `rddms:`/`rddmst:` vocabulary (`rdf`, `rdfs`, `xsd`, `dcterms`, `rddms`, `rddmst` prefixes are pre-declared). " +
      "`SELECT`/`ASK` return the W3C SPARQL JSON results shape; `CONSTRUCT`/`DESCRIBE` return triples (optionally Turtle/JSON-LD). Supports BGP, `FILTER` (comparisons, `regex`/`CONTAINS`/`STRSTARTS`/`STRENDS`/`BOUND`/`isIRI`/`isLiteral`), and fixed-predicate property paths `pred*`/`pred+` (capped at 10 hops). " +
      "Updates, `SERVICE`, `OPTIONAL`, `UNION`, `BIND`, `VALUES`, named graphs and aggregation are rejected with HTTP 400."
    )
    .addTag("Compute jobs",
      "Asynchronous array compute: submit a batch of multi-array `where-multi` targeting queries as one job (`POST /compute/jobs/where-multi`), then list (`GET /compute/jobs`), poll (`GET /compute/jobs/{id}`) or cancel (`DELETE /compute/jobs/{id}`) it. " +
      "The synchronous single-array counterparts live under Resources (`.../arrays/{pathInResource}/stats|reduce|where`, `.../arrays/where-multi`, `.../arrays/arith`); use a job when the batch would exceed the request deadline."
    )
    .addTag("Transactions",
      "Start, commit, or rollback a transaction. Required before any write operation. " +
      "Auto-rollback after timeout (default 300 s). One active transaction per dataspace."
    )
    .addTag("Write",
      "Create, update, and delete objects and upload EPC+H5 files. " +
      "**Requires a transaction** - start one first via Transactions, then pass `transactionId`. " +
      "Typical flow: create dataspace → start transaction → put objects → put arrays → commit."
    )
    .addTag("Well",
      "Wells, wellbores and well logs in ETP dataspaces — one section for the whole well lifecycle. " +
      "WITSML 2.1 is the authoritative store; a thin RESQML graph carries the geomodelling representations the reservoir model references. " +
      "**Discover**: `GET /wells` runs a well-centric, hierarchy-resolved search across dataspaces. " +
      "**Store / read WITSML**: `PUT /witsml/store` and `POST /witsml/query` persist and retrieve WITSML/EnergyML containers (WITSML 2.1 and 1.4.1 — Well, Wellbore, WellLog/ChannelSet, Trajectory). " +
      "**Log file I/O**: `POST /ddms/v3/welllogs` ingests a LAS/CSV/DLIS log as WITSML channels; `GET /ddms/v3/welllogs/{id}` exports a stored ChannelSet back to LAS. " +
      "**WITSML ↔ RESQML bridge** (so the geomodel can reference the well, and vice-versa): `POST /ddms/v3/wellbores/resqml` authors a native, design-first RESQML wellbore (a planned well with no WITSML backing yet); `POST /ddms/v3/wellbores/{id}/resqml` bridges an existing WITSML wellbore into a WellboreFeature + WellboreInterpretation by reference; `POST /ddms/v3/wellboretrajectories/{id}/resqml` builds a WellboreTrajectoryRepresentation from survey stations; `POST /ddms/v3/welllogs/{id}/resqml` authors a WellboreFrameRepresentation + ContinuousProperty curves. " +
      "**Enrich**: `PUT /dataspaces/{dataspaceId}/wells/markers` writes a WellboreMarkerFrameRepresentation with per-marker stratigraphy/FIRP linkage (reuse / OSDU-SRN masterdata / auto-create). " +
      "The `/ddms/v3/*` routes are an OSDU Wellbore-DDMS-compatible surface; the data lives natively in RDDMS. A well may start life in either store — drilled-and-sampled in WITSML, or designed in RESQML — and the two cross-reference each other; whichever is authoritative, both resolve to the same OSDU **Well** masterdata record so the catalog identity stays single.")
    .addTag("PWLS", "PWLS v4.0 curve mnemonic resolution and validation. Domain-specific - maps vendor mnemonics to standard property names.")
    .addTag("Seismic",
      "Seismic-domain interpretation writes and validation: velocity models (`PUT /seismic/velocity`), checkshot surveys (`PUT /seismic/checkshots`), gridded horizons (`PUT /seismic/horizons/gridded`) and picked horizon control points (`PUT /seismic/horizons/control-points`), plus fault geometry — fault sticks (`PUT /seismic/faults/sticks`) and fault control points (`PUT /seismic/faults/control-points`) — and a standalone `POST /seismic/validate` shape check. " +
      "Horizon and fault writes are FIRP-complete (feature + interpretation created when no `interpretationUuid` is given) and share one masterdata identity resolver: an `interpretationSrn`/`featureSrn` derives a deterministic UUID so a re-PUT upserts the same object. " +
      "Writes auto-open a transaction unless a `transactionId` is supplied."
    )
    .addTag("Reservoir",
      "The reservoir layer: grid geometry I/O, grid-attached features, and the reservoir **model** organisation objects bound onto the grid. " +
      "**Grid I/O**: import a GRDECL deck (`PUT /grids?format=grdecl`); export a grid as GRDECL, binary EGRID (geometry) or INIT (static properties) via one route (`GET /grids/{uuid}/export?format=grdecl|egrid|init`). " +
      "**Grid-attached features**: fault connections + transmissibility multipliers (`PUT /grids/connection-set`, RESQML `GridConnectionSetRepresentation` + MULTFLT) and blocked wellbores with per-cell properties (`PUT /grids/blocked-wellbore`). `GET /grid-property-mappings` exposes the canonical OSDU↔RESQML↔GRDECL keyword registry. " +
      "**Model layer**: `PUT /reservoir/zones` writes a `StratigraphicColumnRankInterpretation` (N units + `OrganizationFeature` + optional `StratigraphicColumn`); `PUT /reservoir/regions` writes a per-cell region-code array (`CategoricalProperty` + `StringTableLookup` when a `legend` is given, else `DiscreteProperty`); `PUT /reservoir/fluid-model` writes a multi-region `RockFluidOrganizationInterpretation` (RESQML 2.2) with optional GOC/WOC/FWL contacts. " +
      "**Grid binding**: `PUT /grids/{gridUuid}/stratigraphic-units` (`IntervalStratigraphicUnits`, interval→zone) and `PUT /grids/{gridUuid}/fluid-phase-units` (`CellFluidPhaseUnits`, cell→fluid unit). " +
      "Writes auto-open a transaction unless a `transactionId` is supplied."
    )
    .addTag("Health", "Liveness, readiness probes, and server metadata. Use `GET /health/converters` to list all registered RESQML/WITSML → OSDU converter mappings.")
    .addTag("Authentication", "Token info and session management")
    .addTag("Metrics", "Prometheus metrics endpoint")
    .build();

  const document = SwaggerModule.createDocument(nestApp, config);

  // Group dataspace-lifecycle operations (list/create/info/lock/validate/
  // clone/delete) under their own "Dataspaces" tag so they form a section
  // ahead of Resources, instead of being split between Resources and Write.
  // Then order operations to follow the natural workflow: manage dataspaces,
  // drill down into resources (list -> object -> references/arrays -> array
  // content), search, write, transactions, manifest, domain-specific
  // (WITSML/PWLS) and operational endpoints. This drives both the generated
  // JSON/YAML and (with operationsSorter off) the Swagger UI order.
  if (document.paths) {
    const paths: any = document.paths;

    // 0) Document the Apollo-served GraphQL endpoint. `/graphql` is mounted by
    // the Apollo driver (not a NestJS controller), so it is absent from the
    // generated spec; inject a documentation-only POST so GraphQL sits in the
    // spec/UI alongside its graph-query siblings /cypher and /sparql.
    if (!paths["/graphql"]) {
      paths["/graphql"] = {
        post: {
          tags: ["GraphQL"],
          summary: "Execute a GraphQL query over the RESQML/ETP graph",
          description:
            "Apollo GraphQL endpoint (code-first schema, SDL at `src/schema.gql`, " +
            "introspection + playground enabled in non-production). The typed, " +
            "field-selection sibling of `/cypher` (traversal) and `/sparql` (RDF): " +
            "request objects, fields, arrays and nested `targets`/`sources` in one " +
            "round-trip. Standard GraphQL-over-HTTP POST body.",
          security: [{ HTTPBearer: [] }],
          parameters: [
            {
              name: "data-partition-id",
              in: "header",
              required: true,
              description: "Data partition id (ex. 'osdu')",
              schema: { type: "string", example: "osdu" }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["query"],
                  properties: {
                    query: {
                      type: "string",
                      description: "GraphQL document (query or mutation).",
                      example:
                        "query ($uri: String!) { resource(uri: $uri) { uri name type targets { uri type } } }"
                    },
                    variables: {
                      type: "object",
                      additionalProperties: true,
                      description: "Values for the query's `$`-variables.",
                      example: {
                        uri: "eml:///dataspace('demo/drogon')/resqml20.obj_IjkGridRepresentation(0c8a1e2f-3b7d-4e56-9a81-2f6c4b0d9e73)"
                      }
                    },
                    operationName: {
                      type: "string",
                      description: "Operation to run when the document defines several.",
                      nullable: true
                    }
                  }
                }
              }
            }
          },
          responses: {
            "200": {
              description:
                "Standard GraphQL response: `{ data, errors? }`. HTTP 200 even " +
                "when `errors` is present (GraphQL-over-HTTP semantics).",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      data: { type: "object", additionalProperties: true, nullable: true },
                      errors: { type: "array", items: { type: "object", additionalProperties: true } }
                    }
                  }
                }
              }
            }
          }
        }
      };
    }

    // 1) Re-tag the dataspace-lifecycle operations into the Dataspaces section.
    const dataspaceOps: Record<string, string[]> = {
      "/dataspaces": ["get", "post"],
      "/dataspaces/{dataspaceId}/info": ["get"],
      "/dataspaces/{dataspaceId}/lock": ["post", "delete"],
      "/dataspaces/{dataspaceId}/validate": ["post"],
      "/dataspaces/{dataspaceId}/clone": ["post"],
      "/dataspaces/{dataspaceId}/copy": ["put"],
      "/dataspaces/{dataspaceId}": ["delete"]
    };
    for (const [p, methods] of Object.entries(dataspaceOps)) {
      const item = paths[p];
      if (!item) continue;
      for (const m of methods) {
        if (item[m]) item[m].tags = ["Dataspaces"];
      }
    }

    // 1b) Normalise section membership. NestJS merges class-level and
    // method-level @ApiTags, so grid endpoints could end up double-tagged and
    // appear twice. Assign each operation exactly one canonical tag here so the
    // sections are clean: fold search + growing-object + channel + linked-data
    // reads into Query, and everything grid/model/EPC into one "Reservoir"
    // section. This map is the single source of truth and overrides whatever
    // the decorators produced.
    const sectionByPath: Record<string, string> = {
      // Query — body-driven search, streaming reads, and semantic-web metadata.
      "/query/resources/find": "Query",
      "/query/objects/find": "Query",
      "/query/graph/search": "Query",
      "/query/growing/metadata": "Query",
      "/query/growing/range": "Query",
      "/query/channels/metadata": "Query",
      "/rdf/context": "Query",
      "/rdf/ontology": "Query",
      "/rdf/alignment": "Query",
      // Resources — read-side, whole-dataspace/subset EPC+H5 export and the
      // synchronous array compute routes.
      "/dataspaces/{dataspaceId}/epc": "Resources",
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}/reduce": "Resources",
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}/where": "Resources",
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/where-multi": "Resources",
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/arith": "Resources",
      // Compute jobs — asynchronous batch compute.
      "/compute/jobs/where-multi": "Compute jobs",
      "/compute/jobs": "Compute jobs",
      "/compute/jobs/{id}": "Compute jobs",
      // Well — log-structure alignment is a well-log helper, not its own
      // section.
      "/dataspaces/{dataspaceId}/log-structure/align": "Well",
      // Reservoir — grid geometry I/O, grid-attached features, and the
      // model organisation objects + their grid binding.
      "/dataspaces/{dataspaceId}/grids": "Reservoir",
      "/dataspaces/{dataspaceId}/grids/{uuid}/export": "Reservoir",
      "/dataspaces/{dataspaceId}/grids/connection-set": "Reservoir",
      "/dataspaces/{dataspaceId}/grids/blocked-wellbore": "Reservoir",
      "/dataspaces/grid-property-mappings": "Reservoir",
      "/dataspaces/{dataspaceId}/reservoir/zones": "Reservoir",
      "/dataspaces/{dataspaceId}/reservoir/regions": "Reservoir",
      "/dataspaces/{dataspaceId}/reservoir/fluid-model": "Reservoir",
      "/dataspaces/{dataspaceId}/grids/{gridUuid}/stratigraphic-units": "Reservoir",
      "/dataspaces/{dataspaceId}/grids/{gridUuid}/fluid-phase-units": "Reservoir"
    };
    for (const [p, tag] of Object.entries(sectionByPath)) {
      const item = paths[p];
      if (!item) continue;
      for (const op of Object.values(item)) {
        if (op && typeof op === "object") (op as { tags?: string[] }).tags = [tag];
      }
    }

    // 2) Order the paths. One section per topic, in the order a user meets
    // them; inside a section the common calls come first and the niche /
    // deprecated ones sit at the bottom. Every route must be listed here:
    // anything missing falls to the end alphabetically.
    const workflowOrder = [
      // ── Dataspaces (lifecycle: create → inspect → lock → validate → clone/copy → delete) ──
      "/dataspaces",                                                              // list & create
      "/dataspaces/{dataspaceId}/info",                                           // info
      "/dataspaces/{dataspaceId}/lock",                                           // lock / unlock
      "/dataspaces/{dataspaceId}/validate",                                       // validate content
      "/dataspaces/{dataspaceId}/clone",                                          // clone (new dataspace)
      "/dataspaces/{dataspaceId}/copy",                                           // copy content into an existing dataspace
      "/dataspaces/{dataspaceId}",                                                // delete
      // ── Manifest (build → poll the async job) ──
      "/manifests/build",
      "/manifests/jobs/{jobId}",
      // ── Resources: drill-down (dataspace → type → object → references → arrays → array content) ──
      "/dataspaces/{dataspaceId}/resources/all",                                  // all resources
      "/dataspaces/{dataspaceId}/resources",                                      // types (+ put objects)
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}",                     // by type
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}",              // one object (+ delete)
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/targets",      // referenced-by
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/sources",      // referencing
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays",       // arrays of an object
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}/metadata", // array metadata
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}",          // array content (sub-array)
      // ── Resources: server-side array compute (common → specialised) ──
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}/stats",    // STATS
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}/reduce",   // REDUCE
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/{pathInResource}/where",    // WHERE
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/where-multi",               // WHEREN (multi-array)
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/arrays/arith",                     // ARITH
      // ── Resources: export, projections, rarely used / deprecated (section bottom) ──
      "/dataspaces/{dataspaceId}/epc",                                            // export dataspace / uuid subset as EPC+H5
      "/dataspaces/{dataspaceId}/resources/{dataObjectType}/{guid}/rdf",          // single-object RDF projection
      "/dataspaces/multi-resources/get-content",                                  // batch get object content
      "/dataspaces/{dataspaceId}/deleted",                                        // tombstones
      "/dataspaces/{dataspaceId}/graph/all",                                      // deprecated graph variants
      "/dataspaces/{dataspaceId}/graph/{dataObjectType}/{guid}/targets",
      "/dataspaces/{dataspaceId}/graph/{dataObjectType}/{guid}/sources",
      // ── Query (find → fetch → growing/channel reads → linked-data metadata) ──
      "/query/resources/find",                                                    // DiscoveryQuery (13)
      "/query/objects/find",                                                      // find + content
      "/query/graph/search",                                                      // batch graph search (3)
      "/query/growing/metadata",                                                  // GrowingObject (6)
      "/query/growing/range",
      "/query/channels/metadata",                                                 // ChannelSubscribe (21)
      "/rdf/context",                                                             // linked-data metadata
      "/rdf/ontology",
      "/rdf/alignment",
      // ── Graph queries (GraphQL record retrieval, Cypher traversal, SPARQL/RDF) ──
      "/graphql",
      "/cypher",
      "/sparql",
      // ── Compute jobs (submit → list → poll/cancel) ──
      "/compute/jobs/where-multi",
      "/compute/jobs",
      "/compute/jobs/{id}",
      // ── Transactions ──
      "/dataspaces/{dataspaceId}/transactions",
      "/dataspaces/{dataspaceId}/transactions/{transactionId}",
      // ── Write (objects → arrays → tables → EPC upload) ──
      "/dataspaces/{dataspaceId}/resources/arrays",
      "/dataspaces/{dataspaceId}/resources/tables/column-based",
      "/dataspaces/{dataspaceId}/epc/upload",
      // ── Well (discover → store/read WITSML → log I/O → RESQML bridge → enrich → helpers) ──
      "/wells",                                           // discover wells across dataspaces
      "/witsml/store",                                    // ingest WITSML/EnergyML containers
      "/witsml/query",                                    // read stored WITSML objects back
      "/ddms/v3/welllogs",                                // ingest a LAS/CSV/DLIS log as WITSML channels
      "/ddms/v3/welllogs/{id}",                           // export a stored ChannelSet back to LAS
      "/ddms/v3/wellbores/{id}/resqml",                   // bridge WITSML wellbore → RESQML feature + interpretation
      "/ddms/v3/wellboretrajectories/{id}/resqml",        // survey stations → RESQML trajectory
      "/ddms/v3/welllogs/{id}/resqml",                    // curves → RESQML frame + ContinuousProperty
      "/ddms/v3/wellbores/resqml",                        // design-first native RESQML wellbore (no WITSML backing)
      "/dataspaces/{dataspaceId}/wells/markers",          // marker frame enrichment
      "/dataspaces/{dataspaceId}/log-structure/align",    // co-index curves onto one index axis (helper)
      // ── PWLS (resolve → validate → browse → maintain) ──
      "/pwls/resolve",
      "/pwls/validate",
      "/pwls/hierarchy",
      "/pwls/catalog",
      "/pwls/status",
      // ── Seismic (survey geometry → horizons → faults → time/depth → standalone check) ──
      "/dataspaces/{dataspaceId}/seismic/bingrid",
      "/dataspaces/{dataspaceId}/seismic/horizons/gridded",
      "/dataspaces/{dataspaceId}/seismic/horizons/control-points",
      "/dataspaces/{dataspaceId}/seismic/faults/sticks",
      "/dataspaces/{dataspaceId}/seismic/faults/control-points",
      "/dataspaces/{dataspaceId}/seismic/velocity",
      "/dataspaces/{dataspaceId}/seismic/checkshots",
      "/seismic/validate",
      // ── Reservoir (grid I/O → grid-attached features → model → grid binding → registry) ──
      "/dataspaces/{dataspaceId}/grids",                                          // import grid (GRDECL)
      "/dataspaces/{dataspaceId}/grids/{uuid}/export",                            // export grid (grdecl|egrid|init)
      "/dataspaces/{dataspaceId}/grids/connection-set",                           // fault connections + MULTFLT
      "/dataspaces/{dataspaceId}/grids/blocked-wellbore",                         // blocked wellbore
      "/dataspaces/{dataspaceId}/reservoir/zones",                                // stratigraphic zonation
      "/dataspaces/{dataspaceId}/reservoir/regions",                              // SATNUM/PVTNUM/… regions
      "/dataspaces/{dataspaceId}/reservoir/fluid-model",                          // multi-region fluid organisation
      "/dataspaces/{dataspaceId}/grids/{gridUuid}/stratigraphic-units",           // bind zones → grid intervals
      "/dataspaces/{dataspaceId}/grids/{gridUuid}/fluid-phase-units",             // bind fluid model → grid cells
      "/dataspaces/grid-property-mappings",                                       // keyword registry
      // ── Operational (health → capabilities → auth → metrics) ──
      "/health/readiness",
      "/health/liveness",
      "/health/info",
      "/info",
      "/health/capabilities",
      "/health/converters",
      "/auth/token",
      "/metrics"
    ];
    const orderIndex = (p: string): number => {
      const i = workflowOrder.indexOf(p);
      return i === -1 ? workflowOrder.length : i;
    };
    const sorted = Object.entries(paths).sort(
      ([a], [b]) => orderIndex(a) - orderIndex(b) || a.localeCompare(b)
    );
    document.paths = Object.fromEntries(sorted) as typeof document.paths;
  }

  // Generate the API spec files with 2-space indentation forced. All three are
  // derived from the same in-memory `document` so they never drift:
  //   - swagger.json   : historical filename kept for backwards compatibility
  //   - openapi.json   : canonical OpenAPI 3 JSON (byte-identical to swagger.json)
  //   - openapi.yaml   : YAML rendering of the same document
  // Do not generate the files in production.
  if (process.env.NODE_ENV !== "production") {
    const specJson = JSON.stringify(document, null, 2);
    fs.writeFileSync("./swagger.json", specJson);
    fs.writeFileSync("./openapi.json", specJson);
    fs.writeFileSync(
      "./openapi.yaml",
      yaml.dump(document, { noRefs: true })
    );
  }

  // default document URLs are siblings of the UI path ("<path>-json"/"-yaml"),
  // e.g. "/api/reservoir-ddms/v2-json". Prefix-scoped ingress (the cimpl Istio
  // VirtualService matches the segment-aware prefix "/api/reservoir-ddms/v2")
  // does NOT route that sibling segment, so the spec 404s at the gateway.
  // Nesting the documents under the prefix keeps the raw JSON/YAML reachable
  // through the ingress ("<path>/openapi.json" and "<path>/openapi.yaml").
  const specBase = restApiRoutePath.replace(/\/+$/, "");
  SwaggerModule.setup(restApiRoutePath, nestApp, document, {
    jsonDocumentUrl: `${specBase}/openapi.json`,
    yamlDocumentUrl: `${specBase}/openapi.yaml`,
    swaggerOptions: {
      apisSorter: "alpha",
      // Preserve the spec (workflow) order of operations within each tag
      // rather than sorting alphabetically, so the UI reads as a drill-down.
      modelsSorter: "alpha",
      tagsSorter: (a: any, b: any) => {
        const order = document.tags?.map((t: any) => t.name) ?? [];
        const ia = order.indexOf(a);
        const ib = order.indexOf(b);
        return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
      }
    }
  });

  nestApp.setGlobalPrefix(restApiRoutePath);

  // Some ingress layers (e.g. Istio/Envoy path normalization) decode the "%2F"
  // in a dataspace id (e.g. "demo/Volve" -> …/dataspaces/demo%2FVolve/…) back
  // to a literal "/" before the request reaches this pod, which splits the id
  // across path segments and breaks route matching (spurious 404s). Re-encode
  // it here so slash-containing dataspace ids route correctly on every platform.
  nestApp.use(
    (
      req: express.Request,
      _res: express.Response,
      next: express.NextFunction
    ) => {
      const normalized = normalizeDataspacePath(req.url);
      if (normalized !== req.url) {
        req.url = normalized;
      }
      return next();
    }
  );

  nestApp.use(express.json({ limit: restApiBodyLimit }));
  nestApp.use(express.urlencoded({ limit: restApiBodyLimit, extended: true }));
  // Raw body parser for binary array uploads (PUT .../arrays/:path with
  // `Content-Type: application/octet-stream`). Only octet-stream requests are
  // matched, so JSON/urlencoded routes are unaffected.
  nestApp.use(
    express.raw({ type: "application/octet-stream", limit: restApiBodyLimit })
  );
  // Compress responses (gzip/brotli via Accept-Encoding negotiation). This is a
  // pure bytes-on-wire win for the JSON routes — especially large numeric array
  // payloads, which compress very well. We explicitly skip
  // `application/octet-stream` (our raw binary array responses) so we don't burn
  // CPU gzipping already-compact, poorly-compressible float/int buffers and can
  // keep streaming them straight through. `Cache-Control: no-transform` is still
  // honoured by the default filter for every other type.
  nestApp.use(
    compression({
      filter: (req, res) => {
        const type = res.getHeader("Content-Type");
        if (
          typeof type === "string" &&
          type.includes("application/octet-stream")
        ) {
          return false;
        }
        return compression.filter(req, res);
      }
    })
  );
  nestApp.use(helmet());
  nestApp.use(helmet.hidePoweredBy());
  nestApp.use(helmet.noSniff());
  nestApp.use(helmet.contentSecurityPolicy());

  // Set REST allowed methods to add security
  const allowedMethods = ["POST", "GET", "DELETE", "PUT"];
  nestApp.use(
    (
      req: express.Request,
      res: express.Response,
      next: express.NextFunction
    ) => {
      if (!allowedMethods.includes(req.method)) {
        res.status(405).send("Method Not Allowed");
        return;
      }
      return next();
    }
  );

  const adapt = nestApp.getHttpAdapter().getInstance();
  adapt.get("/swagger-ui/index.html", function (req, res) {
    return res.redirect(302, restApiRoutePath);
  });

  /*****************************************************************/
  /// Swagger endpoints
  nestApp.set("json replacer", bigIntToString);
  return nestApp;
}
