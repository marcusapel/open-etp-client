/**
 * Shared vocabulary of the RESQML 3.0.0 graph engines (`rules300/*`): object
 * dict helpers and the engine finding shape. Mirrors the small helper layer
 * every `resqml_common.*_rules` module repeats.
 */
import { bareType, ModelIndex, Obj } from "./ModelIndex";

export { bareType };
export type { Obj };

/** What one graph engine reports; the RuleEngine maps `ruleId` to the registry rule. */
export interface Finding300 {
    ruleId: string;
    objectType: string | null;
    uuid: string | null;
    /** Rule-specific detail substituted for `{value}` in the registry message. */
    value: string;
    xpath?: string;
    /** Substituted for `{field}` in the registry message, when the rule uses it. */
    field?: string;
}

/** Array sidecar (HDF5 / in-memory) the array-reading rules consult. */
export interface ArraySidecar {
    /** Whether the dataset path resolves (H02). */
    has(path: string): boolean;
    /** Minimum of a numeric dataset, null when the path does not resolve. */
    datasetMin(path: string): number | null;
}

/** In-memory sidecar (`{ "/path": [values] }`), the conformance-vector shape. */
export function memorySidecar(datasets: Record<string, number[]>): ArraySidecar {
    const norm = (p: string) => p.replace(/^\/+/, "");
    const table = new Map(Object.entries(datasets).map(([k, v]) => [norm(k), v]));
    return {
        has: path => table.has(norm(path)),
        datasetMin(path) {
            const v = table.get(norm(path));
            if (!v || !v.length) return null;
            return Math.min(...v.filter(isNum));
        },
    };
}

/** Corpus every engine runs over: the 3.0.0 object dicts, an optional array sidecar. */
export interface Corpus {
    objects: Obj[];
    index: ModelIndex;
    /** Array sidecar for array-reading rules (S17); silent when absent. */
    sidecar?: ArraySidecar;
    /** UUIDs resolvable outside the batch (lower-case); DOR targets there are not dangling. */
    knownUuids?: Set<string>;
}

/** The registry rules bound to one handler name (ids + params the engine reads). */
export interface BoundRule {
    id: string;
    handler?: string;
    params?: Record<string, any>;
}

/** One graph engine: runs once over the corpus for the rules bound to its handler. */
export type Engine300 = (corpus: Corpus, rules: BoundRule[]) => Finding300[];

export const ORGANIZATION_CLASS = "ModelInterpretation";
export const FEATURE_ROOT = "AbstractFeature";
export const READING_FEATURE_ATTR = "Feature";
export const CONTEXT_ATTR = "Context";
export const SUB_ORGANIZATION_ATTR = "SubInterpretation";

export function isObj(v: unknown): v is Obj {
    return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function asList<T = any>(v: T | T[] | null | undefined): T[] {
    if (v === null || v === undefined) return [];
    return Array.isArray(v) ? v : [v];
}

/** Uuid a DOR / object names (string-normalised), or null. */
export function uuidOf(node: unknown): string | null {
    if (!isObj(node)) return null;
    const u = node.Uuid;
    return u === undefined || u === null || u === "" ? null : String(u);
}

export function typeOf(o: unknown): string | null {
    return isObj(o) ? bareType(o.$type) : null;
}

export function isInt(v: unknown): v is number {
    return typeof v === "number" && Number.isInteger(v);
}

export function isNum(v: unknown): v is number {
    return typeof v === "number" && Number.isFinite(v);
}

export function byUuid(objects: Obj[]): Map<string, Obj> {
    const m = new Map<string, Obj>();
    for (const o of objects) {
        const u = uuidOf(o);
        if (u && !m.has(u)) m.set(u, o);
    }
    return m;
}

export function sortedStrings(xs: Iterable<string>): string[] {
    return [...xs].sort();
}

/** Python-`repr`-like list rendering: `['a', 'b']`. */
export function pyList(xs: Iterable<string>): string {
    return `[${[...xs].map(x => `'${x}'`).join(", ")}]`;
}

/** `%g`-like number rendering. */
export function g(n: number): string {
    if (Number.isInteger(n)) return String(n);
    return String(Number(n.toPrecision(6)));
}

export function finding(
    ruleId: string, o: Obj | null, value: string, xpath?: string, field?: string,
): Finding300 {
    return { ruleId, objectType: typeOf(o), uuid: uuidOf(o), value, xpath, field };
}

export function joinPath(base: string, attr: string): string {
    return base ? `${base}.${attr}` : attr;
}
