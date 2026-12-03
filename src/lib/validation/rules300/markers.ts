/**
 * S23 / S24 / S25 / S26 / S27 - wellbore marker picks and the rows that copy
 * them (port of `resqml_common.marker_rules`).
 */
import { ModelIndex } from "./ModelIndex";
import { asList, Corpus, Finding300, g, isObj, isNum, Obj, typeOf, uuidOf } from "./common";

const MARKER_DEPTH_BY_DOMAIN: Record<string, string> = {
    "measured depth": "MeasuredDepth",
    "true vertical depth": "SubSeaVerticalDepth",
};

interface PickCopy { dorAttr: string; rowAttr: string; pickAttr: string }
const PICK_COPIES: Record<string, PickCopy[]> = {
    Boundary: ["BoundaryKind", "FluidContact", "FluidMarker", "Qualifier", "BoundaryFeature"].map(a => ({ dorAttr: "Marker", rowAttr: a, pickAttr: a })),
    Interval: [
        { dorAttr: "StartMarker", rowAttr: "StartMd", pickAttr: "MeasuredDepth" },
        { dorAttr: "StopMarker", rowAttr: "StopMd", pickAttr: "MeasuredDepth" },
    ],
};

interface OwnerPair { rows: string | null; rowRef: string; ownerDor: string }
const OWNER_PAIRS: OwnerPair[] = [
    { rows: null, rowRef: "Rank", ownerDor: "StratigraphicInterpretation" },
    { rows: "Boundary", rowRef: "Marker", ownerDor: "MarkerSet" },
];

interface OrderedPair { rows: string; lower: string; upper: string }
const ORDERED_MEASURES: OrderedPair[] = [{ rows: "Interval", lower: "StartMd", upper: "StopMd" }];

const MODE_REL_TOL = 1e-9;

export interface MarkerRuleIds {
    mode?: string;      // S23
    bounds?: string;    // S24
    boundary?: string;  // S25
    reference?: string; // S26 + S27 (reference_agreement handler)
}

type Hit = [string, string, string]; // ruleId, xpath, message

function refUuid(node: unknown): string | null {
    if (!isObj(node)) return null;
    if (typeof node.RowUuid === "string") return node.RowUuid;
    return node.Uuid ? String(node.Uuid) : null;
}

function measure(node: unknown): [number | null, string | null] {
    if (isObj(node)) return [isNum(node.value) ? node.value : null, typeof node.uom === "string" ? node.uom : null];
    if (isNum(node)) return [node, null];
    return [null, null];
}

function close(a: number, b: number): boolean {
    return Math.abs(a - b) <= MODE_REL_TOL * Math.max(1, Math.abs(a), Math.abs(b));
}

function agree(index: ModelIndex, a: unknown, b: unknown): boolean {
    if (isObj(a) && isObj(b)) {
        if ("Uuid" in a || "Uuid" in b) return a.Uuid === b.Uuid;
        if ("value" in a || "value" in b) {
            const [va, ua] = measure(a), [vb, ub] = measure(b);
            if (va === null || vb === null) return false;
            if (ua === ub) return close(va, vb);
            const ba = index.toBase(va, ua), bb = index.toBase(vb, ub);
            return !!ba && !!bb && ba[1] === bb[1] && close(ba[0], bb[0]);
        }
    }
    return a === b;
}

function show(v: unknown): string {
    if (isObj(v)) {
        if ("Uuid" in v) return String(v.Uuid);
        if ("value" in v) return `${v.value} ${v.uom ?? ""}`.trim();
    }
    return String(v);
}

export function checkMarkerPick(marker: Obj, xpath: string, ids: MarkerRuleIds): Hit[] {
    const out: Hit[] = [];
    const pu = marker.PositionUncertainty;
    if (!isObj(pu)) return out;
    asList(pu.Component).forEach((comp, i) => {
        if (!isObj(comp)) return;
        const cpath = `${xpath}.PositionUncertainty.Component[${i}]`;
        const dist: Obj = isObj(comp.Distribution) ? comp.Distribution : {};
        const mode = dist.Mode, lo = dist.LowerBound, hi = dist.UpperBound;
        if (ids.bounds) {
            if (isNum(mode)) {
                if (isNum(lo) && lo > mode) out.push([ids.bounds, `${cpath}.Distribution`, `LowerBound ${g(lo)} > Mode ${g(mode)}`]);
                if (isNum(hi) && mode > hi) out.push([ids.bounds, `${cpath}.Distribution`, `Mode ${g(mode)} > UpperBound ${g(hi)}`]);
            } else if (isNum(lo) && isNum(hi) && lo > hi) {
                out.push([ids.bounds, `${cpath}.Distribution`, `LowerBound ${g(lo)} > UpperBound ${g(hi)}`]);
            }
        }
        if (!ids.mode) return;
        const depthAttr = MARKER_DEPTH_BY_DOMAIN[String(comp.Domain ?? "")];
        if (!depthAttr || !isNum(mode)) return;
        const [depth, depthUom] = measure(marker[depthAttr]);
        if (depth === null) {
            out.push([ids.mode, `${cpath}.Distribution.Mode`, `Domain '${comp.Domain}' Mode ${g(mode)} given but the pick has no ${depthAttr}`]);
            return;
        }
        const distUom = dist.Uom;
        if (distUom && depthUom && distUom !== depthUom) {
            out.push([ids.mode, `${cpath}.Distribution.Uom`, `Distribution Uom '${distUom}' != ${depthAttr} uom '${depthUom}'`]);
        }
        if (!close(mode, depth)) {
            out.push([ids.mode, `${cpath}.Distribution.Mode`, `Mode ${g(mode)} != ${depthAttr} ${g(depth)} (Domain '${comp.Domain}')`]);
        }
    });
    return out;
}

export function checkMarkerFrame(frame: Obj, xpath: string, ids: MarkerRuleIds): Hit[] {
    return asList(frame.MarkerEntry).flatMap((m, i) => isObj(m) ? checkMarkerPick(m, `${xpath}.MarkerEntry[${i}]`, ids) : []);
}

export function checkMarkerBoundaries(index: ModelIndex, set: Obj, xpath: string, resolveMarker: (u: string) => Obj | undefined, rid: string): Hit[] {
    const out: Hit[] = [];
    for (const [rowAttr, copies] of Object.entries(PICK_COPIES)) {
        asList(set[rowAttr]).forEach((row, i) => {
            if (!isObj(row)) return;
            for (const c of copies) {
                const pickUuid = refUuid(row[c.dorAttr]);
                if (!pickUuid) continue;
                const pick = resolveMarker(pickUuid);
                if (!isObj(pick)) continue;
                const rv = row[c.rowAttr], pv = pick[c.pickAttr];
                if (rv !== null && rv !== undefined && pv !== null && pv !== undefined && !agree(index, rv, pv)) {
                    out.push([rid, `${xpath}.${rowAttr}[${i}].${c.rowAttr}`,
                        `${rowAttr}.${c.rowAttr} '${show(rv)}' != referenced WellboreMarker.${c.pickAttr} '${show(pv)}' (${c.dorAttr} ${pickUuid})`]);
                }
            }
        });
    }
    return out;
}

function ownerUuid(rowRef: unknown): string | null {
    return isObj(rowRef) && isObj(rowRef.Owner) ? refUuid(rowRef.Owner) : null;
}

function base(index: ModelIndex, node: unknown): [number, string] | null {
    const [val, uom] = measure(node);
    if (val === null) return null;
    if (uom === null) return [val, ""];
    return index.toBase(val, uom);
}

export function checkReferenceAgreement(index: ModelIndex, set: Obj, xpath: string, ids: { owner?: string; ordered?: string }): Hit[] {
    const out: Hit[] = [];
    if (ids.owner) {
        for (const p of OWNER_PAIRS) {
            const scopes: Array<[string, Obj]> = p.rows === null
                ? [[xpath, set]]
                : asList(set[p.rows]).map((r, i) => [`${xpath}.${p.rows}[${i}]`, r] as [string, unknown]).filter((x): x is [string, Obj] => isObj(x[1]));
            for (const [spath, scope] of scopes) {
                const owner = ownerUuid(scope[p.rowRef]), stated = refUuid(scope[p.ownerDor]);
                if (owner && stated && owner !== stated) {
                    out.push([ids.owner, `${spath}.${p.rowRef}.Owner`, `${p.rowRef}.Owner ${owner} != ${p.ownerDor} ${stated}`]);
                }
            }
        }
    }
    if (ids.ordered) {
        for (const q of ORDERED_MEASURES) {
            asList(set[q.rows]).forEach((row, i) => {
                if (!isObj(row)) return;
                const lo = base(index, row[q.lower]), hi = base(index, row[q.upper]);
                if (!lo || !hi) return;
                if (lo[1] !== hi[1]) {
                    out.push([ids.ordered!, `${xpath}.${q.rows}[${i}]`, `${q.lower} '${show(row[q.lower])}' and ${q.upper} '${show(row[q.upper])}' are not comparable quantities`]);
                } else if (lo[0] > hi[0] && !close(lo[0], hi[0])) {
                    out.push([ids.ordered!, `${xpath}.${q.rows}[${i}]`, `${q.lower} '${show(row[q.lower])}' > ${q.upper} '${show(row[q.upper])}'`]);
                }
            });
        }
    }
    return out;
}

export function nestedMarkers(objects: Obj[]): Map<string, Obj> {
    const idx = new Map<string, Obj>();
    for (const o of objects) {
        if (typeOf(o) === "WellboreMarkerFrame") {
            for (const m of asList(o.MarkerEntry)) if (isObj(m) && m.Uuid) idx.set(String(m.Uuid), m);
        }
    }
    return idx;
}

export interface MarkerEngineIds extends MarkerRuleIds { owner?: string; ordered?: string }

/** Every marker rule over the corpus; each caller filters by the rule ids it owns. */
export function checkMarkers(corpus: Corpus, ids: MarkerEngineIds): Finding300[] {
    const objs = corpus.objects.filter(isObj);
    const markers = nestedMarkers(objs);
    const out: Finding300[] = [];
    for (const o of objs) {
        const otype = typeOf(o);
        let hits: Hit[] = [];
        if (otype === "WellboreMarkerFrame") hits = checkMarkerFrame(o, otype, ids);
        else if (otype === "WellboreIntervalSet") {
            hits = [
                ...(ids.boundary ? checkMarkerBoundaries(corpus.index, o, otype, u => markers.get(u), ids.boundary) : []),
                ...checkReferenceAgreement(corpus.index, o, otype, ids),
            ];
        }
        for (const [ruleId, xpath, value] of hits) out.push({ ruleId, objectType: otype, uuid: uuidOf(o), xpath, value });
    }
    return out;
}
