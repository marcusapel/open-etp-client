// ============================================================================
// Seeded-dataset descriptors for the integration suites.
//
// The integration tests (TestClient, TestProtocolsIntegration) run against a
// store that was seeded with a known EPC/H5 pair (RDMS_SEED_DATASPACE /
// RDMS_PROJECTS_TO_IMPORT_IN_EML in the compose stack). Every data-dependent
// expectation (object counts, a focus representation, its interpretation, an
// array path, a filter) lives here, keyed by dataset name, so the suites stay
// data-driven and a different seed only needs a new entry — not test edits.
//
// Select with RDMS_TEST_SEEDED_DATASET (default: "drogon", the committed
// data/Demo_Drogon.epc + data/drogon_small.h5 fixture used by CI).
// ============================================================================

export interface SeededRepresentation {
  /** ETP data-object type, e.g. resqml20.obj_PolylineSetRepresentation. */
  type: string;
  uuid: string;
  /** Citation/Title of the object. */
  name: string;
  /** Number of representations of `type` in the dataspace. */
  countOfType: number;
  /** P3 getSources / getTargets counts for the object. */
  sourceCount: number;
  targetCount: number;
  /** Number of arrays reported by GET .../{type}/{uuid}/arrays. */
  arrayCount: number;
  /** eml20 EpcExternalPartReference that owns the arrays. */
  hdfProxyUuid: string;
  /** JSON path (from the resolved object) to the points Hdf5Dataset. */
  pointsJsonPath: string[];
  /** Points array: pathInResource and its first dimension. */
  pointsPath: string;
  pointsFirstDimension: number;
  /** Row/column coordinate of a point value and its expected value. */
  pointsProbe: { starts: [number, number]; value: number };
  /** An Int32 array of the object and its first value. */
  int32Path: string;
  int32FirstValue: number;
  /** OSDU WPC kind the manifest builder emits for the representation. */
  wpcKind: string;
}

export interface SeededInterpretation {
  type: string;
  uuid: string;
  /** Number of interpretations of `type` in the dataspace. */
  countOfType: number;
  /** Types used to filter the interpretation sources (representations + CRS). */
  sourceTypes: string[];
  /** getSources(interpretation, sourceTypes) count without secondary edges... */
  filteredSourceCount: number;
  /** ...and with includeSecondaryTargets at depth 10. */
  filteredSourceWithSecondaryCount: number;
  /** OSDU WPC kind the manifest builder emits for the interpretation. */
  wpcKind: string;
}

export interface SeededDataset {
  /** Dataspace path, e.g. demo/Drogon. */
  dataspace: string;
  /** Distinct data-object types in the dataspace. */
  typeCount: number;
  /** Total data objects (including the auto-import Activity + template). */
  objectCount: number;
  /** Relationship edges of the full dataspace graph. */
  edgeCount: number;
  /** An OData property filter and how many objects match it exactly. */
  filter: { property: string; value: string; count: number };
  representation: SeededRepresentation;
  interpretation: SeededInterpretation;
  /** WPC count of manifests/build for [representation, interpretation]. */
  manifestWpcCount: number;
}

const crsType = "resqml20.obj_LocalDepth3dCrs";

/**
 * data/Demo_Drogon.epc + data/drogon_small.h5 (Equinor Drogon synthetic field,
 * trimmed): 25 types, 186 imported objects + Activity/ActivityTemplate created
 * by the automated import = 188. Fault sticks are PolylineSetRepresentations
 * pointing at FaultInterpretations.
 */
const drogon: SeededDataset = {
  dataspace: "demo/Drogon",
  typeCount: 25,
  objectCount: 188,
  edgeCount: 493,
  filter: { property: "Domain", value: "depth", count: 37 },
  representation: {
    type: "resqml20.obj_PolylineSetRepresentation",
    uuid: "00c3f092-4ed0-4316-8c45-af49f472c99b",
    name: "F4",
    countOfType: 12,
    sourceCount: 1,
    targetCount: 2,
    arrayCount: 2,
    hdfProxyUuid: "5f208144-aba3-4d5b-906c-5ffb4294025c",
    pointsJsonPath: ["LinePatch", "0", "Geometry", "Points", "Coordinates"],
    pointsPath: "/RESQML/00c3f092-4ed0-4316-8c45-af49f472c99b/points_patch0",
    pointsFirstDimension: 30,
    pointsProbe: { starts: [12, 1], value: 5934257.649658203 },
    int32Path:
      "/RESQML/00c3f092-4ed0-4316-8c45-af49f472c99b/NodeCountPerPolyline_patch0",
    int32FirstValue: 2,
    wpcKind: "GenericRepresentation"
  },
  interpretation: {
    type: "resqml20.obj_FaultInterpretation",
    uuid: "2ec55c7d-a5dc-485d-8027-9e9fb941a855",
    countOfType: 6,
    sourceTypes: [
      crsType,
      "resqml20.obj_PolylineSetRepresentation",
      "resqml20.obj_IjkGridRepresentation"
    ],
    filteredSourceCount: 2,
    filteredSourceWithSecondaryCount: 14,
    wpcKind: "FaultInterpretation"
  },
  manifestWpcCount: 4
};

/**
 * Legacy Volve_Demo_Horizons_Depth seed (Emerson test package, not committed):
 * kept as data for servers still seeded with it.
 */
const volve: SeededDataset = {
  dataspace: "demo/Volve",
  typeCount: 16,
  objectCount: 91,
  edgeCount: 201,
  filter: { property: "SurfaceRole", value: "map", count: 3 },
  representation: {
    type: "resqml20.obj_TriangulatedSetRepresentation",
    uuid: "a3f31b20-c93a-4682-8f6c-71be087202a4",
    name: "Depth_Hugin_Fm_Top_ts",
    countOfType: 3,
    sourceCount: 4,
    targetCount: 2,
    arrayCount: 40,
    hdfProxyUuid: "53395ada-6f93-4bac-b506-d45997ded2a2",
    pointsJsonPath: ["TrianglePatch", "0", "Geometry", "Points", "Coordinates"],
    pointsPath: "/RESQML/a3f31b20-c93a-4682-8f6c-71be087202a4/points_patch0",
    pointsFirstDimension: 7523,
    pointsProbe: { starts: [12, 1], value: 5467.29 },
    int32Path: "/RESQML/a3f31b20-c93a-4682-8f6c-71be087202a4/triangles_patch0",
    int32FirstValue: 2048,
    wpcKind: "StructureMap"
  },
  interpretation: {
    type: "resqml20.obj_HorizonInterpretation",
    uuid: "30489e2b-0ee9-42df-ba14-50f32c85eec0",
    countOfType: 6,
    sourceTypes: [
      crsType,
      "resqml20.obj_TriangulatedSetRepresentation",
      "resqml20.obj_Grid2dRepresentation"
    ],
    filteredSourceCount: 1,
    filteredSourceWithSecondaryCount: 9,
    wpcKind: "HorizonInterpretation"
  },
  manifestWpcCount: 4
};

export const SEEDED_DATASETS: Readonly<Record<string, SeededDataset>> = {
  drogon,
  volve
};

const selected = process.env.RDMS_TEST_SEEDED_DATASET || "drogon";
if (!(selected in SEEDED_DATASETS)) {
  throw new Error(
    `RDMS_TEST_SEEDED_DATASET=${selected} is not one of ${Object.keys(
      SEEDED_DATASETS
    ).join(", ")}`
  );
}

/** The seeded dataset the integration suites run against. */
export const seededDataset: SeededDataset = SEEDED_DATASETS[selected];

/** Resolve a JSON path (array of keys) inside a resolved data object. */
export const getAtPath = (obj: unknown, path: string[]): any =>
  path.reduce<any>((cur, key) => (cur == null ? undefined : cur[key]), obj);
