/**
 * IC12 / IC13 / IC14 - the realization axis has one home
 * (port of `resqml_common.realization_rules`).
 */
import { ModelIndex } from "./ModelIndex";
import { asList, byUuid, Corpus, Finding300, isInt, isObj, Obj, typeOf, uuidOf, CONTEXT_ATTR, pyList } from "./common";
import { getPath } from "./typedWalk";

const PROPERTY_ROOT = "AbstractProperty";
const GEOMETRY_CLASS = "GeometryProperty";
// ensemble scope = EML 2.3 collection of the RESQML `resqml:ensemble` purpose;
// membership is the association set (collection DOR + member DORs).
const COLLECTION_CLASS = "DataobjectCollection";
const COLLECTION_KIND_ATTR = "Kind";
const ENSEMBLE_KIND = "resqml:ensemble";
const ASSOCIATION_SET_CLASS = "CollectionsToDataobjectsAssociationSet";
const ASSOCIATION_ROWS_ATTR = "SingleCollectionAssociation";
const ASSOCIATION_COLLECTION_ATTR = "Collection", ASSOCIATION_MEMBERS_ATTR = "Dataobject";
const ACTIVITY_CLASS = "Activity";
const INDEX_ATTR = "RealizationIndex";
const SUPPORT_ATTR = "SupportingRepresentation";
const PRIMARY_ATTR = "IsPrimaryGeometry";
const FACET_ATTR = "Facet";
const FACET_KIND_ATTR = "Kind", FACET_STATISTIC_ATTR = "StatisticRole";
const STATISTICS_KIND = "statistics";
const KEY_ATTRS = [SUPPORT_ATTR, "PropertyKind", "IndexableElement", "Time.Step"];

export interface RealizationRuleIds {
    geometry?: string;
    scope?: string;
    aggregate?: string;
}

/** Deterministic JSON with sorted keys (Python `json.dumps(sort_keys=True)` twin). */
function stableJson(v: unknown): string {
    if (v === undefined) return "null";
    if (Array.isArray(v)) return `[${v.map(stableJson).join(",")}]`;
    if (isObj(v)) return `{${Object.keys(v).sort().map(k => `${JSON.stringify(k)}:${stableJson(v[k])}`).join(",")}}`;
    return JSON.stringify(v);
}

export function isStatisticFacet(facet: unknown): boolean {
    return isObj(facet) && (facet[FACET_KIND_ATTR] === STATISTICS_KIND ||
        (facet[FACET_STATISTIC_ATTR] !== null && facet[FACET_STATISTIC_ATTR] !== undefined));
}

export function hasStatisticFacet(prop: Obj): boolean {
    return asList(prop[FACET_ATTR]).some(isStatisticFacet);
}

function facetSignature(prop: Obj): string {
    return stableJson(asList(prop[FACET_ATTR]).filter(isObj).map(stableJson).sort());
}

/** `(Uuid, ObjectVersion)` identity of a reference (Python `identity_key`). */
function identityKey(ref: Obj): [unknown, unknown] {
    if ("ElementUuid" in ref && isObj(ref.Owner)) return [ref.ElementUuid, ref.Owner.ObjectVersion];
    return [ref.Uuid, ref.ObjectVersion];
}

/** A reference counts by its identity, never by cached Title / QualifiedType. */
function keyPart(value: unknown): string {
    if (isObj(value) && ("Uuid" in value || "ElementUuid" in value)) return stableJson(identityKey(value));
    return stableJson(value);
}

export function drawKey(prop: Obj): string {
    return stableJson([...KEY_ATTRS.map(a => keyPart(getPath(prop, a))), facetSignature(prop)]);
}

class Graph {
    readonly byUuid: Map<string, Obj>;
    readonly properties: Obj[];
    readonly realized = new Map<string, Set<number>>();
    readonly sets = new Map<string, Obj[]>();

    constructor(readonly index: ModelIndex, objs: Obj[]) {
        this.byUuid = byUuid(objs);
        this.properties = objs.filter(o => this.isProperty(o));
        for (const p of this.properties) {
            if (typeOf(p) === GEOMETRY_CLASS && p[PRIMARY_ATTR] === true && isInt(p[INDEX_ATTR])) {
                const rep = uuidOf(p[SUPPORT_ATTR]);
                if (rep) { if (!this.realized.has(rep)) this.realized.set(rep, new Set()); this.realized.get(rep)!.add(p[INDEX_ATTR]); }
            }
        }
        const ensembles = new Map<string, Obj>();
        for (const o of objs) {
            if (typeOf(o) === COLLECTION_CLASS && o[COLLECTION_KIND_ATTR] === ENSEMBLE_KIND) {
                const u = uuidOf(o);
                if (u) ensembles.set(u, o);
            }
        }
        for (const o of objs) {
            if (typeOf(o) !== ASSOCIATION_SET_CLASS) continue;
            for (const row of asList(o[ASSOCIATION_ROWS_ATTR])) {
                const scope = isObj(row) ? ensembles.get(uuidOf(row[ASSOCIATION_COLLECTION_ATTR]) ?? "") : undefined;
                if (!scope) continue;
                for (const r of asList(row[ASSOCIATION_MEMBERS_ATTR])) {
                    const u = uuidOf(r);
                    if (!u) continue;
                    if (!this.sets.has(u)) this.sets.set(u, []);
                    if (!this.sets.get(u)!.includes(scope)) this.sets.get(u)!.push(scope);
                }
            }
        }
    }

    isProperty(o: Obj | undefined): boolean { return !!o && this.index.isA(typeOf(o), PROPERTY_ROOT); }
    isActivity(o: Obj | undefined): boolean { return !!o && this.index.isA(typeOf(o), ACTIVITY_CLASS); }

    activityScopes(prop: Obj): Obj[] {
        return asList(prop[CONTEXT_ATTR]).map(r => this.byUuid.get(uuidOf(r) ?? "")).filter((o): o is Obj => this.isActivity(o));
    }

    scopes(prop: Obj): Obj[] {
        return [...(this.sets.get(uuidOf(prop) ?? "") ?? []), ...this.activityScopes(prop)];
    }
}

export function checkRealizations(corpus: Corpus, ids: RealizationRuleIds): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const g = new Graph(corpus.index, objs);
    const out: Finding300[] = [];
    const draws = new Map<string, Map<string, string[]>>();
    const mk = (ruleId: string, p: Obj, xpath: string, value: string): Finding300 =>
        ({ ruleId, objectType: typeOf(p) ?? PROPERTY_ROOT, uuid: uuidOf(p), xpath, value });

    for (const p of g.properties) {
        const u = uuidOf(p) ?? "";
        const idx = p[INDEX_ATTR];
        const hasIndex = isInt(idx);
        const rep = uuidOf(p[SUPPORT_ATTR]);
        if (ids.geometry && hasIndex && rep && g.realized.has(rep) && !g.realized.get(rep)!.has(idx)) {
            out.push(mk(ids.geometry, p, INDEX_ATTR,
                `${idx} (realized primary geometry [${[...g.realized.get(rep)!].sort((a, b) => a - b).join(", ")}] of SupportingRepresentation '${rep}'; a realization-specific geometry is a primary ${GEOMETRY_CLASS} carrying the index)`));
        }
        const scopes = g.scopes(p);
        if (ids.scope && hasIndex) {
            if (!scopes.length) {
                out.push(mk(ids.scope, p, INDEX_ATTR,
                    `${idx} (no ${COLLECTION_CLASS} of ${COLLECTION_KIND_ATTR} ${ENSEMBLE_KIND} lists it and no ${ACTIVITY_CLASS} is in its ${CONTEXT_ATTR})`));
            }
            for (const s of scopes) {
                const su = uuidOf(s) ?? "";
                if (!draws.has(su)) draws.set(su, new Map());
                const key = `${drawKey(p)}|${idx}`;
                const table = draws.get(su)!;
                if (!table.has(key)) table.set(key, []);
                table.get(key)!.push(u);
            }
        }
        if (ids.aggregate && g.sets.get(u)?.length) {
            const stat = hasStatisticFacet(p);
            if (hasIndex && stat) {
                out.push(mk(ids.aggregate, p, FACET_ATTR,
                    `both a draw (RealizationIndex ${idx}) and an aggregate (statistics facet)`));
            } else if (!hasIndex && !stat) {
                out.push(mk(ids.aggregate, p, INDEX_ATTR,
                    `neither a draw (no RealizationIndex) nor an aggregate (no facet of Kind ${STATISTICS_KIND} / ${FACET_STATISTIC_ATTR})`));
            }
        }
    }
    if (ids.scope) {
        for (const scope of [...draws.keys()].sort()) {
            for (const [key, members] of draws.get(scope)!) {
                if (members.length <= 1) continue;
                const idx = key.slice(key.lastIndexOf("|") + 1);
                for (const u of members) {
                    out.push(mk(ids.scope, g.byUuid.get(u)!, INDEX_ATTR,
                        `${idx} (duplicates a draw of scope '${scope}': ${members.length} members ${pyList([...members].sort())} share support / kind / indexable element / time step / facets)`));
                }
            }
        }
    }
    return out;
}
