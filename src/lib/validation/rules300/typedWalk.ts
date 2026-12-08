/**
 * Typed walk over an object's model-typed nested nodes (port of
 * `resqml_common.invariant_rules.walk_typed` / `_nodes_of`): children are
 * located by the model's attribute TYPES (`ModelIndex.childClass`), a nested
 * `$type` narrows an abstract slot to the concrete subclass, never by key
 * heuristics - so a Distribution or a TimeIndex is found wherever the model
 * embeds it, including inside the polymorphic Activity parameter list.
 */
import { ModelIndex } from "./ModelIndex";
import { asList, bareType, isInt, isNum, isObj, Obj, uuidOf } from "./common";

export interface TypedNode {
    /** Dotted path ending with "." for nested nodes ("" for the root), as in Python. */
    path: string;
    cls: string;
    node: Obj;
}

function concreteOf(node: Obj, declared: string, index: ModelIndex): string {
    const own = bareType(node.$type) ?? "";
    return own && index.has(own) && index.isA(own, declared) ? own : declared;
}

export function* walkTyped(obj: Obj, cls: string, index: ModelIndex, path = ""): Generator<TypedNode> {
    yield { path, cls, node: obj };
    for (const a of index.attrs(cls)) {
        const child = a.type;
        if (!index.has(child)) continue;
        const v = obj[a.name];
        if (Array.isArray(v)) {
            for (let i = 0; i < v.length; i++) {
                const item = v[i];
                if (isObj(item)) yield* walkTyped(item, concreteOf(item, child, index), index, `${path}${a.name}[${i}].`);
            }
        } else if (isObj(v)) {
            yield* walkTyped(v, concreteOf(v, child, index), index, `${path}${a.name}.`);
        }
    }
}

/** Nested nodes (and the root) whose class is `wanted` or a subclass; paths without trailing ".". */
export function nodesOf(obj: Obj, cls: string, index: ModelIndex, wanted: string): Array<[string, Obj]> {
    const out: Array<[string, Obj]> = [];
    for (const { path, cls: c, node } of walkTyped(obj, cls, index)) {
        if (index.isA(c, wanted)) out.push([path.replace(/\.$/, ""), node]);
    }
    return out;
}

export function getPath(node: unknown, dotted: string): any {
    let cur: any = node;
    for (const key of dotted.split(".")) {
        if (!isObj(cur)) return undefined;
        cur = cur[key];
    }
    return cur === null ? undefined : cur;
}

export const asInt = (v: unknown): number | null => (isInt(v) ? v : null);
export const asNum = (v: unknown): number | null => (isNum(v) ? v : null);

/** Product of a part's integer Dimensions; null when none. */
export function partSize(part: Obj): number | null {
    const dims = asList(part.Dimensions).filter(isInt);
    return dims.length ? dims.reduce((a, b) => a * b, 1) : null;
}

/** Python `_given`: present and not an empty list / dict. */
export function given(v: unknown): boolean {
    if (v === null || v === undefined) return false;
    if (Array.isArray(v)) return v.length > 0;
    if (isObj(v)) return Object.keys(v).length > 0;
    return true;
}

export const refUuid = (v: unknown): string | null => uuidOf(v);

/** Python `repr` of a scalar / reference-ish value for message parity. */
export function repr(v: unknown): string {
    if (v === null || v === undefined) return "None";
    if (typeof v === "string") return `'${v}'`;
    if (typeof v === "boolean") return v ? "True" : "False";
    if (Array.isArray(v)) return `[${v.map(repr).join(", ")}]`;
    if (isObj(v)) return `{${Object.entries(v).map(([k, x]) => `'${k}': ${repr(x)}`).join(", ")}}`;
    return String(v);
}

/** Python `str(list)` for a list of strings. */
export const pyStrList = (xs: Iterable<unknown>): string => `[${[...xs].map(repr).join(", ")}]`;
