/**
 * IC17 (duplicate surface signature), IC19 (legacy datum binds a
 * transformation) and D09 (ACL closure across DORs) - ports of
 * `resqml_common.representation_rules`, `crs_rules`, `governance_rules`.
 */
import * as crsView from "./crsView";
import { asList, byUuid, Corpus, Finding300, isObj, Obj, typeOf, uuidOf, ORGANIZATION_CLASS, CONTEXT_ATTR, pyList } from "./common";
import { bareType } from "./ModelIndex";

// ── IC17 ─────────────────────────────────────────────────────────────────────

const REPRESENTATION_ROOT = "AbstractRepresentation";
const SURFACE_ROOT = "AbstractSurface";
const GEOMETRY_CLASS = "GeometryProperty";
const FEATURE_ATTR = "Feature", CRS_ATTR = "Crs", ROLE_ATTR = "SurfaceRole";
const SUPPORT_ATTR = "SupportingRepresentation", PRIMARY_ATTR = "IsPrimaryGeometry";
const DRAW_ATTRS = ["RealizationIndex", "TimeStep"];

interface Signature { cls: string; feature: string; contexts: string[]; axis: string; role: unknown; draw: unknown[] }

function signature(corpus: Corpus, rep: Obj, idx: Map<string, Obj>, primary: Obj | undefined): Signature | null {
    const feature = uuidOf(rep[FEATURE_ATTR]);
    if (!feature) return null;
    const resolve = (d: Obj) => idx.get(uuidOf(d) ?? "");
    const isOrg = (d: Obj) => {
        const t = resolve(d);
        return (t ? typeOf(t) : bareType(d.QualifiedType)) === ORGANIZATION_CLASS;
    };
    const contexts = asList(rep[CONTEXT_ATTR]).filter(isObj).filter(isOrg).map(uuidOf).filter((u): u is string => !!u).sort();
    const crsUuid = uuidOf(rep[CRS_ATTR]);
    const [kind] = crsUuid ? crsView.verticalKind(idx.get(crsUuid), resolve, s => corpus.index.quantityClasses(s)) : [null];
    const draw = DRAW_ATTRS.map(a => primary ? primary[a] ?? null : null);
    return { cls: typeOf(rep) ?? "", feature, contexts, axis: kind ?? crsUuid ?? "", role: rep[ROLE_ATTR], draw };
}

function describe(s: Signature): string {
    const parts = [`Feature ${s.feature}`, `Context ${s.contexts.length ? pyList(s.contexts) : "-"}`,
        `CRS axis ${s.axis || "-"}`, `SurfaceRole ${s.role ?? "-"}`];
    DRAW_ATTRS.forEach((n, i) => { if (s.draw[i] !== null && s.draw[i] !== undefined) parts.push(`${n} ${s.draw[i]}`); });
    return parts.join(", ");
}

export function checkRepresentations(corpus: Corpus, rid: string): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const idx = byUuid(objs);
    const primary = new Map<string, Obj>();
    for (const o of objs) {
        if (typeOf(o) === GEOMETRY_CLASS && o[PRIMARY_ATTR] === true) {
            const rep = uuidOf(o[SUPPORT_ATTR]);
            if (rep && !primary.has(rep)) primary.set(rep, o);
        }
    }
    const seen = new Map<string, Obj>();
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o);
        if (!cls || !corpus.index.isA(cls, SURFACE_ROOT) || !corpus.index.isA(cls, REPRESENTATION_ROOT)) continue;
        const sig = signature(corpus, o, idx, primary.get(uuidOf(o) ?? ""));
        if (!sig) continue;
        const key = JSON.stringify([sig.cls, sig.feature, sig.contexts, sig.axis, sig.role ?? null, sig.draw]);
        const first = seen.get(key);
        if (!first) { seen.set(key, o); continue; }
        out.push({
            ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: "",
            value: `indistinguishable from ${cls} ${uuidOf(first)} (${describe(sig)}); a reading may have many surfaces (D-43) but two with one signature are usually one surface stored twice`,
        });
    }
    return out;
}

// ── IC19 ─────────────────────────────────────────────────────────────────────

export interface LegacyDatumTable { [name: string]: { geographic?: number; projected?: Array<[number, number]> } }

export function legacyDatumOf(epsg: number, table: LegacyDatumTable): string | null {
    for (const [name, spec] of Object.entries(table)) {
        for (const [lo, hi] of spec.projected ?? []) if (lo <= epsg && epsg <= hi) return name;
    }
    return null;
}

export function checkBoundCrs(corpus: Corpus, rid: string, table: LegacyDatumTable): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const idx = byUuid(objs);
    const resolve = (d: Obj) => idx.get(uuidOf(d) ?? "");
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o);
        if (!cls || !corpus.index.isA(cls, REPRESENTATION_ROOT)) continue;
        const dor = o[CRS_ATTR];
        if (!isObj(dor)) continue;
        const crs = resolve(dor);
        if (!crs) continue;
        const epsg = crsView.projectedEpsg(crs, resolve);
        if (epsg === null) continue;
        const datum = legacyDatumOf(epsg, table);
        if (datum === null || crsView.isBound(crs, resolve)) continue;
        out.push({
            ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: CRS_ATTR, field: String(epsg),
            value: `${uuidOf(dor)} (${datum}; OSDU BoundProjected:EPSG::${epsg}_EPSG::<ct>)`,
        });
    }
    return out;
}

// ── D09 ──────────────────────────────────────────────────────────────────────

const GOVERNANCE_MEMBERS = ["ViewerGroup", "OwnerGroup", "LegalTags"];
const CLOSURE_MEMBER = "ViewerGroup";

export function governance(obj: Obj): Record<string, Set<string>> {
    const node = isObj(obj.OSDUIntegration) ? obj.OSDUIntegration : {};
    const out: Record<string, Set<string>> = {};
    for (const m of GOVERNANCE_MEMBERS) out[m] = new Set(asList(node[m]).filter(v => v).map(String));
    return out;
}

export function isDor(node: unknown): node is Obj {
    return isObj(node) && typeof node.Uuid === "string" && ("QualifiedType" in node || "ContentType" in node) && !("$type" in node);
}

/** Every DataObjectReference nested in `obj` as `[xpath, dor]`. */
export function* iterDors(obj: Obj): Generator<[string, Obj]> {
    function* walk(node: unknown, path: string): Generator<[string, Obj]> {
        if (isDor(node)) { yield [path, node]; return; }
        if (Array.isArray(node)) { for (let i = 0; i < node.length; i++) yield* walk(node[i], `${path}[${i}]`); }
        else if (isObj(node)) { for (const [k, v] of Object.entries(node)) yield* walk(v, path ? `${path}/${k}` : k); }
    }
    const { $type: _t, ...rest } = obj;
    yield* walk(rest, "");
}

export function checkDorVisibility(corpus: Corpus, rid: string): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const idx = byUuid(objs);
    const out: Finding300[] = [];
    for (const src of objs) {
        const viewers = governance(src)[CLOSURE_MEMBER];
        if (!viewers.size) continue;
        for (const [xpath, dor] of iterDors(src)) {
            const target = idx.get(dor.Uuid as string);
            if (!target || target === src) continue;
            const tgt = governance(target)[CLOSURE_MEMBER];
            const missing = tgt.size ? [...viewers].filter(v => !tgt.has(v)).sort() : [];
            if (missing.length) {
                out.push({ ruleId: rid, objectType: typeOf(src) ?? "", uuid: uuidOf(src), xpath, value: `${dor.Uuid}: ${target.$type} lacks viewer(s) ${missing.join(", ")}` });
            }
        }
    }
    return out;
}
