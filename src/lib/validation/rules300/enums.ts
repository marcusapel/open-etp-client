/**
 * EN01 (enum governance) and S28 (distribution shape) - ports of
 * `resqml_common.enum_rules` and `distribution_rules`.
 */
import { LiteralContract, ModelIndex } from "./ModelIndex";
import { asList, Corpus, Finding300, isObj, isNum, Obj, typeOf, uuidOf, joinPath } from "./common";

// ── EN01 ─────────────────────────────────────────────────────────────────────

function pyRepr(v: unknown): string {
    if (typeof v === "string") return `'${v}'`;
    if (v === true) return "True";
    if (v === false) return "False";
    if (v === null || v === undefined) return "None";
    return JSON.stringify(v);
}

export function checkLiteral(value: unknown, c: LiteralContract): string | null {
    if (typeof value !== "string") return `${pyRepr(value)} is not a string literal of ${c.label}`;
    if (c.codes.has(value) || c.patterns.some(p => p.test(value))) return null;
    if (c.patterns.length) return `'${value}' is neither a seeded ${c.label} code nor an extension literal 'namespace:value'`;
    return `'${value}' is not a ${c.label} code`;
}

function walk(index: ModelIndex, cname: string, node: Obj, path: string, out: Array<[string, string]>): void {
    for (const a of index.attrs(cname)) {
        const v = node[a.name];
        if (v === null || v === undefined) continue;
        const values = Array.isArray(v) ? v : [v];
        const here = joinPath(path, a.name);
        const contract = index.contract(a.type);
        values.forEach((item, i) => {
            const p = Array.isArray(v) ? `${here}[${i}]` : here;
            if (contract) {
                const msg = checkLiteral(item, contract);
                if (msg) out.push([p, msg]);
            } else if (isObj(item) && index.has(a.type)) {
                const sub = index.concrete(a.type, item);
                if (sub) walk(index, sub, item, p, out);
            }
        });
    }
}

export function checkEnumObject(index: ModelIndex, obj: Obj, rid: string): Finding300[] {
    const cls = typeOf(obj);
    if (!cls || !index.has(cls)) return [];
    const hits: Array<[string, string]> = [];
    walk(index, cls, obj, "", hits);
    return hits.map(([xpath, value]) => ({ ruleId: rid, objectType: cls, uuid: uuidOf(obj), xpath, value }));
}

export function checkEnums(corpus: Corpus, rid: string): Finding300[] {
    return corpus.objects.filter(isObj).flatMap(o => checkEnumObject(corpus.index, o, rid));
}

// ── S28 ──────────────────────────────────────────────────────────────────────

const NON_PARAMETRIC: Record<string, Record<string, number>> = {
    empirical: { Values: 0, Weights: 0, CumulativeProbability: 0 },
    histogram: { Values: 1, Weights: 0, CumulativeProbability: 1 },
};
const REQUIRED: Record<string, string[]> = { empirical: ["Values"], histogram: ["Values", "Weights"] };
const ARRAY_SLOTS = ["Values", "Weights", "CumulativeProbability"];

function length(part: unknown): number | null {
    const dims = isObj(part) ? part.Dimensions : null;
    return Array.isArray(dims) && dims.length && isNum(dims[0]) ? Math.trunc(dims[0]) : null;
}

export function checkDistribution(dist: Obj, xpath: string): Array<[string, string]> {
    const out: Array<[string, string]> = [];
    const family = dist.Family as string;
    const present = ARRAY_SLOTS.filter(s => dist[s] !== null && dist[s] !== undefined);
    if (!(family in NON_PARAMETRIC)) {
        if (present.length) out.push([xpath, `Family '${family}' is parametric; [${present.sort().map(s => `'${s}'`).join(", ")}] are only for empirical / histogram`]);
        return out;
    }
    for (const slot of REQUIRED[family]) {
        if (!present.includes(slot)) out.push([`${xpath}.${slot}`, `Family '${family}' requires ${slot}`]);
    }
    const offsets = NON_PARAMETRIC[family];
    const nValues = length(dist.Values);
    if (nValues === null) return out;
    const n = nValues - offsets.Values;
    if (n < 1) {
        out.push([`${xpath}.Values`, `Family '${family}' needs at least ${1 + offsets.Values} Values, got ${nValues}`]);
        return out;
    }
    for (const slot of ["Weights", "CumulativeProbability"]) {
        const got = length(dist[slot]);
        const want = n + offsets[slot];
        if (got !== null && got !== want) out.push([`${xpath}.${slot}`, `Family '${family}': ${slot} has ${got} elements, Values implies ${want}`]);
    }
    return out;
}

export function* iterDistributions(node: unknown, xpath = ""): Generator<[Obj, string]> {
    if (isObj(node)) {
        if (typeof node.Family === "string") yield [node, xpath || "Distribution"];
        for (const [k, v] of Object.entries(node)) {
            if (k === "$type") continue;
            yield* iterDistributions(v, joinPath(xpath, k));
        }
    } else if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) yield* iterDistributions(node[i], `${xpath}[${i}]`);
    }
}

export function checkDistributions(corpus: Corpus, rid: string): Finding300[] {
    const out: Finding300[] = [];
    for (const o of corpus.objects.filter(isObj)) {
        for (const [dist, path] of iterDistributions(o, typeOf(o) ?? "")) {
            for (const [xpath, value] of checkDistribution(dist, path)) {
                out.push({ ruleId: rid, objectType: typeOf(o), uuid: uuidOf(o), xpath, value });
            }
        }
    }
    return out;
}
