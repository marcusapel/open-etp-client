/**
 * Bulk-dataset discovery shared by every write lane.
 *
 * One row per schema generation: the element that marks a bulk dataset inside
 * a data object and the sibling reference that names its ETP array container.
 * Without a resolvable container reference the owning object is the container
 * (mirror of open-etp-server `FilePart.cpp` `kDatasetMarkers`).
 *
 * The walker runs over any JS tree of a data object - the client's XML→JS
 * objects (`$type`, `HdfProxy.UUID`) and fast-xml-parser output alike - so the
 * EPC uploader, `findDataArrays` and the array preflight share one rule.
 */

export interface DatasetMarker {
    /** Element holding the dataset path. */
    readonly marker: string;
    /** Sibling naming the container: a DOR (`HdfProxy`, `ExternalDataset`) or an `eml:///` URI. */
    readonly containerRef: string;
    /** Schema line the marker belongs to (documentation / diagnostics). */
    readonly line: string;
}

export const DATASET_MARKERS: readonly DatasetMarker[] = Object.freeze([
    { marker: "PathInHdfFile", containerRef: "HdfProxy", line: "2.0" }, // EML 2.0 Hdf5Dataset
    { marker: "PathInExternalFile", containerRef: "URI", line: "2.3" }, // EML 2.3 ExternalDataArrayPart
    { marker: "PathInResource", containerRef: "ExternalDataset", line: "3.0" }, // RESQML 3.0 DataArrayPart values
    { marker: "CumulativeLengthPath", containerRef: "ExternalDataset", line: "3.0" } // RESQML 3.0 DataArrayPart jagged lengths
]);

/** Bare class names of the objects that exist only to contain arrays (stored ahead of their users). */
export const ARRAY_CONTAINER_TYPES: ReadonlySet<string> = new Set([
    "obj_EpcExternalPartReference", // EML 2.0
    "EpcExternalPartReference", // EML 2.3
    "ExternalDataset" // RESQML 3.0
]);

export interface DatasetRef {
    /** Dataset path inside the external resource (`pathInResource`). */
    readonly path: string;
    /** UUID of the array container; `undefined` = the owning object itself. */
    readonly containerUuid?: string;
    /** `family.Type` of the container when the reference states it (DOR QualifiedType / ContentType / URI). */
    readonly containerQualifiedType?: string;
}

const UUID_RE = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const CONTENT_TYPE_RE = /^application\/x-(\w+)\+xml;version=([\d.]+);type=(\w+)$/;
const EML_URI_RE = /^eml:\/\/\/(?:dataspace\([^)]*\)\/)?(\w+)\.(\w+)\(([^)]+)\)/;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
/** Text content of a leaf; attribute-bearing leaves parse as `{ "#text": … }`. */
const text = (v: unknown): string | undefined =>
    typeof v === "string"
        ? v
        : typeof v === "number"
          ? String(v)
          : isRecord(v) && "#text" in v
            ? text(v["#text"])
            : undefined;

/** Container identity named by a marker's sibling reference (DOR or URI); `undefined` = owner. */
function containerOf(ref: unknown): Pick<DatasetRef, "containerUuid" | "containerQualifiedType"> {
    if (isRecord(ref)) {
        const uuid = text(ref.Uuid ?? ref.UUID ?? ref.uuid);
        if (!uuid) return {};
        const ct = text(ref.ContentType);
        const m = ct ? CONTENT_TYPE_RE.exec(ct) : null;
        const qualifiedType = text(ref.QualifiedType) ?? (m ? `${m[1]}${m[2].replace(/\./g, "")}.${m[3]}` : undefined);
        return { containerUuid: uuid, containerQualifiedType: qualifiedType };
    }
    const uri = text(ref);
    if (uri) {
        // EML 2.3 names the container by URI: a data-object identity keys the
        // array on that object; a bare file name (arrays.h5) means the owner.
        const m = EML_URI_RE.exec(uri);
        if (m && UUID_RE.test(m[3])) return { containerUuid: m[3], containerQualifiedType: `${m[1]}.${m[2]}` };
    }
    return {};
}

/**
 * Every bulk dataset referenced below `node`, in document order. DOR subtrees
 * are not descended (a reference never carries a dataset).
 */
export function datasetRefs(node: unknown): DatasetRef[] {
    const out: DatasetRef[] = [];
    const walk = (n: unknown): void => {
        if (Array.isArray(n)) {
            n.forEach(walk);
            return;
        }
        if (!isRecord(n)) return;
        for (const { marker, containerRef } of DATASET_MARKERS) {
            const path = text(n[marker]);
            if (path) out.push({ path, ...containerOf(n[containerRef]) });
        }
        for (const [key, value] of Object.entries(n)) {
            if (key.startsWith("@_") || key.startsWith("$")) continue;
            if (isRecord(value) && typeof value.$type === "string" && value.$type.endsWith("DataObjectReference")) continue;
            walk(value);
        }
    };
    walk(node);
    return out;
}
