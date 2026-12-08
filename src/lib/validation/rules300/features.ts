/**
 * IC15 (seismic lattice geometry source), IC16 (master feature family),
 * IC18 (default child belongs to owner) - ports of `resqml_common.lattice_rules`,
 * `feature_rules` and `default_rules`.
 */
import { ModelIndex, bareType } from "./ModelIndex";
import { asList, byUuid, Corpus, Finding300, isObj, Obj, typeOf, uuidOf, FEATURE_ROOT, pyList } from "./common";
import { refUuid, repr, walkTyped } from "./typedWalk";

// ── IC15 ─────────────────────────────────────────────────────────────────────

const LATTICE_CLASS = "SeismicLatticeFeature";
const GRID2D_CLASS = "Grid2d";
const FEATURE_ATTR = "Feature";
const ANCHOR_ATTR = "IsWellKnown";

interface Source { name: string; attrs: string[] }
const FLAT: Source = {
    name: "flat",
    attrs: ["FirstInlineIndex", "InlineIndexIncrement", "InlineCount", "FirstCrosslineIndex", "CrosslineIndexIncrement", "CrosslineCount"],
};
const LABELS: Source = { name: "labels", attrs: ["InlineLabels", "CrosslineLabels"] };
const GRID: Source = { name: "grid", attrs: [] };
const SOURCES = [FLAT, LABELS, GRID];
const FORM_SOURCES = SOURCES.filter(s => s.attrs.length);

function presentAttrs(lattice: Obj, s: Source): string[] {
    return s.attrs.filter(a => lattice[a] !== null && lattice[a] !== undefined);
}

function describe(s: Source): string {
    return s.attrs.length ? `${s.name} (${s.attrs.join(", ")})` : `${s.name} (a ${GRID2D_CLASS} whose ${FEATURE_ATTR} is this lattice)`;
}

export function checkLattices(corpus: Corpus, rid: string): Finding300[] {
    const { index } = corpus;
    const objs = corpus.objects.filter(isObj);
    const grids = new Map<string, Obj[]>();
    for (const o of objs) {
        if (index.isA(typeOf(o), GRID2D_CLASS)) {
            const f = uuidOf(o[FEATURE_ATTR]);
            if (f) { if (!grids.has(f)) grids.set(f, []); grids.get(f)!.push(o); }
        }
    }
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o);
        if (!cls || !index.isA(cls, LATTICE_CLASS) || o[ANCHOR_ATTR] === true) continue;
        const u = uuidOf(o);
        for (const src of FORM_SOURCES) {
            const got = presentAttrs(o, src);
            if (got.length && got.length < src.attrs.length) {
                out.push({
                    ruleId: rid, objectType: cls, uuid: u, xpath: src.attrs[0],
                    value: `incomplete '${src.name}' geometry source: has ${pyList(got)}, missing ${pyList(src.attrs.filter(a => !got.includes(a)))}`,
                });
            }
        }
        const complete = [
            ...FORM_SOURCES.filter(s => presentAttrs(o, s).length === s.attrs.length).map(s => s.name),
            ...(grids.get(u ?? "")?.length ? [GRID.name] : []),
        ];
        if (complete.length === 1) continue;
        out.push({
            ruleId: rid, objectType: cls, uuid: u, xpath: FLAT.attrs[0],
            value: complete.length === 0
                ? `no geometry source: state the inline/crossline lattice as ${SOURCES.map(describe).join(" | ")}`
                : `geometry stated ${complete.length} ways ${pyList(complete)}: exactly one of ${pyList(SOURCES.map(s => s.name))} is allowed`,
        });
    }
    return out;
}

// ── IC16 ─────────────────────────────────────────────────────────────────────

const MASTER_ATTR = "MasterFeature";

/** Ancestor of `cls` that directly extends AbstractFeature (its family), or null. */
export function familyOf(index: ModelIndex, cls: string | null): string | null {
    let cur: string | null | undefined = cls;
    while (cur && index.has(cur)) {
        const parent: string | null | undefined = index.classes[cur].extends;
        if (parent === FEATURE_ROOT) return cur;
        cur = parent;
    }
    return null;
}

export function checkMasterFeatures(corpus: Corpus, rid: string): Finding300[] {
    const { index } = corpus;
    const objs = corpus.objects.filter(isObj);
    const idx = byUuid(objs);
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o);
        if (!cls || !index.isA(cls, FEATURE_ROOT)) continue;
        const dor = o[MASTER_ATTR];
        if (!isObj(dor)) continue;
        const target = idx.get(uuidOf(dor) ?? "");
        const tcls = target ? typeOf(target) : bareType(dor.QualifiedType);
        if (!tcls) continue;
        const fam = familyOf(index, cls), tfam = familyOf(index, tcls);
        if (tfam === null) {
            out.push({ ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: MASTER_ATTR, value: `master '${tcls}' is not a feature` });
        } else if (tfam !== fam) {
            out.push({
                ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: MASTER_ATTR,
                value: `master '${tcls}' is a ${tfam}, carrier is a ${fam}: a master feature is the same feature in another model, not a container or a bounded body (state containment / bounding as ModelInterpretation readings)`,
            });
        }
    }
    return out;
}

// ── IC18 ─────────────────────────────────────────────────────────────────────

interface DefaultEdge { owner: string; attr: string; child: string; back: string }
const DEFAULT_EDGES: DefaultEdge[] = [
    { owner: "AbstractFeature", attr: "DefaultRepresentation", child: "AbstractRepresentation", back: "Feature" },
    { owner: "AbstractRepresentation", attr: "DefaultProperty", child: "AbstractProperty", back: "SupportingRepresentation" },
];

export function checkDefaults(corpus: Corpus, rid: string): Finding300[] {
    const { index } = corpus;
    const objs = corpus.objects.filter(isObj);
    const idx = byUuid(objs);
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o);
        if (!cls) continue;
        for (const e of DEFAULT_EDGES) {
            if (!index.isA(cls, e.owner)) continue;
            for (const dor of asList(o[e.attr])) {
                if (!isObj(dor)) continue;
                const tu = uuidOf(dor);
                const target = idx.get(tu ?? "");
                const tcls = target ? typeOf(target) : bareType(dor.QualifiedType);
                if (tcls && !index.isA(tcls, e.child)) {
                    out.push({ ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: e.attr, field: e.attr, value: `'${tcls}' is not a ${e.child}` });
                    continue;
                }
                if (!target) continue;
                const back = uuidOf(target[e.back]);
                if (back !== uuidOf(o)) {
                    out.push({
                        ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: e.attr, field: e.attr,
                        value: `${tcls} ${tu} states ${e.back} = ${back ?? "none"}, not this object: a default child must belong to the object that prefers it (D-55)`,
                    });
                }
            }
        }
    }
    return out;
}

// --------------------------------------------------------------------------- #
// reading.feature-kind-admitted - tabled DOR slots of nested readings name a feature of an admitted Kind
// --------------------------------------------------------------------------- #
export function checkReferencedKinds(corpus: Corpus, rid: string, p: any): Finding300[] {
    const { index } = corpus;
    const kindAttr: string = p.kind_attr ?? "Kind";
    const slots: Array<{ class: string; attr: string; kinds?: string[] }> = p.slots ?? [];
    const objs = corpus.objects.filter(o => isObj(o) && typeOf(o));
    const byU = byUuid(objs);
    const out: Finding300[] = [];
    for (const o of objs) {
        const cls = typeOf(o)!;
        if (!index.has(cls)) continue;
        for (const { path, cls: ncls, node } of walkTyped(o, cls, index)) {
            for (const slot of slots) {
                if (!index.isAOrMixes(ncls, slot.class)) continue;
                const target = byU.get(refUuid(node[slot.attr]) ?? "");
                if (!target) continue;
                const kind = target[kindAttr] ?? null;
                const admitted = slot.kinds ?? [];
                if (!admitted.includes(kind)) {
                    out.push({
                        ruleId: rid, objectType: cls, uuid: uuidOf(o), xpath: `${path}${slot.attr}`,
                        value: `${ncls}.${slot.attr} -> ${typeOf(target)} ${kindAttr} ${repr(kind)}, admitted ${pyList(admitted)}`,
                    });
                }
            }
        }
    }
    return out;
}
