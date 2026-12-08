/**
 * Core-model invariants (port of `resqml_common.invariant_rules`): counts,
 * selectors, bounds, shapes - every check a predicate over values the schema
 * already types, table-driven from the registry row's `params`, nested nodes
 * located by TYPE through `walkTyped`.
 */
import { ModelIndex } from "./ModelIndex";
import { asList, byUuid, Corpus, Finding300, g, isInt, isNum, isObj, Obj, typeOf, uuidOf } from "./common";
import { asInt, asNum, getPath, given, nodesOf, partSize, pyStrList, refUuid, repr } from "./typedWalk";
import * as countexpr from "./countexpr";
import * as roleContract from "./roleContract";
import { verticalIsTime } from "./crsView";

export type ByUuid = Map<string, Obj>;
export type Check = (obj: Obj, cls: string, index: ModelIndex, p: any, rid: string, byUuid: ByUuid) => Finding300[];

const F = (rid: string, cls: string, obj: Obj, xpath: string, value: string): Finding300 =>
    ({ ruleId: rid, objectType: cls, uuid: uuidOf(obj), xpath: xpath || undefined, value });
const at = (path: string, attr: string): string => (path ? `${path}.${attr}` : attr);

/** ArrayElementType -> closed value range of an integral type. */
export const INT_RANGES: Record<string, [number, number]> = {
    int8: [-(2 ** 7), 2 ** 7 - 1], int16: [-(2 ** 15), 2 ** 15 - 1],
    int32: [-(2 ** 31), 2 ** 31 - 1], int64: [-(2 ** 63), 2 ** 63 - 1],
    uint8: [0, 2 ** 8 - 1], boolean: [0, 1],
};

// ---- array.declared-count-matches-list ----------------------------------------
const checkDeclaredCounts: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.pairs ?? []) {
        if (!index.isA(cls, row.class)) continue;
        const n = asInt(obj[row.count]), items = obj[row.list];
        if (n === null || !Array.isArray(items)) continue;
        if (n !== items.length) out.push(F(rid, cls, obj, row.count, `${row.count} ${n} != len(${row.list}) ${items.length}`));
    }
    return out;
};

// ---- grid.wellbore-alignment-counts ---------------------------------------------
const checkAlignmentCounts: Check = (obj, cls, index, p, rid, byU) => {
    const out: Finding300[] = [];
    const attr = p.attr;
    const entry = Object.entries<any>(p.grids ?? {}).find(([c]) => index.isA(cls, c));
    const align = obj[attr];
    if (!entry || !isObj(align)) return out;
    const spec = entry[1];
    const holderName: string | undefined = spec.container;
    const holder = holderName ? obj[holderName] : obj;
    if (!isObj(holder)) return [F(rid, cls, obj, attr, `${attr} requires ${holderName}`)];
    const axes = asList(align[p.axis_attr]).filter(isObj);
    const nAxes = spec.axes;
    if (axes.length !== nAxes) {
        out.push(F(rid, cls, obj, `${attr}.${p.axis_attr}`, `${cls} alignment needs exactly ${nAxes} Axis entries, got ${axes.length}`));
    }
    const sources = new Map<string, number | null>();
    const frame = byU.get(refUuid(align[p.frame_attr]) ?? "");
    sources.set("frame", frame ? asInt(frame[p.frame_count_attr]) : null);
    axes.forEach((a, i) => sources.set(`axis${asInt(a.Order) || i + 1}`, asInt(a.Count)));
    const offset = Number(spec.offset ?? 0);
    const prefix = holderName ? `${holderName}.` : "";
    for (const [countAttr, source] of Object.entries<string>(spec.counts)) {
        const expected = sources.get(source) ?? null, actual = asInt(holder[countAttr]);
        if (expected === null || actual === null) continue;
        if (actual !== expected - offset) {
            out.push(F(rid, cls, obj, `${prefix}${countAttr}`, `${countAttr} ${actual} != ${source} count ${expected}${offset ? ` - ${offset}` : ""}`));
        }
    }
    return out;
};

// ---- generic.attribute-copresence / attribute_implication -----------------------
const checkCopresence: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.pairs ?? []) {
        const implies = (row.mode ?? "iff") === "implies";
        for (const [path, node] of nodesOf(obj, cls, index, row.class)) {
            const attrs: string[] = row.attributes;
            const have = attrs.filter(a => node[a] !== null && node[a] !== undefined);
            const miss = attrs.filter(a => !have.includes(a));
            if (implies) {
                const first = attrs[0];
                if (!have.includes(first) || !miss.length) continue;
                out.push(F(rid, cls, obj, at(path, first), `${first} given without ${pyStrList(miss)} (requires)`));
            } else if (have.length && miss.length) {
                out.push(F(rid, cls, obj, at(path, have[0]), `${pyStrList(have)} given without ${pyStrList(miss)} (present iff each other)`));
            }
        }
    }
    return out;
};

// ---- property.index-selector-in-range -----------------------------------------
export function timeStepCount(ts: Obj): number | null {
    const times = ts.Time;
    if (Array.isArray(times) && times.length) return times.length;
    return asInt(ts.StepCount);
}
const COUNT_FUNCTIONS: Record<string, (o: Obj) => number | null> = { time_steps: timeStepCount };

function resolveBound(spec: string, node: Obj, root: Obj, byU: ByUuid): number | null {
    let base = node;
    if (spec.startsWith("root:")) { spec = spec.slice(5); base = root; }
    const colon = spec.indexOf(":");
    const kind = spec.slice(0, colon), rest = spec.slice(colon + 1);
    if (kind === "len") { const v = base[rest]; return Array.isArray(v) ? v.length : null; }
    if (kind === "ref") {
        const dot = rest.indexOf(".");
        const dorAttr = rest.slice(0, dot), count = rest.slice(dot + 1);
        const target = byU.get(refUuid(base[dorAttr]) ?? "");
        if (!target) return null;
        if (count.startsWith("fn:")) return COUNT_FUNCTIONS[count.slice(3)](target);
        return asInt(target[count]);
    }
    throw new Error(`unknown bound spec '${spec}'`);
}

const checkIndexSelectors: Check = (obj, cls, index, p, rid, byU) => {
    const out: Finding300[] = [];
    for (const sel of p.selectors ?? []) {
        for (const [path, node] of nodesOf(obj, cls, index, sel.class)) {
            const i = asInt(node[sel.index]);
            if (i === null) continue;
            const bound = resolveBound(sel.bound, node, obj, byU);
            if (bound !== null && !(i >= 0 && i < bound)) {
                out.push(F(rid, cls, obj, at(path, sel.index), `${sel.index} ${i} out of range [0, ${bound}) (${sel.bound})`));
            }
        }
    }
    return out;
};

// ---- distribution.bounds-and-cdf-ordered -----------------------------------------
const checkDistributions: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const [path, d] of nodesOf(obj, cls, index, p.class)) {
        const lo = asNum(d[p.lower]), hi = asNum(d[p.upper]);
        if (lo !== null && hi !== null && lo > hi) out.push(F(rid, cls, obj, path, `${p.lower} ${g(lo)} > ${p.upper} ${g(hi)}`));
        const pts: Array<[number, number | null, number]> = [];
        asList(d[p.percentiles]).forEach((pt, i) => {
            if (!isObj(pt)) return;
            const prob = asNum(pt.Probability), val = asNum(pt.Value);
            if (prob === null) return;
            if (!(prob > 0 && prob < 1)) out.push(F(rid, cls, obj, `${path}.${p.percentiles}[${i}]`, `Probability ${g(prob)} is not in (0,1)`));
            pts.push([prob, val, i]);
        });
        const probs = pts.map(x => x[0]);
        if (new Set(probs).size !== probs.length) {
            out.push(F(rid, cls, obj, `${path}.${p.percentiles}`, `duplicate Probability in [${probs.map(g).join(", ")}]`));
        }
        const ordered = pts.filter(x => x[1] !== null).sort((a, b) => a[0] - b[0] || (a[1]! - b[1]!) || a[2] - b[2]);
        for (let k = 1; k < ordered.length; k++) {
            const [p0, v0] = ordered[k - 1], [p1, v1, i1] = ordered[k];
            if (p0 < p1 && v1! < v0!) {
                out.push(F(rid, cls, obj, `${path}.${p.percentiles}[${i1}]`, `Value ${g(v1!)} at P${g(p1)} < Value ${g(v0!)} at P${g(p0)} (cdf must not decrease)`));
                break;
            }
        }
    }
    return out;
};

// ---- array.table-columns-same-row-count ------------------------------------------
const checkTableRows: Check = (obj, cls, index, p, rid) => {
    if (!index.isA(cls, p.class)) return [];
    const out: Finding300[] = [];
    const rows: Array<[string, number]> = [];
    for (const attr of p.column_attrs) {
        asList(obj[attr]).forEach((col, i) => {
            if (!isObj(col)) return;
            const sizes = asList(col[p.parts_attr]).filter(isObj).map(partSize);
            if (!sizes.length || sizes.some(s => s === null)) return;
            const total = (sizes as number[]).reduce((a, b) => a + b, 0), perRow = asInt(col[p.per_row_attr]) || 1;
            const where = `${attr}[${i}]`;
            if (total % perRow) {
                out.push(F(rid, cls, obj, where, `${total} values are not a multiple of ${p.per_row_attr} ${perRow}`));
                return;
            }
            rows.push([where, total / perRow]);
        });
    }
    if (new Set(rows.map(r => r[1])).size > 1) {
        out.push(F(rid, cls, obj, "", `columns tabulate different row counts: {${rows.map(([k, v]) => `'${k}': ${v}`).join(", ")}}`));
    }
    return out;
};

// ---- property.values-fit-element-type -------------------------------------------
export function valueFits(value: unknown, elementType: string): boolean {
    const rng = INT_RANGES[elementType];
    if (!rng) return isNum(value);
    if (typeof value === "boolean") return elementType === "boolean";
    if (!isNum(value) || !Number.isInteger(value)) return false;
    return value >= rng[0] && value <= rng[1];
}

const checkValueRanges: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const [path, part] of nodesOf(obj, cls, index, p.class)) {
        const et = part[p.element_type_attr];
        if (typeof et !== "string" || (p.skip_types ?? []).includes(et)) continue;
        for (const attr of p.value_attrs) {
            const bad = asList(part[attr]).filter(v => !valueFits(v, et));
            if (bad.length) out.push(F(rid, cls, obj, at(path, attr), `${bad.length} value(s) do not fit ElementType ${et}: ${pyStrList(bad.slice(0, 3))}`));
        }
    }
    return out;
};

// ---- property.count-is-trailing-dimension ---------------------------------------
const checkCountComponents: Check = (obj, cls, index, p, rid) => {
    if (!index.isA(cls, p.class)) return [];
    const out: Finding300[] = [];
    const count = asInt(obj[p.count_attr]);
    if (count === null) return out;
    const labels = obj[p.labels_attr];
    if (Array.isArray(labels) && labels.length && labels.length !== count) {
        out.push(F(rid, cls, obj, p.labels_attr, `${labels.length} ${p.labels_attr} entries for ${p.count_attr} ${count}`));
    }
    if (count <= 1) return out;
    asList(obj[p.parts_attr]).forEach((part, i) => {
        const dims = isObj(part) ? asList(part.Dimensions).filter(isInt) : [];
        if (!dims.length) return;
        if (dims.length < 2 || dims[dims.length - 1] !== count) {
            out.push(F(rid, cls, obj, `${p.parts_attr}[${i}].Dimensions`, `${p.count_attr} ${count} values per element needs a trailing dimension of ${count}, got [${dims.join(", ")}]`));
        }
    });
    return out;
};

// ---- surface.envelope-bounds-ordered -------------------------------------------
const checkOrderedBounds: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.pairs ?? []) {
        for (const [path, node] of nodesOf(obj, cls, index, row.class)) {
            const lo = asNum(node[row.lower]), hi = asNum(node[row.upper]);
            if (lo !== null && hi !== null && lo > hi) out.push(F(rid, cls, obj, path, `${row.lower} ${g(lo)} > ${row.upper} ${g(hi)}`));
        }
    }
    return out;
};

// ---- distribution.value-in-interval --------------------------------------------
const checkValueIntervals: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.values ?? []) {
        const lo = asNum(row.min), hi = asNum(row.max);
        const xlo = !!row.exclusive_min, xhi = !!row.exclusive_max;
        const span = `${xlo ? "(" : "["}${lo === null ? "-inf" : g(lo)}, ${hi === null ? "inf" : g(hi)}${xhi ? ")" : "]"}`;
        for (const [path, node] of nodesOf(obj, cls, index, row.class)) {
            const v = asNum(node[row.attr]);
            if (v === null) continue;
            const okLo = lo === null || (xlo ? v > lo : v >= lo);
            const okHi = hi === null || (xhi ? v < hi : v <= hi);
            if (!(okLo && okHi)) out.push(F(rid, cls, obj, at(path, row.attr), `${row.attr} ${g(v)} is not in ${span}`));
        }
    }
    return out;
};

// ---- surface.supporting-geometry-contract ----------------------------------------
const checkSupportingGeometry: Check = (obj, cls, index, p, rid, byU) => {
    if (!index.isA(cls, p.class)) return [];
    const uuid = uuidOf(obj), attr = p.attr;
    const targetUuid = refUuid(obj[attr]);
    if (targetUuid === null) return [];
    if (targetUuid === uuid) return [F(rid, cls, obj, attr, "a geometry cannot be its own supporting geometry")];
    const target = byU.get(targetUuid);
    if (!target) return [];
    const out: Finding300[] = [];
    const mine = refUuid(obj[p.support_attr]), theirs = refUuid(target[p.support_attr]);
    if (mine && theirs && mine !== theirs) out.push(F(rid, cls, obj, attr, `supporting geometry ${targetUuid} belongs to representation ${theirs}, not ${mine}`));
    if (target[p.primary_attr] === true) out.push(F(rid, cls, obj, attr, `supporting geometry ${targetUuid} is a primary geometry`));
    const role = target[p.role_attr];
    if (role !== null && role !== undefined && role !== p.role) {
        out.push(F(rid, cls, obj, attr, `supporting geometry ${targetUuid} has ${p.role_attr} ${repr(role)}, expected ${repr(p.role)}`));
    }
    const dimAttr = p.dimension_attr;
    if (dimAttr) {
        for (const [node, who, want] of [[target, `supporting geometry ${targetUuid}`, p.support_dimension], [obj, "a geometry with a SupportingGeometry", p.dimension]] as Array<[Obj, string, number | undefined]>) {
            const have = asInt(node[dimAttr]);
            if (want !== undefined && want !== null && have !== null && have !== want) out.push(F(rid, cls, obj, attr, `${who} has ${dimAttr} ${have}, expected ${want}`));
        }
    }
    const seen = new Set([uuid]);
    let cur: Obj | undefined = target;
    while (cur) {
        const cu = uuidOf(cur);
        if (seen.has(cu)) { out.push(F(rid, cls, obj, attr, `supporting geometry chain returns to ${cu} (cycle)`)); break; }
        seen.add(cu);
        cur = byU.get(refUuid(cur[attr]) ?? "");
    }
    return out;
};

// ---- distribution.support-consistent -------------------------------------------
const checkDistributionSupport: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    const families: Record<string, Record<string, any>> = p.families ?? {};
    for (const [path, d] of nodesOf(obj, cls, index, p.class)) {
        const lo = asNum(d[p.lower]), hi = asNum(d[p.upper]);
        if (lo !== null && hi !== null && lo > hi) continue;
        const inside = (v: number | null) => v === null || ((lo === null || lo <= v) && (hi === null || v <= hi));
        const pyB = (b: number | null) => (b === null ? "None" : String(b));
        const mode = asNum(d[p.mode]);
        if (!inside(mode)) out.push(F(rid, cls, obj, `${path}.${p.mode}`, `${p.mode} ${g(mode!)} outside [${pyB(lo)}, ${pyB(hi)}]`));
        asList(d[p.percentiles]).forEach((pt, i) => {
            const v = isObj(pt) ? asNum(pt.Value) : null;
            if (!inside(v)) out.push(F(rid, cls, obj, `${path}.${p.percentiles}[${i}]`, `Value ${g(v!)} outside [${pyB(lo)}, ${pyB(hi)}]`));
        });
        const fam = d[p.family];
        const shape = families[String(fam ?? "")];
        const values = d[p.values];
        const n = isObj(values) ? partSize(values) : null;
        if (!shape || n === null) continue;
        const inline = values.InlineValues;
        if (Array.isArray(inline) && shape.ascending) {
            const nums = inline.map(asNum);
            if (nums.every(v => v !== null) && nums.some((v, k) => k > 0 && v! < nums[k - 1]!)) {
                out.push(F(rid, cls, obj, `${path}.${p.values}`, `${fam} ${p.values} must be ascending`));
            }
        }
        for (const [attr, offset] of Object.entries<any>(shape)) {
            if (attr === "ascending") continue;
            const part = d[attr];
            const m = isObj(part) ? partSize(part) : null;
            if (m !== null && m !== n + offset) {
                const off = offset >= 0 ? `+${offset}` : String(offset);
                out.push(F(rid, cls, obj, `${path}.${attr}`, `${fam} ${attr} has ${m} elements, expected ${p.values} (${n}) ${off}`));
            }
        }
    }
    return out;
};

// ---- distribution.correlation-names-parameters -----------------------------------
const checkCorrelationNames: Check = (obj, cls, index, p, rid) => {
    if (!index.isA(cls, p.owner)) return [];
    const out: Finding300[] = [];
    const titles = new Set(asList(obj[p.parameters]).filter(isObj).map(x => x[p.title_attr]));
    for (const [path, c] of nodesOf(obj, cls, index, p.class)) {
        const names = (p.attrs as string[]).map(a => c[a] ?? null);
        p.attrs.forEach((a: string, k: number) => {
            const name = names[k];
            if (name !== null && !titles.has(name)) out.push(F(rid, cls, obj, `${path}.${a}`, `${a} ${repr(name)} names no ${p.parameters}.${p.title_attr} of this activity`));
        });
        if ((names.length === new Set(names).size && names.length === p.attrs.length) || names.some(n => n === null)) continue;
        out.push(F(rid, cls, obj, path, `${p.attrs.join(" = ")} (${repr(names[0])}): a parameter does not correlate with itself`));
    }
    return out;
};

// ---- display.channel-constant-xor-values ----------------------------------------
const checkExclusive: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.rows ?? []) {
        for (const [path, node] of nodesOf(obj, cls, index, row.class)) {
            const have = (row.attributes as string[]).filter(a => given(node[a]));
            if (have.length === 1) continue;
            const what = have.length ? `${pyStrList(have)} given together` : `none of ${pyStrList(row.attributes)} given`;
            out.push(F(rid, cls, obj, path || row.class, `${row.class}: ${what} (exactly one of ${pyStrList(row.attributes)})`));
        }
    }
    return out;
};

// ---- display.colormap-shape-follows-kind ----------------------------------------
const checkColormapShape: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    const kinds: Record<string, any> = p.kinds ?? {};
    for (const [path, cm] of nodesOf(obj, cls, index, p.class)) {
        const kind = cm[p.kind_attr];
        const shape = kinds[String(kind)];
        if (!shape) continue;
        const entries = asList(cm[p.entries_attr]).filter(isObj);
        const where = at(path, p.entries_attr);
        const minEntries = Number(shape.min_entries ?? 1);
        if (entries.length < minEntries) out.push(F(rid, cls, obj, where, `${kind} map has ${entries.length} ${p.entries_attr}, needs >= ${shape.min_entries}`));
        const idx = entries.map(e => asNum(e[p.index_attr]));
        if (shape.integer_index) {
            const bad = idx.filter(v => v !== null && !Number.isInteger(v)) as number[];
            if (bad.length) out.push(F(rid, cls, obj, where, `${kind} map ${p.index_attr} must be integral, got [${bad.slice(0, 3).map(g).join(", ")}]`));
        }
        const known = idx.filter(v => v !== null) as number[];
        if (known.some((b, k) => k > 0 && b <= known[k - 1])) {
            out.push(F(rid, cls, obj, where, `${p.entries_attr} are not strictly increasing by ${p.index_attr}: [${known.slice(0, 6).map(g).join(", ")}]`));
        }
        for (const a of shape.forbids ?? []) {
            if (given(cm[a])) out.push(F(rid, cls, obj, at(path, a), `${a} is not allowed on a ${kind} map`));
        }
    }
    return out;
};

// ---- generic.attribute-applicability -------------------------------------------
const checkApplicability: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const table of p.rows ?? []) {
        const allowed: Record<string, string[]> = table.allowed ?? {};
        for (const [path, row] of nodesOf(obj, cls, index, table.class)) {
            const code = row[table.selector];
            for (const [attr, codes] of Object.entries(allowed)) {
                if (given(row[attr]) && !codes.includes(code)) {
                    out.push(F(rid, cls, obj, at(path, attr), `${table.class}.${attr} does not apply to ${table.selector} ${repr(code)} (only ${pyStrList(codes)})`));
                }
            }
        }
    }
    return out;
};

// ---- identity.element-key-unique ----------------------------------------------
const checkRowKeys: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.rows ?? []) {
        for (const [path, owner] of nodesOf(obj, cls, index, row.class)) {
            const seen = new Map<string, number>();
            asList(owner[row.attr]).forEach((r, i) => {
                const key = isObj(r) ? r[row.key] : undefined;
                if (key === undefined || key === null) return;
                const k = typeof key === "object" ? JSON.stringify(key) : `${typeof key}:${key}`;
                if (seen.has(k)) {
                    out.push(F(rid, cls, obj, at(path, `${row.attr}[${i}]`), `${row.key} ${repr(key)} already used by ${row.attr}[${seen.get(k)}]`));
                } else seen.set(k, i);
            });
        }
    }
    return out;
};

// ---- generic.related-attributes-agree ------------------------------------------
const alternatives = (path: string): string[] => path.split("||").map(s => s.trim()).filter(Boolean);

function resolvePath(node: unknown, path: string, byU: ByUuid): unknown {
    for (const alt of alternatives(path)) {
        let cur: unknown = node;
        const hops = alt.split("->");
        for (let h = 0; h < hops.length; h++) {
            if (h) cur = byU.get(refUuid(cur) ?? "");
            cur = getPath(cur, hops[h]);
            if (cur === undefined) break;
        }
        if (cur !== undefined) return cur;
    }
    return undefined;
}

function crsAxisKind(crsRef: unknown, byU: ByUuid): string | undefined {
    const crs = byU.get(refUuid(crsRef) ?? "");
    if (!crs) return undefined;
    const isTime = verticalIsTime(crs);
    return isTime === null ? undefined : isTime ? "time" : "depth";
}

function comparable(v: unknown, mode: string, byU: ByUuid): unknown {
    if (v === undefined) return undefined;
    if (mode === "crs_axis") return crsAxisKind(v, byU);
    if (isObj(v)) return refUuid(v) ?? JSON.stringify(v, Object.keys(v).sort());
    return v;
}

const checkRelatedAgreement: Check = (obj, cls, index, p, rid, byU) => {
    const out: Finding300[] = [];
    for (const row of p.rows ?? []) {
        if (!index.isAOrMixes(cls, row.class)) continue;
        let other: Obj = obj, where = "";
        if (row.via) {
            const o = byU.get(refUuid(obj[row.via]) ?? "");
            if (!o || o === obj) continue;
            other = o;
            where = `${row.via} -> ${uuidOf(other)}: `;
        }
        for (const eq of row.equal ?? []) {
            const mode = eq.as ?? "value";
            const mine = comparable(resolvePath(obj, eq.path, byU), mode, byU);
            const theirs = comparable(resolvePath(other, eq.other ?? eq.path, byU), mode, byU);
            if (mine === undefined || theirs === undefined || mine === theirs) continue;
            const label = eq.label ?? eq.path;
            out.push(F(rid, cls, obj, eq.path.split("||")[0].split("->")[0].trim(), `${where}${label} ${repr(mine)} != ${repr(theirs)}`));
        }
    }
    return out;
};

// ---- grid.ijk-counts-consistent -------------------------------------------------
const checkCountEquations: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.rows ?? []) {
        if (!index.isA(cls, row.class)) continue;
        if (row.unless && getPath(obj, row.unless) === true) continue;
        const declared = asInt(getPath(obj, row.attr));
        const expected = countexpr.evaluate(row.equals, countexpr.attributeLookup(obj));
        if (declared !== null && expected !== null && declared !== expected) {
            out.push(F(rid, cls, obj, row.attr, `${row.attr} ${declared} != ${row.equals} = ${expected}`));
        }
    }
    return out;
};

// ---- array.role-contract --------------------------------------------------------
const checkRoleContract: Check = (obj, cls, index, p, rid, byU) => {
    if (!index.isA(cls, p.class)) return [];
    const owner = byU.get(refUuid(obj[p.support_attr]) ?? "");
    if (!owner) return [];
    const resolve = (ref: unknown) => byU.get(refUuid(ref) ?? "");
    return roleContract.check(obj, owner, resolve, p.parts_attr, p.role_attr).map(v => F(rid, cls, obj, v.attr, v.message));
};

// ---- array.polyline-set-node-count-index (required_role) ---------------------------
const checkRequiredRole: Check = (obj, cls, index, p, rid, byU) => {
    const out: Finding300[] = [];
    const uuid = uuidOf(obj);
    for (const row of p.rows ?? []) {
        if (!index.isA(cls, row.class)) continue;
        const unless = row.unless ?? null;
        if (unless && obj[unless.attr] === unless.value) continue;
        let found = false;
        for (const o of byU.values()) {
            if (o[p.role_attr] === row.role && refUuid(o[p.support_attr]) === uuid) { found = true; break; }
        }
        if (found) continue;
        const waiver = unless ? ` unless ${unless.attr} == ${repr(unless.value)}` : "";
        out.push(F(rid, cls, obj, row.role, `no carrier property of ${p.role_attr} ${repr(row.role)} supports this ${row.class} (required${waiver})`));
    }
    return out;
};

// ---- table.saturation-function-columns (selector_member_iff) -----------------------
const checkSelectorMember: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.rows ?? []) {
        for (const [path, owner] of nodesOf(obj, cls, index, row.class)) {
            const selected = owner[row.selector] === row.value;
            const typed: string[] = [];
            for (const m of row.members) {
                asList(owner[m]).forEach((r, i) => {
                    if (isObj(r) && r[row.member_attr] !== null && r[row.member_attr] !== undefined) typed.push(`${m}[${i}]`);
                });
            }
            const where = at(path, row.selector);
            if (selected && !typed.length) {
                out.push(F(rid, cls, obj, where, `${row.selector} ${repr(row.value)} without a ${row.members.join("/")} row carrying ${row.member_attr}`));
            } else if (typed.length && !selected && (row.mode ?? "iff") === "iff") {
                out.push(F(rid, cls, obj, where, `${typed[0]}.${row.member_attr} given but ${row.selector} is ${repr(owner[row.selector] ?? null)}, not ${repr(row.value)}`));
            }
        }
    }
    return out;
};

// ---- time.series-ordered / time.series-parentage ----------------------------------
function keyValue(v: unknown, kind: string): number | null {
    if (kind === "datetime") {
        if (typeof v !== "string") return null;
        const t = Date.parse(v.replace(/Z$/, "+00:00"));
        return Number.isNaN(t) ? null : t;
    }
    return asNum(v);
}
const keyShown = (raw: unknown): string => (typeof raw === "string" ? raw : String(raw));

function keyed(node: Obj, row: { list: string; key: string; kind?: string }): Array<[number | null, unknown]> {
    return asList(node[row.list]).map(e => {
        const raw = isObj(e) ? getPath(e, row.key) : undefined;
        return [isObj(e) ? keyValue(raw, row.kind ?? "number") : null, raw];
    });
}

const checkMonotonic: Check = (obj, cls, index, p, rid) => {
    const out: Finding300[] = [];
    for (const row of p.rows ?? []) {
        const strict = row.strict ?? true;
        for (const [path, node] of nodesOf(obj, cls, index, row.class)) {
            const keys = keyed(node, row);
            for (let i = 1; i < keys.length; i++) {
                const [a, ra] = keys[i - 1], [b, rb] = keys[i];
                if (a === null || b === null) continue;
                if (b < a || (strict && b === a)) {
                    out.push(F(rid, cls, obj, at(path, `${row.list}[${i}].${row.key}`), `${row.key} ${keyShown(rb)} does not ${strict ? "strictly " : ""}increase from ${keyShown(ra)}`));
                    break;
                }
            }
        }
    }
    return out;
};

const checkSeriesParentage: Check = (obj, cls, index, p, rid, byU) => {
    if (!index.isA(cls, p.class)) return [];
    const parentage = obj[p.parentage];
    if (!isObj(parentage)) return [];
    const uuid = uuidOf(obj), where = `${p.parentage}.${p.parent_ref}`;
    const parentUuid = refUuid(getPath(parentage, p.parent_ref));
    if (parentUuid === null) return [];
    if (parentUuid === uuid) return [F(rid, cls, obj, where, "a time series cannot be its own parent")];
    const out: Finding300[] = [];
    const seen = new Set([uuid]);
    let cur = byU.get(parentUuid);
    while (cur) {
        const cu = uuidOf(cur);
        if (seen.has(cu)) { out.push(F(rid, cls, obj, where, `parentage chain returns to ${cu} (cycle)`)); break; }
        seen.add(cu);
        cur = byU.get(refUuid(getPath(cur[p.parentage] ?? {}, p.parent_ref)) ?? "");
    }
    const parent = byU.get(parentUuid);
    if (!parent || out.length) return out;
    const row = { list: p.list, key: p.key, kind: p.kind ?? "datetime" };
    const idx = asInt(getPath(parentage, p.parent_index)), overlap = parentage[p.overlap];
    const mine = keyed(obj, row), theirs = keyed(parent, row);
    if (idx === null || !(idx >= 0 && idx < theirs.length) || !mine.length || mine[0][0] === null || theirs[idx][0] === null) return out;
    const [first, firstRaw] = mine[0], [atv, atRaw] = theirs[idx];
    if (overlap === false && !(first! > atv!)) {
        out.push(F(rid, cls, obj, `${p.list}[0].${p.key}`, `first time ${keyShown(firstRaw)} is not after the parent's time ${keyShown(atRaw)} at ${p.parent_index} ${idx} (${p.overlap} false)`));
    } else if (overlap === true && !(first! <= atv!)) {
        out.push(F(rid, cls, obj, `${p.list}[0].${p.key}`, `first time ${keyShown(firstRaw)} is after the parent's time ${keyShown(atRaw)} at ${p.parent_index} ${idx} (${p.overlap} true: the series must share that time)`));
    }
    return out;
};

// ---- distribution.correlation-matrix-psd ---------------------------------------
export function isPositiveSemidefinite(a: number[][], tol = 1e-9): boolean {
    const m = a.map(r => r.slice());
    const n = m.length;
    for (let k = 0; k < n; k++) {
        const pivot = m[k][k];
        if (pivot < -tol) return false;
        if (pivot <= tol) {
            for (let j = k + 1; j < n; j++) if (Math.abs(m[k][j]) > tol) return false;
            continue;
        }
        for (let i = k + 1; i < n; i++) {
            const f = m[i][k] / pivot;
            for (let j = k + 1; j < n; j++) m[i][j] -= f * m[k][j];
        }
    }
    return true;
}

export function* maximalCliques(adjacent: Map<string, Set<string>>): Generator<Set<string>> {
    const inter = (a: Set<string>, b: Set<string>) => new Set([...a].filter(x => b.has(x)));
    function* expand(r: Set<string>, p: Set<string>, x: Set<string>): Generator<Set<string>> {
        if (!p.size && !x.size) { yield new Set(r); return; }
        for (const v of [...p].sort()) {
            yield* expand(new Set([...r, v]), inter(p, adjacent.get(v)!), inter(x, adjacent.get(v)!));
            p = new Set([...p].filter(y => y !== v));
            x = new Set([...x, v]);
        }
    }
    yield* expand(new Set(), new Set(adjacent.keys()), new Set());
}

const checkCorrelationMatrix: Check = (obj, cls, index, p, rid) => {
    if (!index.isA(cls, p.owner)) return [];
    const out: Finding300[] = [];
    const [a1, a2] = p.attrs;
    const groups = new Map<string, Map<string, [number, string]>>();
    const groupLabels = new Map<string, unknown>();
    for (const [path, c] of nodesOf(obj, cls, index, p.class)) {
        const n1 = c[a1], n2 = c[a2], rho = asNum(c[p.coefficient]);
        if (typeof n1 !== "string" || typeof n2 !== "string" || n1 === n2 || rho === null || Math.abs(rho) > 1) continue;
        const gv = p.group_by ? c[p.group_by] : null;
        const gk = JSON.stringify(gv ?? null);
        if (!groups.has(gk)) { groups.set(gk, new Map()); groupLabels.set(gk, gv ?? null); }
        const pairs = groups.get(gk)!;
        const key = [n1, n2].sort().join("\u0000");
        const prev = pairs.get(key);
        if (prev) {
            out.push(F(rid, cls, obj, path, `pair ${pyStrList([n1, n2].sort())} is correlated twice (${g(prev[0])} at ${prev[1]}, ${g(rho)} here)`));
            continue;
        }
        pairs.set(key, [rho, path]);
    }
    for (const [gk, pairs] of groups) {
        const adjacent = new Map<string, Set<string>>();
        for (const key of pairs.keys()) {
            const [u, v] = key.split("\u0000");
            if (!adjacent.has(u)) adjacent.set(u, new Set());
            if (!adjacent.has(v)) adjacent.set(v, new Set());
            adjacent.get(u)!.add(v);
            adjacent.get(v)!.add(u);
        }
        for (const clique of maximalCliques(adjacent)) {
            const names = [...clique].sort();
            if (names.length < 3) continue;
            const matrix = names.map(u => names.map(v => (u === v ? 1 : pairs.get([u, v].sort().join("\u0000"))![0])));
            if (!isPositiveSemidefinite(matrix)) {
                const label = groupLabels.get(gk);
                const tag = label !== null && label !== undefined && label !== "" ? ` (${p.group_by} ${label})` : "";
                out.push(F(rid, cls, obj, p.class, `correlations among ${pyStrList(names)}${tag} are not positive semidefinite - no joint distribution realises them`));
            }
        }
    }
    return out;
};

/** handler name -> per-object check (same names as the Python CHECKS table). */
export const CHECKS: Record<string, Check> = {
    declared_count_matches_list: checkDeclaredCounts,
    wellbore_alignment_counts: checkAlignmentCounts,
    attribute_copresence: checkCopresence,
    attribute_implication: checkCopresence,
    index_selector_in_range: checkIndexSelectors,
    distribution_bounds_ordered: checkDistributions,
    table_row_count: checkTableRows,
    array_value_in_type_range: checkValueRanges,
    property_count_components: checkCountComponents,
    ordered_bounds: checkOrderedBounds,
    value_in_interval: checkValueIntervals,
    supporting_geometry_contract: checkSupportingGeometry,
    distribution_support: checkDistributionSupport,
    correlation_names_parameters: checkCorrelationNames,
    attribute_exclusive: checkExclusive,
    colormap_shape: checkColormapShape,
    attribute_applicability: checkApplicability,
    unique_element_key: checkRowKeys,
    related_attributes_agree: checkRelatedAgreement,
    count_equation: checkCountEquations,
    role_contract: checkRoleContract,
    required_role: checkRequiredRole,
    selector_member_iff: checkSelectorMember,
    monotonic_sequence: checkMonotonic,
    series_parentage: checkSeriesParentage,
    correlation_matrix: checkCorrelationMatrix,
};

/** Findings of every rule bound to `handler` over the corpus (one object at a time). */
export function checkInvariants(corpus: Corpus, handler: string, rules: Array<{ id: string; params?: any }>): Finding300[] {
    const check = CHECKS[handler];
    if (!check) return [];
    const objs = corpus.objects.filter(o => isObj(o) && typeOf(o));
    const byU = byUuid(objs);
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o)!;
        if (!corpus.index.has(cls)) continue;
        for (const r of rules) out.push(...check(o, cls, corpus.index, r.params ?? {}, r.id, byU));
    }
    return out;
}
