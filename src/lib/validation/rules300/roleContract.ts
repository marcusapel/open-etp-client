/**
 * Array-role contract (port of `resqml_common.role_contract`): role ->
 * supporting representation -> logical shape / index domain, resolved from the
 * vendored array profile (`model/resqml3/arrayProfile.ts`) and applied to any
 * carrier property. Payload checks use what the metadata carries (constant /
 * inline / lattice parts); external / jagged parts are a declared, unevaluated
 * obligation, never a finding.
 */
import { ArrayRoleSpec, ELEMENT_COUNTS, PROFILES } from "../../model/resqml3/arrayProfile";
import * as countexpr from "./countexpr";
import { asList, isInt, isNum, isObj, Obj, typeOf } from "./common";
import { g } from "./common";

const UNCONSTRAINED = new Set(["N", "jagged"]);

export const ELEMENT_FAMILIES: Record<string, Set<string>> = {
    integer: new Set(["int8", "int16", "int32", "int64", "uint8", "uint16", "uint32", "uint64"]),
    floating: new Set(["float32", "double", "float16"]),
    boolean: new Set(["boolean"]),
    complex: new Set(["complex128", "complex64"]),
    string: new Set(["string"]),
};

export function elementFamily(code: unknown): string | null {
    for (const [fam, codes] of Object.entries(ELEMENT_FAMILIES)) if (codes.has(String(code))) return fam;
    return null;
}

/** A flag array is a 0/1 integer array: an integer row admits boolean parts. */
export function admittedFamilies(rowElementType: string): Set<string | null> {
    const fam = elementFamily(rowElementType);
    return fam === "integer" ? new Set([fam, "boolean"]) : new Set([fam]);
}

export type Resolver = (ref: unknown) => Obj | undefined;

export interface Contract {
    object: string;
    role: string;
    row: ArrayRoleSpec;
    shape: Array<number | null>;
    domainSize: number | null;
    sentinel: Set<number>;
    isIndex: boolean;
}

export interface Violation { attr: string; message: string }

let ROWS: Map<string, ArrayRoleSpec> | null = null;
/** (object class, role) -> first profile row (rows with `repeat` excluded). */
export function rowsByObjectRole(): Map<string, ArrayRoleSpec> {
    if (!ROWS) {
        ROWS = new Map();
        for (const prof of Object.values(PROFILES)) {
            for (const row of prof.roles) {
                const key = `${prof.object}\u0000${row.role}`;
                if (row.role && row.repeat === null && !ROWS.has(key)) ROWS.set(key, row);
            }
        }
    }
    return ROWS;
}

/** Count symbols live on the representation, else under its `Ijk` option. */
export function ownerLookup(owner: Obj): countexpr.Lookup {
    const top = countexpr.attributeLookup(owner);
    const ijk = countexpr.attributeLookup(isObj(owner.Ijk) ? owner.Ijk : {});
    return name => { const v = top(name); return v !== undefined && v !== null ? v : ijk(name); };
}

export function expectedShape(row: ArrayRoleSpec, owner: Obj): Array<number | null> {
    const lookup = ownerLookup(owner);
    return row.dims.map(d => {
        if (/^\d+$/.test(d)) return Number(d);
        if (!UNCONSTRAINED.has(d)) return countexpr.evaluate(d, lookup);
        return null;
    });
}

export function elementSize(element: unknown, holder: Obj): number | null {
    const expr = typeof element === "string" ? ELEMENT_COUNTS[element] : undefined;
    return expr ? countexpr.evaluate(expr, ownerLookup(holder)) : null;
}

export function domainSize(row: ArrayRoleSpec, owner: Obj, resolve: Resolver): number | null {
    const dom = row.domain;
    if (!dom) return null;
    let holder: Obj | undefined = owner;
    if (dom.of) {
        holder = resolve(owner[dom.of]);
        if (!holder) return null;
    }
    if ("list" in dom) {
        const items = owner[dom.list];
        return Array.isArray(items) ? items.length : null;
    }
    let element: unknown = dom.element;
    if (typeof element === "string" && element.startsWith("@")) element = owner[element.slice(1)];
    return elementSize(element, holder);
}

export function contractFor(owner: Obj, role: string, resolve: Resolver): Contract | null {
    const otype = typeOf(owner);
    const row = otype ? rowsByObjectRole().get(`${otype}\u0000${role}`) : undefined;
    if (!row || !otype) return null;
    return {
        object: otype, role, row,
        shape: expectedShape(row, owner),
        domainSize: domainSize(row, owner, resolve),
        sentinel: new Set(row.sentinel.filter(isInt)),
        isIndex: !!(row.domain || row.sentinel.length || row.index),
    };
}

/** Logical shape of the parts' concatenation along the element axis. */
export function assembledShape(parts: Obj[]): number[] | null {
    const shapes = parts.map(p => asList(p.Dimensions).filter(isInt)).filter(s => s.length);
    if (!shapes.length) return null;
    if (shapes.length === 1) return shapes[0];
    const tails = new Set(shapes.map(s => JSON.stringify(s.slice(1))));
    if (tails.size !== 1) return null;
    return [shapes.reduce((n, s) => n + s[0], 0), ...shapes[0].slice(1)];
}

/** `[min, max]` of a part's values when they follow from the metadata; null for a stored payload. */
export function valueExtremes(part: Obj): [number, number] | null {
    const enc = part.Encoding;
    if (enc === "constant" && isNum(part.ConstantValue)) return [part.ConstantValue, part.ConstantValue];
    if (enc === "inline") {
        const vals = asList(part.InlineValues).filter(isNum);
        return vals.length ? [Math.min(...vals), Math.max(...vals)] : null;
    }
    if (enc === "lattice" && isNum(part.StartValue)) {
        let lo = part.StartValue, hi = part.StartValue;
        for (const off of asList(part.Offsets)) {
            if (!isObj(off) || !isNum(off.Value) || !isInt(off.Count)) return null;
            const span = off.Value * (off.Count - 1);
            lo += Math.min(span, 0);
            hi += Math.max(span, 0);
        }
        return [lo, hi];
    }
    return null;
}

const sortedNums = (s: Iterable<number>): string => `[${[...s].sort((a, b) => a - b).join(", ")}]`;
const sortedStrs = (s: Iterable<string>): string => `[${[...s].sort().map(x => `'${x}'`).join(", ")}]`;

/** Violations of the role contract by `prop` (a carrier property of `owner`). */
export function check(prop: Obj, owner: Obj, resolve: Resolver, partsAttr = "ArrayParts", roleAttr = "ArrayRole"): Violation[] {
    const role = prop[roleAttr];
    const c = typeof role === "string" ? contractFor(owner, role, resolve) : null;
    if (!c) return [];
    const out: Violation[] = [];
    const parts = asList(prop[partsAttr]).filter(isObj);
    const families = admittedFamilies(c.row.elementType);
    const encodings = new Set<string>(c.row.encodings);
    parts.forEach((part, i) => {
        const where = `${partsAttr}[${i}]`;
        if (!families.has(elementFamily(part.ElementType))) {
            out.push({ attr: `${where}.ElementType`, message: `role ${role} on ${c.object} is ${c.row.elementType}, part is ${reprStr(part.ElementType)}` });
        }
        if (encodings.size && !encodings.has(part.Encoding)) {
            out.push({ attr: `${where}.Encoding`, message: `role ${role} on ${c.object} admits ${sortedStrs(encodings)}, part is ${reprStr(part.Encoding)}` });
        }
        if (c.isIndex) {
            const ext = valueExtremes(part);
            if (ext) {
                const bad = ext.filter(v => !c.sentinel.has(v) && (v < 0 || (c.domainSize !== null && v >= c.domainSize)));
                if (bad.length) {
                    const bound = c.domainSize !== null ? `[0, ${c.domainSize})` : "[0, +inf)";
                    const sent = c.sentinel.size ? ` or in ${sortedNums(c.sentinel)}` : "";
                    out.push({ attr: where, message: `role ${role} indexes ${bound}${sent}; part has value ${g(bad[0])}` });
                }
            }
        }
    });
    const shape = assembledShape(parts);
    if (shape && c.shape.length) {
        if (shape.length !== c.shape.length) {
            out.push({ attr: partsAttr, message: `role ${role} on ${c.object} has rank ${c.shape.length} ${sortedList(c.row.dims)}, parts assemble to [${shape.join(", ")}]` });
        } else {
            for (let axis = 0; axis < shape.length; axis++) {
                const want = c.shape[axis];
                if (want !== null && shape[axis] !== want) {
                    out.push({ attr: `${partsAttr}.Dimensions[${axis}]`, message: `role ${role} on ${c.object} extent ${axis} is ${c.row.dims[axis]} = ${want}, parts assemble to ${shape[axis]}` });
                    break;
                }
            }
        }
    }
    return out;
}

const reprStr = (v: unknown): string => (v === undefined || v === null ? "None" : typeof v === "string" ? `'${v}'` : String(v));
const sortedList = (xs: readonly string[]): string => `[${xs.map(x => `'${x}'`).join(", ")}]`;
