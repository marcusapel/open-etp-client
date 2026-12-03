/**
 * IC05 / IC06 / IC07 - FIRP context edges (port of `resqml_common.context_rules`).
 *
 * Interpretive identity has one home: the reading rows of a top-level
 * `ModelInterpretation`. Every owner situated in a Context (a representation,
 * a property, a nested marker pick ...) must have each of its feature edges
 * read by that Context's `SubInterpretation` closure (IC05/IC06, per declared
 * edge in `params.edges`), and at most once per feature (IC07).
 */
import { ModelIndex } from "./ModelIndex";
import {
    asList, byUuid, Corpus, Finding300, isObj, Obj, typeOf, uuidOf,
    FEATURE_ROOT, ORGANIZATION_CLASS, READING_FEATURE_ATTR, SUB_ORGANIZATION_ATTR, joinPath, pyList,
} from "./common";

export interface EdgeSpec {
    ruleId: string;
    owner: string;
    context: string[];
    feature: string[];
}

/** Edge table of every rule bound to `context_feature_agreement` (registry order). */
export function edgeTable(rules: Array<{ id: string; handler?: string; params?: any }>): EdgeSpec[] {
    const out: EdgeSpec[] = [];
    for (const r of rules) {
        if (r.handler !== "context_feature_agreement") continue;
        for (const [owner, spec] of Object.entries<any>(r.params?.edges ?? {})) {
            out.push({ ruleId: r.id, owner, context: spec.context ?? [], feature: spec.feature ?? [] });
        }
    }
    return out;
}

/** ModelInterpretation attributes whose rows carry a feature-typed `Feature` DOR. */
export function readingRows(index: ModelIndex): Record<string, string[]> {
    const out: Record<string, string[]> = {};
    for (const a of index.attrs(ORGANIZATION_CLASS)) {
        const child = index.childClass(ORGANIZATION_CLASS, a.name);
        if (!child) continue;
        const f = index.attr(child, READING_FEATURE_ATTR);
        const targets = f?.target ?? [];
        if (f?.type === "DataObjectReference" && targets.length && targets.every(t => index.isA(t, FEATURE_ROOT))) {
            out[a.name] = targets;
        }
    }
    return out;
}

export function readingAttrs(index: ModelIndex): string[] {
    return Object.keys(readingRows(index));
}

export function interpretableFeatureClasses(index: ModelIndex): string[] {
    const s = new Set<string>();
    for (const targets of Object.values(readingRows(index))) for (const t of targets) if (t !== FEATURE_ROOT) s.add(t);
    return [...s].sort();
}

/** Resolved view of one object set: closure + per-interpretation reading index. */
export class ContextGraph {
    readonly byUuid: Map<string, Obj>;
    readonly rows: string[];
    readonly interpretable: string[];
    private readings_ = new Map<string, Map<string, Set<string>>>();

    constructor(readonly index: ModelIndex, objs: Obj[]) {
        this.byUuid = byUuid(objs);
        this.rows = readingAttrs(index);
        this.interpretable = interpretableFeatureClasses(index);
    }

    isOrg(o: Obj | null | undefined): o is Obj {
        return !!o && typeOf(o) === ORGANIZATION_CLASS;
    }

    isFeature(o: Obj | null | undefined): boolean {
        return !!o && this.index.isA(typeOf(o), FEATURE_ROOT);
    }

    isInterpretable(o: Obj | null | undefined): boolean {
        const cls = o ? typeOf(o) : null;
        return !!cls && this.interpretable.some(t => this.index.isA(cls, t));
    }

    resolve(refs: unknown): Obj[] {
        const out: Obj[] = [];
        for (const r of asList(refs)) {
            const u = uuidOf(r);
            const o = u ? this.byUuid.get(u) : undefined;
            if (o) out.push(o);
        }
        return out;
    }

    /** `orgs` plus every ModelInterpretation reachable through SubInterpretation. */
    closure(orgs: Iterable<Obj>): Obj[] {
        const seen = new Map<string, Obj>();
        const stack = [...orgs].filter(o => this.isOrg(o));
        while (stack.length) {
            const o = stack.pop()!;
            const u = uuidOf(o) ?? "";
            if (seen.has(u)) continue;
            seen.set(u, o);
            stack.push(...this.resolve(o[SUB_ORGANIZATION_ATTR]).filter(x => this.isOrg(x)));
        }
        return [...seen.values()];
    }

    /** feature uuid -> reading-row uuids of `org` (own rows only). */
    readings(org: Obj): Map<string, Set<string>> {
        const u = uuidOf(org) ?? "";
        const cached = this.readings_.get(u);
        if (cached) return cached;
        const out = new Map<string, Set<string>>();
        for (const attr of this.rows) {
            asList(org[attr]).forEach((row, i) => {
                if (!isObj(row)) return;
                const f = uuidOf(row[READING_FEATURE_ATTR]);
                if (f && this.byUuid.has(f)) {
                    if (!out.has(f)) out.set(f, new Set());
                    out.get(f)!.add(row.Uuid ? String(row.Uuid) : `${u}/${attr}[${i}]`);
                }
            });
        }
        this.readings_.set(u, out);
        return out;
    }

    readingsOf(orgs: Iterable<Obj>): Map<string, Set<string>> {
        const merged = new Map<string, Set<string>>();
        for (const o of this.closure(orgs)) {
            for (const [f, rows] of this.readings(o)) {
                if (!merged.has(f)) merged.set(f, new Set());
                rows.forEach(r => merged.get(f)!.add(r));
            }
        }
        return merged;
    }
}

function keyedUuids(orgs: Obj[]): string {
    return `[${orgs.map(o => `'${uuidOf(o)}'`).sort().join(", ")}]`;
}

/** IC05/IC06 (per edge spec) + IC07 (`uniqueRule`) findings over top-level and nested owners. */
export function checkContextEdges(
    corpus: Corpus, specs: EdgeSpec[], uniqueRule: string | null,
): Finding300[] {
    const { index } = corpus;
    const objs = corpus.objects.filter(isObj);
    const g = new ContextGraph(index, objs);
    const out: Finding300[] = [];

    const visit = (node: Obj, cls: string, top: Obj, path: string, inherited: Obj[]): void => {
        const owner = (node.Uuid ? String(node.Uuid) : null) ?? uuidOf(top);
        const applicable = specs.filter(s => index.isA(cls, s.owner));
        const ownOrgs: Obj[] = [];
        if (g.isOrg(node)) ownOrgs.push(node);
        for (const s of applicable) for (const a of s.context) ownOrgs.push(...g.resolve(node[a]).filter(o => g.isOrg(o)));
        const orgs = ownOrgs.length ? ownOrgs : inherited;
        const read = orgs.length ? g.readingsOf(orgs) : new Map<string, Set<string>>();
        const topType = typeOf(top);
        if (orgs.length) {
            for (const s of applicable) {
                for (const a of s.feature) {
                    for (const f of g.resolve(node[a])) {
                        if (!g.isFeature(f) || !g.isInterpretable(f)) continue;
                        const fu = uuidOf(f)!;
                        if (!read.has(fu)) {
                            out.push({
                                ruleId: s.ruleId, objectType: topType, uuid: owner, xpath: path || undefined, field: a,
                                value: `${a} Feature '${fu}' has no reading in the owner's Context ModelInterpretation(s) ${keyedUuids(orgs)} (one feature -> N readings -> N representations)`,
                            });
                        }
                    }
                }
            }
        }
        if (uniqueRule && ownOrgs.length) {
            for (const f of [...read.keys()].sort()) {
                const rows = read.get(f)!;
                if (rows.size > 1) {
                    out.push({
                        ruleId: uniqueRule, objectType: topType, uuid: owner, xpath: path || undefined,
                        value: `situated in ${rows.size} readings ${pyList([...rows].sort())} of the same Feature '${f}' (at most one reading per feature per owner)`,
                    });
                }
            }
        }
        for (const a of index.attrs(cls)) {
            const child = index.childClass(cls, a.name);
            if (!child || !(a.name in node)) continue;
            const vals = node[a.name];
            if (Array.isArray(vals)) {
                vals.forEach((v, i) => { if (isObj(v)) visit(v, child, top, `${joinPath(path, a.name)}[${i}]`, orgs); });
            } else if (isObj(vals)) {
                visit(vals, child, top, joinPath(path, a.name), orgs);
            }
        }
    };

    for (const o of objs) {
        const cls = typeOf(o);
        if (cls && index.has(cls)) visit(o, cls, o, "", []);
    }
    return out;
}
