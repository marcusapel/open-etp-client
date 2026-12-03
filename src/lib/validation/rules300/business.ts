/**
 * Business-rule engines of the strict validator that are not graph engines of
 * `resqml_common`: S15 (rank ordering), S17 (sub-representation indices via the
 * array sidecar), IC04 (CRS vertical kind vs Context Domain), and the 3.0.0
 * JSON-dict DOR integrity rules D01-D07 / X01 (port of
 * `strict_validation.validate_dor_integrity` on `$type` dicts).
 */
import * as crsView from "./crsView";
import { bareType } from "./ModelIndex";
import { iterDors } from "./graph";
import { asList, byUuid, Corpus, Finding300, isObj, Obj, typeOf, uuidOf, CONTEXT_ATTR, ORGANIZATION_CLASS, g } from "./common";

// ── S15 ──────────────────────────────────────────────────────────────────────

export function checkRankOrdering(corpus: Corpus, rid: string): Finding300[] {
    const out: Finding300[] = [];
    for (const o of corpus.objects.filter(isObj)) {
        if (typeOf(o) !== ORGANIZATION_CLASS || o.Kind !== "stratigraphic") continue;
        const idx = asList(o.Rank).filter(isObj).map(r => r.RankIndex).filter(v => v !== null && v !== undefined);
        const sorted = [...idx].sort((a, b) => a - b);
        if (idx.some((v, i) => v !== sorted[i]) || new Set(idx).size !== idx.length) {
            out.push({ ruleId: rid, objectType: ORGANIZATION_CLASS, uuid: uuidOf(o), xpath: "Rank[*].RankIndex", value: `got RankIndex sequence [${idx.join(", ")}]` });
        }
        const declared = new Set(idx);
        asList(o.Unit).forEach((u, i) => {
            const ri = isObj(u) ? u.RankIndex : null;
            if (ri !== null && ri !== undefined && !declared.has(ri)) {
                out.push({ ruleId: rid, objectType: ORGANIZATION_CLASS, uuid: uuidOf(o), xpath: `Unit[${i}].RankIndex`, value: `Unit[${i}].RankIndex ${ri} names no declared Rank (known: [${sorted.join(", ")}])` });
            }
        });
    }
    return out;
}

// ── S17 ──────────────────────────────────────────────────────────────────────

const SUBREP_INDEX_ROLE = "element_indices";

function* walkValues(node: unknown, key: string): Generator<unknown> {
    if (isObj(node)) {
        for (const [k, v] of Object.entries(node)) { if (k === key) yield v; else yield* walkValues(v, key); }
    } else if (Array.isArray(node)) {
        for (const v of node) yield* walkValues(v, key);
    }
}

function carriesSubrepIndices(o: Obj, subreps: Set<string>): boolean {
    if (typeOf(o) === "SubRepresentation") return true;
    if (o.ArrayRole !== SUBREP_INDEX_ROLE) return false;
    const sup = o.SupportingRepresentation;
    return !subreps.size || (isObj(sup) && subreps.has(String(sup.Uuid ?? "").toLowerCase()));
}

export function checkSubrepIndices(corpus: Corpus, rid: string): Finding300[] {
    const { sidecar } = corpus;
    if (!sidecar) return [];
    const objs = corpus.objects.filter(isObj);
    const subreps = new Set(objs.filter(o => typeOf(o) === "SubRepresentation").map(o => String(o.Uuid ?? "").toLowerCase()));
    const out: Finding300[] = [];
    for (const o of objs) {
        if (!carriesSubrepIndices(o, subreps)) continue;
        for (const p of walkValues(o, "PathInResource")) {
            if (typeof p !== "string") continue;
            const mn = sidecar.datasetMin(p);
            if (mn !== null && mn < 0) {
                out.push({ ruleId: rid, objectType: typeOf(o), uuid: uuidOf(o), xpath: p, value: `'${p}' has min ${g(mn)}` });
            }
        }
    }
    return out;
}

// ── IC04 ─────────────────────────────────────────────────────────────────────

export function checkContextDomainCrs(corpus: Corpus, rid: string): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const idx = byUuid(objs);
    const resolve = (d: Obj) => idx.get(uuidOf(d) ?? "");
    const out: Finding300[] = [];
    for (const o of objs) {
        const orgs = asList(o[CONTEXT_ATTR]).map(r => idx.get(uuidOf(r) ?? "")).filter((s): s is Obj => !!s && typeOf(s) === ORGANIZATION_CLASS);
        if (!orgs.length) continue;
        const crs = isObj(o.Crs) ? resolve(o.Crs) : undefined;
        const [kind, evidence] = crsView.verticalKind(crs, resolve, s => corpus.index.quantityClasses(s));
        if (!kind) continue;
        for (const s of orgs) {
            const domain = s.Domain;
            if ((domain === "time" || domain === "depth") && domain !== kind) {
                out.push({ ruleId: rid, objectType: typeOf(o), uuid: uuidOf(o), xpath: "Crs", field: kind, value: `${evidence} (Context ModelInterpretation ${uuidOf(s)} has Domain '${domain}')` });
            }
        }
    }
    return out;
}

// ── D01-D07 / X01 on 3.0.0 dicts ─────────────────────────────────────────────

export interface DorRuleIds {
    exists?: string;        // D01
    title?: string;         // D02
    contentType?: string;   // D03
    qualifiedType?: string; // D04
    version?: string;       // D05
    duplicate?: string;     // D06
    hasType?: string;       // D07
    propertyKind?: string;  // D08
    uuidUnique?: string;    // X01
}

function qualifiedTypeOf(o: Obj): string | null {
    const t = o.$type;
    return typeof t === "string" ? t : null;
}

export function checkDorIntegrity(corpus: Corpus, ids: DorRuleIds, isStandardPropertyKind: (u: string) => boolean): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const groups = new Map<string, Obj[]>();
    for (const o of objs) {
        const u = uuidOf(o)?.toLowerCase();
        if (u) { if (!groups.has(u)) groups.set(u, []); groups.get(u)!.push(o); }
    }
    const out: Finding300[] = [];
    for (const [u, members] of groups) {
        if (members.length < 2) continue;
        const types = members.map(typeOf).join(", ");
        if (ids.duplicate) out.push({ ruleId: ids.duplicate, objectType: typeOf(members[0]), uuid: u, value: `${u} (${types}); DOR resolution is ambiguous` });
        if (ids.uuidUnique) out.push({ ruleId: ids.uuidUnique, objectType: typeOf(members[0]), uuid: u, value: `${u} (${types})` });
    }
    const first = byUuid(objs);
    for (const src of objs) {
        const ot = typeOf(src), ou = uuidOf(src);
        for (const [xpath, dor] of iterDors(src)) {
            const tu = String(dor.Uuid ?? "");
            if (!tu) { if (ids.exists) out.push({ ruleId: ids.exists, objectType: ot, uuid: ou, xpath, value: "" }); continue; }
            const hasCt = "ContentType" in dor, hasQt = "QualifiedType" in dor;
            if (!hasCt && !hasQt && ids.hasType) out.push({ ruleId: ids.hasType, objectType: ot, uuid: ou, xpath, value: tu });
            const target = first.get(tu);
            if (!target) {
                if (isStandardPropertyKind(tu) || corpus.knownUuids?.has(tu.toLowerCase())) continue;
                if (ids.exists) out.push({ ruleId: ids.exists, objectType: ot, uuid: ou, xpath, value: tu });
                if (ids.propertyKind && /propertykind/i.test(xpath)) out.push({ ruleId: ids.propertyKind, objectType: ot, uuid: ou, xpath, value: tu });
                continue;
            }
            if (ids.title && typeof dor.Title === "string" && isObj(target.Citation) && typeof target.Citation.Title === "string" && dor.Title !== target.Citation.Title) {
                out.push({ ruleId: ids.title, objectType: ot, uuid: ou, xpath, value: `'${dor.Title}' vs '${target.Citation.Title}'` });
            }
            const tq = qualifiedTypeOf(target);
            if (ids.qualifiedType && hasQt && typeof dor.QualifiedType === "string" && tq && bareType(dor.QualifiedType) !== bareType(tq)) {
                out.push({ ruleId: ids.qualifiedType, objectType: ot, uuid: ou, xpath, value: `'${dor.QualifiedType}' vs '${tq}'` });
            }
            if (ids.contentType && hasCt && typeof dor.ContentType === "string" && tq) {
                const m = /type=([^;]+)/.exec(dor.ContentType);
                if (m && bareType(m[1]) !== bareType(tq)) out.push({ ruleId: ids.contentType, objectType: ot, uuid: ou, xpath, value: `'${dor.ContentType}' vs '${tq}'` });
            }
            if (ids.version) {
                const dv = dor.ObjectVersion ?? dor.VersionString, tv = target.ObjectVersion;
                if (dv !== undefined && dv !== null && tv !== undefined && tv !== null && String(dv) !== String(tv)) {
                    out.push({ ruleId: ids.version, objectType: ot, uuid: ou, xpath, value: `'${dv}' vs '${tv}'` });
                }
            }
        }
    }
    return out;
}

