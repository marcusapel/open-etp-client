/**
 * Read-only CRS view over 3.0.0 JSON dicts (port of `resqml_common.crs_view`):
 * resolves compound / local-2d / projected / vertical members and derives the
 * vertical axis kind, EPSG codes and bound state.
 */
import { isObj, Obj } from "./common";
import { bareType } from "./ModelIndex";

export const COMPOUND = "LocalEngineeringCompoundCrs";
export const LOCAL_2D = "LocalEngineering2dCrs";
export const PROJECTED = "ProjectedCrs";
export const VERTICAL = "VerticalCrs";
export const BOUND_PROJECTED = "ProjectedBoundEpsgCrs";
export const DEFAULT_TARGET_GEOGRAPHIC_EPSG = 4326;

export type Resolver = (dor: Obj) => Obj | undefined;
export type QuantityClasses = (symbol: string) => Iterable<string>;

const AXIS_KIND_BY_QUANTITY_CLASS: Record<string, string> = { time: "time", length: "depth" };
const EPSG_SUFFIX = "EpsgCrs";
const DOR_KEYS = new Set(["Uuid", "Title", "QualifiedType", "ObjectVersion", "EnergisticsUri", "LocatorUrl", "$type"]);
const WKT_BOUND = /^\s*BOUNDCRS\s*\[/i;

export function crsType(obj: unknown): string | null {
    if (!isObj(obj)) return null;
    const t = obj.$type !== undefined && obj.$type !== null && obj.$type !== "DataObjectReference" ? obj.$type : obj.QualifiedType;
    return typeof t === "string" ? bareType(t) : null;
}

export function isReference(node: unknown): node is Obj {
    return isObj(node) && "Uuid" in node && Object.keys(node).every(k => DOR_KEYS.has(k)) && "QualifiedType" in node;
}

function deref(node: unknown, resolve: Resolver): Obj | undefined {
    if (!isObj(node)) return undefined;
    return isReference(node) ? resolve(node) : node;
}

function dor(obj: Obj | undefined, key: string, resolve: Resolver): Obj | undefined {
    return obj ? deref(obj[key], resolve) : undefined;
}

export function compound(crs: unknown): Obj | undefined {
    return crsType(crs) === COMPOUND ? (crs as Obj) : undefined;
}

export function local2d(crs: unknown, resolve: Resolver): Obj | undefined {
    const t = crsType(crs);
    if (t === LOCAL_2D) return crs as Obj;
    if (t === COMPOUND) return dor(crs as Obj, LOCAL_2D, resolve);
    return undefined;
}

export function vertical(crs: unknown, resolve: Resolver): Obj | undefined {
    const t = crsType(crs);
    if (t === VERTICAL) return crs as Obj;
    if (t === COMPOUND) return dor(crs as Obj, VERTICAL, resolve);
    return undefined;
}

export function projected(crs: unknown, resolve: Resolver): Obj | undefined {
    if (crsType(crs) === PROJECTED) return crs as Obj;
    return dor(local2d(crs, resolve), "OriginProjectedCrs", resolve);
}

function epsgCode(anchor: Obj | undefined, choice: string): number | null {
    const member = anchor?.[choice];
    if (!isObj(member)) return null;
    const t = crsType(member);
    const code = member.EpsgCode;
    if (!t || !t.endsWith(EPSG_SUFFIX) || code === null || code === undefined) return null;
    const n = Number(code);
    return Number.isInteger(n) ? n : null;
}

export function projectedEpsg(crs: unknown, resolve: Resolver): number | null {
    return epsgCode(projected(crs, resolve), "AbstractProjectedCrs");
}

export function verticalEpsg(crs: unknown, resolve: Resolver): number | null {
    return epsgCode(vertical(crs, resolve), "AbstractVerticalCrs");
}

export function projectedMember(crs: unknown, resolve: Resolver): Obj | undefined {
    const m = projected(crs, resolve)?.AbstractProjectedCrs;
    return isObj(m) ? m : undefined;
}

export function transformationEpsg(crs: unknown, resolve: Resolver): number | null {
    const m = projectedMember(crs, resolve);
    if (!m || crsType(m) !== BOUND_PROJECTED) return null;
    const n = Number(m.TransformationEpsgCode);
    return m.TransformationEpsgCode !== undefined && Number.isInteger(n) ? n : null;
}

export function isBound(crs: unknown, resolve: Resolver): boolean {
    const m = projectedMember(crs, resolve);
    if (!m) return false;
    if (crsType(m) === BOUND_PROJECTED) return true;
    return typeof m.WellKnownText === "string" && WKT_BOUND.test(m.WellKnownText);
}

function verticalAxis(crs: unknown): Obj | undefined {
    const a = compound(crs)?.VerticalAxis;
    return isObj(a) ? a : undefined;
}

export function verticalUom(crs: unknown, resolve: Resolver): string | null {
    let uom: unknown = verticalAxis(crs)?.Uom;
    if (typeof uom !== "string") uom = vertical(crs, resolve)?.Uom;
    return typeof uom === "string" && uom.trim() ? uom : null;
}

export function verticalIsTime(crs: unknown): boolean | null {
    const f = verticalAxis(crs)?.IsTime;
    return typeof f === "boolean" ? f : null;
}

/** `[kind, evidence]`: "time" | "depth" from VerticalAxis.IsTime, else from the unit's quantity class. */
export function verticalKind(crs: unknown, resolve: Resolver, quantityClasses: QuantityClasses): [string | null, string | null] {
    const isTime = verticalIsTime(crs);
    if (isTime !== null) return [isTime ? "time" : "depth", `VerticalAxis.IsTime=${isTime}`];
    const uom = verticalUom(crs, resolve);
    if (uom === null) return [null, null];
    for (const code of quantityClasses(uom)) {
        const kind = AXIS_KIND_BY_QUANTITY_CLASS[code];
        if (kind) return [kind, `vertical Uom '${uom}' (${code})`];
    }
    return [null, null];
}

export function verticalDirection(crs: unknown, resolve: Resolver): string | null {
    let d: unknown = verticalAxis(crs)?.Direction;
    if (typeof d !== "string") d = vertical(crs, resolve)?.Direction;
    return typeof d === "string" ? d : null;
}
