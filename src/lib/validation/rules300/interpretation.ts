/**
 * IC08 / IC09 / IC10 / IC11 - the single `ModelInterpretation` class kept honest
 * (port of `resqml_common.interpretation_rules`). Which attributes are rows
 * and which Kind rows exist is read from the model / registry params, never
 * hard-coded here.
 */
import { ModelIndex } from "./ModelIndex";
import {
    asList, byUuid, Corpus, Finding300, isObj, isNum, Obj, typeOf, uuidOf,
    ORGANIZATION_CLASS, SUB_ORGANIZATION_ATTR, pyList,
} from "./common";

const KIND_ATTR = "Kind";
const STRATIGRAPHIC_KIND = "stratigraphic";
const RANK_ATTR = "Rank", UNIT_ATTR = "Unit", BOUNDARY_ATTR = "Boundary";
const RANK_INDEX_ATTR = "RankIndex";
const ROLE_ATTR = "StratigraphicRole";
const TOP_ATTR = "TopBoundary", BASE_ATTR = "BaseBoundary";
const FEATURE_ATTR = "Feature";
const OLDER_ATTR = "OlderPossibleAge", YOUNGER_ATTR = "YoungerPossibleAge";
const BASE_CLASS = "AbstractResqmlObject";
const CONTACT_ATTR = "Contact", SUBJECT_ATTR = "Subject", DIRECT_OBJECT_ATTR = "DirectObject",
    PART_OF_ATTR = "PartOf", VERB_ATTR = "Verb";
const STOPS_VERB = "stops";

export interface KindTable {
    ruleId: string;
    always: string[];
    kinds: Record<string, string[]>;
}

export function kindTable(rules: Array<{ id: string; handler?: string; params?: any }>): KindTable | null {
    const r = rules.find(x => x.handler === "model_kind_attributes");
    if (!r) return null;
    const p = r.params ?? {};
    const kinds: Record<string, string[]> = {};
    for (const [k, v] of Object.entries<any>(p.kinds ?? {})) kinds[k] = v ?? [];
    return { ruleId: r.id, always: p.always ?? [], kinds };
}

function present(v: unknown): boolean {
    if (v === null || v === undefined || v === "") return false;
    if (Array.isArray(v)) return v.length > 0;
    if (isObj(v)) return Object.keys(v).length > 0;
    return true;
}

function rows(org: Obj, attr: string): Obj[] {
    return asList(org[attr]).filter(isObj);
}

/** Attributes ModelInterpretation declares beyond AbstractResqmlObject. */
export function ownAttrs(index: ModelIndex): string[] {
    const base = new Set(index.attrs(BASE_CLASS).map(a => a.name));
    return index.attrs(ORGANIZATION_CLASS).map(a => a.name).filter(a => !base.has(a));
}

type Interval = [number | null, number | null];

function ageBase(index: ModelIndex, node: unknown): number | null {
    if (!isObj(node) || !isNum(node.value)) return null;
    const conv = index.toBase(node.value, node.uom);
    return conv ? conv[0] : null;
}

function interval(index: ModelIndex, row: Obj): Interval {
    return [ageBase(index, row[OLDER_ATTR]), ageBase(index, row[YOUNGER_ATTR])];
}

function intersects(a: Interval, b: Interval): boolean {
    const [aOld, aYoung] = a, [bOld, bYoung] = b;
    if (aOld !== null && bYoung !== null && aOld < bYoung) return false;
    if (bOld !== null && aYoung !== null && bOld < aYoung) return false;
    return true;
}

class Orgs {
    readonly byUuid: Map<string, Obj>;
    constructor(objs: Obj[]) { this.byUuid = byUuid(objs); }

    isOrg(o: Obj | undefined | null): o is Obj {
        return !!o && typeOf(o) === ORGANIZATION_CLASS;
    }

    closure(org: Obj): Obj[] {
        const seen = new Map<string, Obj>();
        const stack = [org];
        while (stack.length) {
            const o = stack.pop()!;
            const u = uuidOf(o) ?? "";
            if (seen.has(u)) continue;
            seen.set(u, o);
            for (const r of asList(o[SUB_ORGANIZATION_ATTR])) {
                const sub = this.byUuid.get(uuidOf(r) ?? "");
                if (this.isOrg(sub)) stack.push(sub);
            }
        }
        return [...seen.values()];
    }

    /** feature uuid -> Boundary rows reading it over the closure. */
    boundaryRows(org: Obj): Map<string, Obj[]> {
        const out = new Map<string, Obj[]>();
        for (const o of this.closure(org)) {
            for (const row of rows(o, BOUNDARY_ATTR)) {
                const f = uuidOf(row[FEATURE_ATTR]);
                if (f) { if (!out.has(f)) out.set(f, []); out.get(f)!.push(row); }
            }
        }
        return out;
    }
}

function mk(ruleId: string, org: Obj, xpath: string, value: string, field?: string): Finding300 {
    return { ruleId, objectType: ORGANIZATION_CLASS, uuid: uuidOf(org), xpath, value, field };
}

export function checkKindAttributes(org: Obj, table: KindTable, index: ModelIndex): Finding300[] {
    const kind = org[KIND_ATTR];
    if (typeof kind !== "string" || !(kind in table.kinds)) return [];
    const allowed = [...table.always, ...table.kinds[kind]];
    const out: Finding300[] = [];
    for (const a of ownAttrs(index)) {
        if (!allowed.includes(a) && present(org[a])) {
            out.push(mk(table.ruleId, org, a,
                `${a} (allowed: ${pyList([...allowed].sort())})`, kind));
        }
    }
    return out;
}

export function checkRankRoles(org: Obj, ruleId: string): Finding300[] {
    const rankRoles = new Map<unknown, Set<string>>();
    for (const r of rows(org, RANK_ATTR)) {
        if (r[RANK_INDEX_ATTR] !== undefined && r[RANK_INDEX_ATTR] !== null) {
            rankRoles.set(r[RANK_INDEX_ATTR], new Set(asList<string>(r[ROLE_ATTR])));
        }
    }
    const out: Finding300[] = [];
    rows(org, UNIT_ATTR).forEach((u, i) => {
        const roles = new Set(asList<string>(u[ROLE_ATTR]));
        const allowed = rankRoles.get(u[RANK_INDEX_ATTR]);
        if (!roles.size || !allowed || !allowed.size) return;
        const extra = [...roles].filter(r => !allowed.has(r)).sort();
        if (extra.length) {
            out.push(mk(ruleId, org, `Unit[${i}].${ROLE_ATTR}`,
                `${pyList(extra)} (Rank RankIndex ${u[RANK_INDEX_ATTR]} allows ${pyList([...allowed].sort())})`));
        }
    });
    return out;
}

interface Stack {
    units: Array<[number, Obj]>;
    below: Map<string, number[]>;
    above: Map<string, number[]>;
    pairs: Array<[number, number, string]>;
}

function stacks(org: Obj): Map<unknown, Stack> {
    const byRank = new Map<unknown, Array<[number, Obj]>>();
    rows(org, UNIT_ATTR).forEach((u, i) => {
        const k = u[RANK_INDEX_ATTR];
        if (!byRank.has(k)) byRank.set(k, []);
        byRank.get(k)!.push([i, u]);
    });
    const out = new Map<unknown, Stack>();
    for (const [rank, units] of byRank) {
        const below = new Map<string, number[]>(), above = new Map<string, number[]>();
        for (const [i, u] of units) {
            const top = uuidOf(u[TOP_ATTR]), base = uuidOf(u[BASE_ATTR]);
            if (top) { if (!below.has(top)) below.set(top, []); below.get(top)!.push(i); }
            if (base) { if (!above.has(base)) above.set(base, []); above.get(base)!.push(i); }
        }
        const pairs: Array<[number, number, string]> = [];
        for (const [f, bs] of below) for (const b of bs) for (const a of above.get(f) ?? []) pairs.push([b, a, f]);
        out.set(rank, { units, below, above, pairs });
    }
    return out;
}

function hasCycle(pairs: Array<[number, number, string]>): boolean {
    const nxt = new Map<number, Set<number>>();
    const indeg = new Map<number, number>();
    for (const [b, a] of pairs) {
        if (!nxt.has(b)) nxt.set(b, new Set());
        if (!nxt.get(b)!.has(a)) {
            nxt.get(b)!.add(a);
            indeg.set(a, (indeg.get(a) ?? 0) + 1);
            if (!indeg.has(b)) indeg.set(b, 0);
        }
    }
    const ready = [...indeg].filter(([, d]) => d === 0).map(([n]) => n);
    let visited = 0;
    while (ready.length) {
        const n = ready.pop()!;
        visited++;
        for (const m of nxt.get(n) ?? []) {
            indeg.set(m, indeg.get(m)! - 1);
            if (indeg.get(m) === 0) ready.push(m);
        }
    }
    return visited !== indeg.size;
}

export function checkUnitStacking(org: Obj, orgs: Orgs, ruleId: string): Finding300[] {
    if (org[KIND_ATTR] !== STRATIGRAPHIC_KIND) return [];
    const out: Finding300[] = [];
    const read = orgs.boundaryRows(org);
    const units = rows(org, UNIT_ATTR);
    for (const [rank, st] of stacks(org)) {
        for (const [i, u] of st.units) {
            const top = uuidOf(u[TOP_ATTR]), base = uuidOf(u[BASE_ATTR]);
            if (top && base && top === base) {
                out.push(mk(ruleId, org, `Unit[${i}]`, `TopBoundary and BaseBoundary both name feature '${top}'`));
            }
            for (const [attr, f] of [[TOP_ATTR, top], [BASE_ATTR, base]] as const) {
                if (f && orgs.byUuid.has(f) && !read.has(f)) {
                    out.push(mk(ruleId, org, `Unit[${i}].${attr}`,
                        `feature '${f}' has no Boundary reading in this ModelInterpretation (or its SubInterpretation closure)`));
                }
            }
        }
        for (const [side, attr, table] of [[TOP_ATTR, "below", st.below], [BASE_ATTR, "above", st.above]] as const) {
            for (const [f, idx] of table) {
                if (idx.length > 1) {
                    out.push(mk(ruleId, org, `Unit[${idx[0]}].${side}`,
                        `feature '${f}' is the ${side} of ${idx.length} units [${idx.join(", ")}] at RankIndex ${rank} (one surface has one unit ${attr} it)`));
                }
            }
        }
        if (hasCycle(st.pairs)) {
            out.push(mk(ruleId, org, `Unit[RankIndex=${rank}]`, "TopBoundary / BaseBoundary chain is cyclic"));
        }
    }
    const byFeature = new Map<string, [number, Obj]>();
    units.forEach((u, i) => { const f = uuidOf(u[FEATURE_ATTR]); if (f) byFeature.set(f, [i, u]); });
    rows(org, CONTACT_ATTR).forEach((c, ci) => {
        const f = uuidOf(c[PART_OF_ATTR]);
        if (!f || c[VERB_ATTR] !== STOPS_VERB) return;
        for (const [elem, attr] of [[SUBJECT_ATTR, BASE_ATTR], [DIRECT_OBJECT_ATTR, TOP_ATTR]] as const) {
            const el = isObj(c[elem]) ? c[elem] : {};
            const hit = byFeature.get(uuidOf(el[FEATURE_ATTR]) ?? "");
            if (!hit) continue;
            const [i, u] = hit;
            const stated = uuidOf(u[attr]);
            if (stated && stated !== f) {
                out.push(mk(ruleId, org, `Unit[${i}].${attr}`,
                    `names '${stated}' but Contact[${ci}] (${elem} stops ..., PartOf) says the unit ${attr === BASE_ATTR ? "rests on" : "is topped by"} '${f}'`));
            }
        }
    });
    return out;
}

export function checkBoundaryAges(org: Obj, orgs: Orgs, ruleId: string, index: ModelIndex): Finding300[] {
    if (org[KIND_ATTR] !== STRATIGRAPHIC_KIND) return [];
    const out: Finding300[] = [];
    const read = orgs.boundaryRows(org);
    const units = rows(org, UNIT_ATTR);
    for (const st of stacks(org).values()) {
        for (const [b, a, f] of st.pairs) {
            const bv = interval(index, units[b]), av = interval(index, units[a]);
            for (const [name, lower, upper] of [[OLDER_ATTR, bv[0], av[0]], [YOUNGER_ATTR, bv[1], av[1]]] as const) {
                if (lower !== null && upper !== null && upper > lower) {
                    out.push(mk(ruleId, org, `Unit[${a}].${name}`,
                        `unit above surface '${f}' is older than Unit[${b}] below it at ${name}`));
                }
            }
        }
        for (const [i, u] of st.units) {
            const iv = interval(index, u);
            if (iv[0] === null && iv[1] === null) continue;
            for (const attr of [TOP_ATTR, BASE_ATTR]) {
                const f = uuidOf(u[attr]);
                for (const row of f ? read.get(f) ?? [] : []) {
                    const bv = interval(index, row);
                    if ((bv[0] !== null || bv[1] !== null) && !intersects(bv, iv)) {
                        out.push(mk(ruleId, org, `Unit[${i}].${attr}`,
                            `Boundary reading '${row.Uuid ?? f}' states an age interval disjoint from the unit it ${attr === TOP_ATTR ? "tops" : "bases"}`));
                    }
                }
            }
        }
    }
    return out;
}

export interface InterpretationRuleIds {
    rankRole?: string;
    stacking?: string;
    ages?: string;
    membership?: string; // strat.rank-index-in-rank-list
    order?: string;      // strat.rank-order-top-first
    bounds?: string;     // reading.bounds-ordered
    perDomain?: string;  // context.one-interpretation-per-domain
}

const ORDERING_ATTR = "OrderingCriteria", AGE_ORDERING = "age";
const CASE_ATTR = "Case", DOMAIN_ATTR = "Domain";


const pyIntList = (xs: Iterable<unknown>): string => `[${[...xs].map(x => (x === null || x === undefined ? "None" : String(x))).join(", ")}]`;
const sortedNums = (xs: Iterable<unknown>): unknown[] => [...xs].sort((a: any, b: any) => (a < b ? -1 : a > b ? 1 : 0));

/** strat.rank-index-in-rank-list: conditional membership contract of RankIndex. */
export function checkRankMembership(org: Obj, ruleId: string): Finding300[] {
    const out: Finding300[] = [];
    const ranks = rows(org, RANK_ATTR);
    const stated = ranks.map(r => r[RANK_INDEX_ATTR] ?? null);
    const declared = new Set(stated.filter(i => i !== null));
    const strat = org[KIND_ATTR] === STRATIGRAPHIC_KIND && ranks.length > 0;
    if (strat) {
        stated.forEach((ri, i) => { if (ri === null) out.push(mk(ruleId, org, `Rank[${i}].${RANK_INDEX_ATTR}`, "Rank row states no RankIndex")); });
        if (!stated.includes(null) && stated.some((ri, i) => ri !== i)) {
            out.push(mk(ruleId, org, `Rank[*].${RANK_INDEX_ATTR}`, `Rank rows must carry RankIndex 0..${stated.length - 1} in document order; got ${pyIntList(stated)}`));
        }
    }
    for (const attr of [UNIT_ATTR, BOUNDARY_ATTR]) {
        rows(org, attr).forEach((row, i) => {
            const ri = row[RANK_INDEX_ATTR] ?? null;
            const path = `${attr}[${i}].${RANK_INDEX_ATTR}`;
            if (ri === null) {
                if (strat && attr === UNIT_ATTR) out.push(mk(ruleId, org, path, `${attr} row states no RankIndex although the ModelInterpretation declares Rank ${pyIntList(sortedNums(declared))}`));
            } else if (!ranks.length) {
                out.push(mk(ruleId, org, path, `RankIndex ${ri} stated but the ModelInterpretation declares no Rank`));
            } else if (!declared.has(ri)) {
                out.push(mk(ruleId, org, path, `RankIndex ${ri} names no declared Rank (known: ${pyIntList(sortedNums(declared))})`));
            }
        });
    }
    return out;
}

/** strat.rank-order-top-first: stored order reads top first within a RankIndex partition. */
export function checkPersistedOrder(org: Obj, ruleId: string, index: ModelIndex): Finding300[] {
    if (org[KIND_ATTR] !== STRATIGRAPHIC_KIND) return [];
    const out: Finding300[] = [];
    for (const [rank, st] of stacks(org)) {
        for (const [b, a, f] of st.pairs) {
            if (a > b) out.push(mk(ruleId, org, `${UNIT_ATTR}[${a}]`, `unit above surface '${f}' is stored after Unit[${b}] below it (RankIndex ${rank}; rows are stored top first)`));
        }
    }
    if (org[ORDERING_ATTR] !== AGE_ORDERING) return out;
    for (const attr of [UNIT_ATTR, BOUNDARY_ATTR]) {
        const partitions = new Map<unknown, Array<[number, Obj]>>();
        rows(org, attr).forEach((r, i) => {
            const k = r[RANK_INDEX_ATTR] ?? null;
            if (!partitions.has(k)) partitions.set(k, []);
            partitions.get(k)!.push([i, r]);
        });
        for (const [rank, prows] of partitions) {
            for (const [name, pick] of [[OLDER_ATTR, 0], [YOUNGER_ATTR, 1]] as const) {
                let prev: [number, number] | null = null;
                for (const [i, r] of prows) {
                    const v = interval(index, r)[pick];
                    if (v === null) continue;
                    if (prev && v < prev[1]) {
                        out.push(mk(ruleId, org, `${attr}[${i}].${name}`, `${name} decreases after ${attr}[${prev[0]}] (RankIndex ${rank}; OrderingCriteria 'age' stores rows youngest first)`));
                    }
                    prev = [i, v];
                }
            }
        }
    }
    return out;
}

function* walkAll(node: unknown, path = ""): Generator<[string, Obj]> {
    if (isObj(node)) {
        yield [path, node];
        for (const [k, v] of Object.entries(node)) yield* walkAll(v, path ? `${path}.${k}` : k);
    } else if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) yield* walkAll(node[i], `${path}[${i}]`);
    }
}

/** reading.bounds-ordered: every dict stating 2+ attributes of a chain states them non-decreasing in base units. */
export function checkBoundChains(obj: Obj, chains: string[][], ruleId: string, index: ModelIndex): Finding300[] {
    const out: Finding300[] = [];
    const otype = typeOf(obj), ouuid = uuidOf(obj);
    const measureBase = (node: unknown): [number, string] | null =>
        isObj(node) && isNum(node.value) ? index.toBase(node.value, node.uom) : null;
    for (const [path, node] of walkAll(obj)) {
        for (const chain of chains) {
            const known = chain.filter(a => a in node).map(a => [a, measureBase(node[a])] as const).filter((x): x is readonly [string, [number, string]] => x[1] !== null);
            if (known.length < 2) continue;
            const where = path ? `${path}.` : "";
            const classes = new Set(known.map(([, m]) => m[1]));
            if (classes.size > 1) {
                out.push({ ruleId, objectType: otype, uuid: ouuid, xpath: `${where}${known[0][0]}`, value: `${known.map(([a]) => a).join(" / ")} mix quantity classes ${pyList([...classes].sort())}` });
                continue;
            }
            for (let k = 1; k < known.length; k++) {
                const [a, ma] = known[k - 1], [b, mb] = known[k];
                if (ma[0] > mb[0]) {
                    out.push({ ruleId, objectType: otype, uuid: ouuid, xpath: `${where}${b}`, value: `${a} (${node[a].value} ${node[a].uom}) exceeds ${b} (${node[b].value} ${node[b].uom})` });
                }
            }
        }
    }
    return out;
}

/** context.one-interpretation-per-domain: one unqualified ModelInterpretation per (Model, Kind, Domain). */
export function checkPerDomain(objs: Obj[], orgs: Orgs, ruleId: string): Finding300[] {
    const groups = new Map<string, { model: string; kind: unknown; domain: unknown; members: Obj[] }>();
    for (const o of objs) {
        if (!orgs.isOrg(o) || present(o[CASE_ATTR])) continue;
        const model = uuidOf(o[FEATURE_ATTR]);
        if (!model) continue;
        const kind = o[KIND_ATTR] ?? null, domain = o[DOMAIN_ATTR] ?? null;
        const k = JSON.stringify([model, kind, domain]);
        if (!groups.has(k)) groups.set(k, { model, kind, domain, members: [] });
        groups.get(k)!.members.push(o);
    }
    const out: Finding300[] = [];
    for (const { model, kind, domain, members } of [...groups.values()].sort((a, b) => a.model.localeCompare(b.model))) {
        if (members.length < 2) continue;
        const ids = pyList(members.map(m => uuidOf(m) ?? "").sort());
        for (const o of members) {
            out.push(mk(ruleId, o, FEATURE_ATTR, `${members.length} unqualified ${kind ?? "None"} / ${domain ?? "None"} ModelInterpretations on Model '${model}' (${ids}): one per domain per model - fold them or state Case`));
        }
    }
    return out;
}

export function checkInterpretations(
    corpus: Corpus, table: KindTable | null, ids: InterpretationRuleIds, chains: string[][] = [],
): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const orgs = new Orgs(objs);
    const out: Finding300[] = [];
    if (ids.perDomain) out.push(...checkPerDomain(objs, orgs, ids.perDomain));
    for (const o of objs) {
        if (ids.bounds && chains.length) out.push(...checkBoundChains(o, chains, ids.bounds, corpus.index));
        if (!orgs.isOrg(o)) continue;
        if (table) out.push(...checkKindAttributes(o, table, corpus.index));
        if (ids.membership) out.push(...checkRankMembership(o, ids.membership));
        if (ids.rankRole) out.push(...checkRankRoles(o, ids.rankRole));
        if (ids.stacking) out.push(...checkUnitStacking(o, orgs, ids.stacking));
        if (ids.order) out.push(...checkPersistedOrder(o, ids.order, corpus.index));
        if (ids.ages) out.push(...checkBoundaryAges(o, orgs, ids.ages, corpus.index));
    }
    return out;
}
