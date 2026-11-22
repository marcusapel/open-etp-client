/**
 * N-D (tensor) property builder — the RESQML 3.0.0 `AxisDefinition` path.
 *
 * A property whose array has more dimensions than its indexable element
 * (e.g. an ultra-deep azimuthal-resistivity acquisition log
 * `[node, spacing, frequency, azimuth-bin]`, an inversion curtain
 * `[node, tvd-offset]`, a DoD envelope `[node, toolface]`) is self-describing on
 * the 3.0.0 line: `ArrayParts[0].Dimensions` carries the shape and one
 * `AxisDefinition` per non-element dimension names, types and gives the
 * coordinates of that axis (WITSML 2.x `Channel.AxisDefinition` analogue,
 * WP-12 D-31). The builder enforces the registry rules S20 (one axis per extra
 * dimension), S21 (axis Count == Dimensions[Order]) and S22 (Orders 1..N) at
 * construction, so what it emits passes the Python / TS / C++ rule engines.
 *
 * On the 2.x lines the same spec degrades losslessly-as-possible: an N-D
 * `PatchOfValues` (HDF5 arrays are N-D already), `Count = values per element`,
 * and the axis semantics as `ExtraMetadata` (`axis.<order>.<field>`) — the
 * standard 2.x escape hatch — so a WITSML array channel can be promoted on any
 * supported RESQML line from one call.
 *
 * Chunking: `chunkDimensions` is stamped as `DataArrayPart.ChunkDimensions`
 * (3.0.0) and forwarded to the store as ETP `preferredSubarrayDimensions` on
 * the bulk array for every line, so a growing (while-drilling) tensor appends
 * station slabs without rewriting the array.
 */

import type { DataObject, DataArrayInput } from "./types";
import { BuiltObject, ResqmlVersion, citation, etype, newUuid, ref, rtype, schemaVersion, versionInfo } from "./core";
import { IndexableElement, buildContinuousProperty } from "./property";
import type { AxisRole, ArrayElementType } from "../model/resqml3/model";

/** Regular axis: `start, start+step, …` (`lattice` encoding, zero bulk). */
export interface LatticeAxisValues {
    start: number;
    step: number;
}

/** One non-element dimension of a tensor property. Order is positional. */
export interface AxisSpec {
    /** Axis label (e.g. `transmitter spacing`, `azimuth bin`). */
    name?: string;
    /** Governed geometric meaning (3.0.0 `AxisRole`). */
    role?: AxisRole;
    /** UoM of the coordinate values. */
    uom?: string;
    /** 3.0.0 `PropertyKind` object the axis coordinate is grounded in. */
    propertyKind?: { uuid: string; title?: string };
    /**
     * Coordinate per step: a lattice (regular) or explicit values (`inline`
     * encoding). Omit when the axis is purely ordinal (e.g. component index).
     */
    values?: LatticeAxisValues | number[];
}

export interface NdPropertySpec {
    uuid?: string;
    title: string;
    hdfUuid: string;
    version?: ResqmlVersion;
    supportingRepUuid: string;
    supportingRepType: string;
    /** Property kind (2.x StandardPropertyKind name; 3.0.0 falls back to `propertyKind`). */
    kind: string;
    /** 3.0.0 `PropertyKind` object reference (optional). */
    propertyKind?: { uuid: string; title?: string };
    uom: string;
    mnemonic?: string;
    /**
     * Full array shape, indexable-element dimension FIRST, fastest-varying
     * last: `[elementCount, axis1Count, …]`.
     */
    dimensions: number[];
    /** One per `dimensions[1..]`, in order. */
    axes: AxisSpec[];
    /** Row-major flattened values, `product(dimensions)` long. */
    values: number[];
    /** Chunk shape (same rank as `dimensions`); default = one element slab. */
    chunkDimensions?: number[];
    indexable?: IndexableElement;
    nullValue?: number;
    elementType?: ArrayElementType;
    originator?: string;
}

const product = (xs: number[]): number => xs.reduce((a, b) => a * b, 1);

/** Shape rules S20/S21/S22 + payload length, as construction-time errors. */
export function validateNdSpec(spec: NdPropertySpec): string[] {
    const errs: string[] = [];
    const dims = spec.dimensions;
    if (dims.length === 0 || dims.some(d => !Number.isInteger(d) || d <= 0)) {
        errs.push(`dimensions must be positive integers, got [${dims.join(", ")}]`);
        return errs;
    }
    if (spec.axes.length !== dims.length - 1) {
        errs.push(`S20: ${spec.axes.length} axes for rank ${dims.length} (expected ${dims.length - 1})`);
    }
    spec.axes.forEach((ax, i) => {
        const expect = dims[i + 1];
        if (expect === undefined) return;
        const n = Array.isArray(ax.values) ? ax.values.length : undefined;
        if (n !== undefined && n !== expect) {
            errs.push(`S21: axis ${i + 1} has ${n} values but Dimensions[${i + 1}] is ${expect}`);
        }
    });
    if (spec.values.length !== product(dims)) {
        errs.push(`values has ${spec.values.length} entries, expected product(dimensions) = ${product(dims)}`);
    }
    if (spec.chunkDimensions) {
        const c = spec.chunkDimensions;
        if (c.length !== dims.length || c.some((x, i) => !Number.isInteger(x) || x <= 0 || x > dims[i])) {
            errs.push(`chunkDimensions [${c.join(", ")}] must have rank ${dims.length} and fit inside [${dims.join(", ")}]`);
        }
    }
    return errs;
}

/** Default chunk = one indexable-element slab (`[1, …axis counts]`): the natural append unit. */
export function defaultChunk(dimensions: number[]): number[] {
    return dimensions.map((d, i) => (i === 0 ? 1 : d));
}

/** 3.0.0 `DataArrayPart` for axis coordinates (lattice or inline). */
export function axisValuesPart(values: LatticeAxisValues | number[], count: number): DataObject {
    if (Array.isArray(values)) {
        return {
            Encoding: "inline",
            ElementType: "double",
            Dimensions: [count],
            Count: count,
            InlineValues: values,
        } as unknown as DataObject;
    }
    return {
        Encoding: "lattice",
        ElementType: "double",
        Dimensions: [count],
        Count: count,
        StartValue: values.start,
        Offsets: [{ Value: values.step, Count: count - 1 }],
    } as unknown as DataObject;
}

/** 3.0.0 `AxisDefinition` entry for axis `order` (1-based) of extent `count`. */
export function axisDefinition(ax: AxisSpec, order: number, count: number, v: ResqmlVersion): DataObject {
    return {
        Order: order,
        Count: count,
        ...(ax.name ? { Name: ax.name } : {}),
        ...(ax.role ? { Role: ax.role } : {}),
        ...(ax.uom ? { Uom: ax.uom } : {}),
        ...(ax.propertyKind
            ? { PropertyKind: ref("PropertyKind", ax.propertyKind.uuid, ax.propertyKind.title ?? ax.name, v) }
            : {}),
        ...(ax.values ? { Values: axisValuesPart(ax.values, count) } : {}),
    } as unknown as DataObject;
}

/** 2.x `ExtraMetadata` rendering of the axes (`axis.<order>.<field>`). */
export function axesAsExtraMetadata(axes: AxisSpec[], dimensions: number[]): { Name: string; Value: string }[] {
    if (dimensions.length < 2) return [];
    const out: { Name: string; Value: string }[] = [{ Name: "axis.rank", Value: String(dimensions.length) }];
    axes.forEach((ax, i) => {
        const o = i + 1;
        out.push({ Name: `axis.${o}.count`, Value: String(dimensions[o]) });
        if (ax.name) out.push({ Name: `axis.${o}.name`, Value: ax.name });
        if (ax.role) out.push({ Name: `axis.${o}.role`, Value: ax.role });
        if (ax.uom) out.push({ Name: `axis.${o}.uom`, Value: ax.uom });
        if (ax.values) {
            out.push({
                Name: `axis.${o}.values`,
                Value: Array.isArray(ax.values)
                    ? ax.values.join(",")
                    : `lattice:${ax.values.start}:${ax.values.step}`,
            });
        }
    });
    return out;
}

function minMax(values: number[], nullValue?: number): { min?: number; max?: number } {
    let min = Infinity;
    let max = -Infinity;
    for (const x of values) {
        if (!Number.isFinite(x) || x === nullValue) continue;
        if (x < min) min = x;
        if (x > max) max = x;
    }
    return min <= max ? { min, max } : {};
}

/**
 * Build an N-D `ContinuousProperty` on any supported RESQML line.
 * Throws on a spec violating S20/S21/S22 or an inconsistent payload.
 */
export function buildNdContinuousProperty(spec: NdPropertySpec): BuiltObject {
    const problems = validateNdSpec(spec);
    if (problems.length) throw new Error(`Invalid N-D property spec: ${problems.join("; ")}`);

    const v = spec.version;
    const dims = spec.dimensions;
    const chunk = spec.chunkDimensions ?? defaultChunk(dims);

    if (v !== "3.0.0") {
        const built = buildContinuousProperty({
            uuid: spec.uuid,
            title: spec.title,
            hdfUuid: spec.hdfUuid,
            version: v,
            supportingRepUuid: spec.supportingRepUuid,
            supportingRepType: spec.supportingRepType,
            kind: spec.kind,
            uom: spec.uom,
            values: spec.values,
            dimensions: dims,
            count: product(dims.slice(1)),
            mnemonic: spec.mnemonic,
            extraMetadata: axesAsExtraMetadata(spec.axes, dims),
            indexable: spec.indexable,
            originator: spec.originator,
        });
        built.arrays.forEach(a => (a.PreferredSubarrayDimensions = chunk));
        return { object: built.object, arrays: built.arrays };
    }

    const uuid = spec.uuid ?? newUuid();
    const path = `/RESQML/${uuid}/values`;
    const total = product(dims);
    const { min, max } = minMax(spec.values, spec.nullValue);

    const object = {
        $type: rtype("ContinuousProperty", v),
        Uuid: uuid,
        SchemaVersion: schemaVersion(v),
        Citation: citation(spec.title, { originator: spec.originator }),
        Count: total,
        IndexableElement: spec.indexable ?? "nodes",
        SupportingRepresentation: ref(spec.supportingRepType, spec.supportingRepUuid, spec.title, v),
        ...(spec.propertyKind
            ? { PropertyKind: ref("PropertyKind", spec.propertyKind.uuid, spec.propertyKind.title ?? spec.kind, v) }
            : {}),
        ...(spec.mnemonic ? { Mnemonic: spec.mnemonic } : {}),
        ...(spec.nullValue !== undefined ? { LogMetadata: { NullValue: spec.nullValue } } : {}),
        ...(min !== undefined ? { Statistics: { MinimumValue: min, MaximumValue: max } } : {}),
        ArrayParts: [
            {
                Encoding: "external",
                ElementType: spec.elementType ?? "double",
                Dimensions: dims,
                Count: total,
                PathInResource: path,
                StorageFormat: "hdf5",
                ExternalDataset: ref("ExternalDataset", spec.hdfUuid, "External dataset", v),
                ChunkDimensions: chunk,
            },
        ],
        ...(spec.axes.length
            ? { AxisDefinition: spec.axes.map((ax, i) => axisDefinition(ax, i + 1, dims[i + 1], v)) }
            : {}),
        Uom: spec.uom,
    } as unknown as DataObject;

    const arrays: DataArrayInput[] = [
        {
            ContainerType: etype("obj_EpcExternalPartReference", v),
            ContainerUuid: spec.hdfUuid,
            PathInResource: path,
            Dimensions: dims,
            Data: spec.values,
            ArrayType: "Float64Array",
            PreferredSubarrayDimensions: chunk,
        },
    ];
    return { object, arrays };
}

/** True when the line emits JSON `$type` bodies (3.0.0) rather than XML. */
export function emitsJson(v?: ResqmlVersion): boolean {
    return versionInfo(v).ct === "3.0";
}
