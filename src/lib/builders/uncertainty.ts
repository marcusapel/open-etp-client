/**
 * RESQML 3.0.0 positional-uncertainty builder — the "Pozo-style" facet.
 *
 * In 3.0.0 positional uncertainty is carried as *governed data*, not a fixed
 * p10/p50/p90 enum: a `PositionUncertainty` hangs off `PointGeometryProperty` /
 * `PointsProperty` (and well-marker picks) and holds one component **per depth
 * domain** (measured depth / true vertical depth). Each component carries a
 * `Distribution` (family + bounded parameters) plus explicit cumulative-
 * probability `Percentile` points, so an asymmetric Pozo prognosis
 * (Shallow / Expected / Deep, e.g. mdP05 / P50 / mdP95) round-trips losslessly
 * instead of being squashed into symmetric percentiles.
 *
 * Reference shape: `energistics/resqml/3.0.0/examples/marker_position_uncertainty.json`.
 *
 * Wire conventions are OSDU/Energistics JSON (`$type`, PascalCase keys). The
 * strongly-typed RESQML 3.0.0 bindings in `../model/resqml3` remain the
 * authoritative model; mapping the (camelCase) SDK field names onto these wire
 * keys is deferred — callers build against these wire interfaces today.
 */

import type { DataObject } from "./types";
import { BuiltObject, ResqmlVersion, citation, newUuid, ref, rtype, schemaVersion } from "./core";

/** Depth domain an uncertainty component applies to (RESQML `UncertaintyDomain`). */
export type UncertaintyDomain =
    | "measured depth"
    | "true vertical depth"
    | "vertical"
    | "lateral"
    | "along hole";

/** Parametric distribution family backing an uncertainty component. */
export type DistributionFamily =
    | "triangular"
    | "normal"
    | "lognormal"
    | "uniform"
    | "pert"
    | "empirical";

/**
 * One cumulative-probability point — a governed statistic facet carried as data
 * rather than a fixed enum, so any probability (Pozo mdP05 / mdP95, P50,
 * P16 / P84) round-trips. `Probability` is the cumulative probability in [0, 1].
 */
export interface DistributionPercentile {
    Probability: number;
    Value: number;
    Uom?: string;
}

/** A sampling law (family + bounded parameters) for a single uncertainty component. */
export interface Distribution {
    Family: DistributionFamily;
    Uom?: string;
    /** Most-likely value (triangular / PERT peak; the Pozo 'Expected' case). */
    Mode?: number;
    /** Lower support bound (asymmetric; the Pozo 'Shallow' edge). */
    LowerBound?: number;
    /** Upper support bound (asymmetric; the Pozo 'Deep' edge). */
    UpperBound?: number;
    /** Explicit cumulative-probability points. */
    Percentile?: DistributionPercentile[];
}

/** Positional uncertainty for a single depth domain. */
export interface PositionUncertaintyComponent {
    Domain: UncertaintyDomain;
    /** Central interval (%) the bounds / percentiles represent, e.g. 95. */
    ConfidenceInterval?: number;
    Distribution: Distribution;
}

/** A multi-domain positional-uncertainty facet (one component per depth domain). */
export interface PositionUncertainty {
    Component: PositionUncertaintyComponent[];
}

/** Spec for a 3.0.0 `PointGeometryProperty` carrying optional position uncertainty. */
export interface PointGeometryPropertySpec {
    uuid?: string;
    title: string;
    /** Representation the geometry property is attached to (surface, grid, frame). */
    supportingRepUuid: string;
    supportingRepType: string;
    /** Indexable element the points attach to (default "nodes"). */
    indexable?: "nodes" | "cells" | "columns" | "faces" | "contacts";
    /** Number of points. */
    count: number;
    /** Point dimensionality (default 3). */
    dimension?: number;
    /** Whether this is the primary geometry of the supporting representation. */
    isPrimaryGeometry?: boolean;
    /** The Pozo-style positional uncertainty facet. */
    positionUncertainty?: PositionUncertainty;
    originator?: string;
}

/**
 * Validate a {@link PositionUncertainty} facet. Returns a list of human-readable
 * problems (empty = valid). Kept pure so both the builder and any REST DTO
 * validator can share one set of rules.
 */
export function validatePositionUncertainty(u: PositionUncertainty): string[] {
    const errs: string[] = [];
    if (!u.Component || u.Component.length === 0) {
        errs.push("PositionUncertainty.Component must have at least one entry.");
        return errs;
    }
    const seen = new Set<string>();
    u.Component.forEach((c, i) => {
        if (seen.has(c.Domain)) errs.push(`Duplicate uncertainty Domain "${c.Domain}" (component ${i}).`);
        seen.add(c.Domain);
        if (c.ConfidenceInterval !== undefined && (c.ConfidenceInterval <= 0 || c.ConfidenceInterval > 100)) {
            errs.push(`Component ${i} ConfidenceInterval must be in (0, 100], got ${c.ConfidenceInterval}.`);
        }
        const d = c.Distribution;
        if (!d) {
            errs.push(`Component ${i} is missing its Distribution.`);
            return;
        }
        if (d.LowerBound !== undefined && d.UpperBound !== undefined && d.LowerBound > d.UpperBound) {
            errs.push(`Component ${i} LowerBound (${d.LowerBound}) exceeds UpperBound (${d.UpperBound}).`);
        }
        if (d.Mode !== undefined && d.LowerBound !== undefined && d.Mode < d.LowerBound) {
            errs.push(`Component ${i} Mode (${d.Mode}) is below LowerBound (${d.LowerBound}).`);
        }
        if (d.Mode !== undefined && d.UpperBound !== undefined && d.Mode > d.UpperBound) {
            errs.push(`Component ${i} Mode (${d.Mode}) is above UpperBound (${d.UpperBound}).`);
        }
        (d.Percentile ?? []).forEach((p, j) => {
            if (p.Probability < 0 || p.Probability > 1) {
                errs.push(`Component ${i} Percentile ${j} Probability must be in [0, 1], got ${p.Probability}.`);
            }
        });
        // Cumulative-probability points must be monotone non-decreasing in value
        // as probability increases (a valid CDF), else the band is inconsistent.
        const pts = [...(d.Percentile ?? [])].sort((a, b) => a.Probability - b.Probability);
        for (let k = 1; k < pts.length; k++) {
            if (pts[k].Value < pts[k - 1].Value) {
                errs.push(
                    `Component ${i} percentiles are not monotone: P${pts[k - 1].Probability} value ` +
                        `${pts[k - 1].Value} > P${pts[k].Probability} value ${pts[k].Value}.`,
                );
            }
        }
    });
    return errs;
}

/**
 * Build a RESQML 3.0.0 `PointGeometryProperty` with an optional Pozo-style
 * `PositionUncertainty` facet. 3.0.0-only: the facet does not exist in the 2.x
 * lines, so the version is pinned to "3.0.0".
 */
export function buildPointGeometryProperty(spec: PointGeometryPropertySpec): BuiltObject {
    const v: ResqmlVersion = "3.0.0";
    const uuid = spec.uuid && spec.uuid.length > 0 ? spec.uuid : newUuid();

    if (spec.positionUncertainty) {
        const problems = validatePositionUncertainty(spec.positionUncertainty);
        if (problems.length > 0) {
            throw new Error(`Invalid PositionUncertainty: ${problems.join(" ")}`);
        }
    }

    const object: DataObject = {
        $type: rtype("PointGeometryProperty", v),
        Uuid: uuid,
        SchemaVersion: schemaVersion(v),
        Citation: citation(spec.title, { originator: spec.originator }),
        IndexableElement: spec.indexable ?? "nodes",
        Count: spec.count,
        Dimension: spec.dimension ?? 3,
        IsPrimaryGeometry: spec.isPrimaryGeometry ?? true,
        SupportingRepresentation: ref(spec.supportingRepType, spec.supportingRepUuid, spec.title, v),
    };
    if (spec.positionUncertainty) {
        object.PositionUncertainty = spec.positionUncertainty;
    }

    return { object, arrays: [] };
}
