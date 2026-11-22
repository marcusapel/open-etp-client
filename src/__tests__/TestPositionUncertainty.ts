// ============================================================================
// RESQML 3.0.0 Pozo-style positional-uncertainty facet.
// Pure object-graph builder tests — no server, no transport.
// Reference shape: energistics/resqml/3.0.0/examples/marker_position_uncertainty.json
// ============================================================================

import "jest";
import {
    buildPointGeometryProperty,
    validatePositionUncertainty,
    type PositionUncertainty,
} from "../../sdk";

/** The canonical multi-domain (TVD + MD) asymmetric Pozo prognosis. */
const canonical: PositionUncertainty = {
    Component: [
        {
            Domain: "true vertical depth",
            ConfidenceInterval: 95.0,
            Distribution: {
                Family: "triangular",
                Uom: "m",
                Mode: 2110.0,
                LowerBound: 2095.0,
                UpperBound: 2140.0,
                Percentile: [
                    { Probability: 0.05, Value: 2098.0, Uom: "m" },
                    { Probability: 0.5, Value: 2110.0, Uom: "m" },
                    { Probability: 0.95, Value: 2136.0, Uom: "m" },
                ],
            },
        },
        {
            Domain: "measured depth",
            ConfidenceInterval: 95.0,
            Distribution: {
                Family: "triangular",
                Uom: "m",
                Mode: 2453.0,
                LowerBound: 2440.0,
                UpperBound: 2475.0,
                Percentile: [
                    { Probability: 0.05, Value: 2442.0, Uom: "m" },
                    { Probability: 0.95, Value: 2472.0, Uom: "m" },
                ],
            },
        },
    ],
};

describe("RESQML 3.0.0 PositionUncertainty (Pozo facet)", () => {
    it("accepts a valid asymmetric multi-domain prognosis", () => {
        expect(validatePositionUncertainty(canonical)).toEqual([]);
    });

    it("preserves asymmetric bounds (LowerBound != UpperBound around Mode)", () => {
        const tvd = canonical.Component[0].Distribution;
        expect(tvd.Mode! - tvd.LowerBound!).not.toBeCloseTo(tvd.UpperBound! - tvd.Mode!);
    });

    it("rejects an empty component list", () => {
        expect(validatePositionUncertainty({ Component: [] }).length).toBeGreaterThan(0);
    });

    it("rejects duplicate domains", () => {
        const dup: PositionUncertainty = {
            Component: [canonical.Component[0], canonical.Component[0]],
        };
        expect(validatePositionUncertainty(dup).some((e) => /Duplicate/.test(e))).toBe(true);
    });

    it("rejects LowerBound > UpperBound", () => {
        const bad: PositionUncertainty = {
            Component: [
                { Domain: "vertical", Distribution: { Family: "uniform", LowerBound: 10, UpperBound: 5 } },
            ],
        };
        expect(validatePositionUncertainty(bad).some((e) => /exceeds UpperBound/.test(e))).toBe(true);
    });

    it("rejects a non-monotone CDF (percentile values decreasing with probability)", () => {
        const bad: PositionUncertainty = {
            Component: [
                {
                    Domain: "vertical",
                    Distribution: {
                        Family: "empirical",
                        Percentile: [
                            { Probability: 0.1, Value: 100 },
                            { Probability: 0.9, Value: 50 },
                        ],
                    },
                },
            ],
        };
        expect(validatePositionUncertainty(bad).some((e) => /not monotone/.test(e))).toBe(true);
    });

    it("rejects a probability outside [0,1]", () => {
        const bad: PositionUncertainty = {
            Component: [
                { Domain: "vertical", Distribution: { Family: "normal", Percentile: [{ Probability: 1.5, Value: 1 }] } },
            ],
        };
        expect(validatePositionUncertainty(bad).some((e) => /Probability must be/.test(e))).toBe(true);
    });

    it("builds a 3.0.0 PointGeometryProperty carrying the facet", () => {
        const { object } = buildPointGeometryProperty({
            title: "Top Reservoir pick — node geometry with directional position uncertainty",
            supportingRepUuid: "2a1b0c9d-8e7f-4a6b-9c5d-223344556677",
            supportingRepType: "resqml30.Grid2d",
            count: 1,
            positionUncertainty: canonical,
        });
        expect(object.$type).toBe("resqml30.PointGeometryProperty");
        expect(object.SchemaVersion).toBe("3.0");
        expect(object.IndexableElement).toBe("nodes");
        expect(object.Dimension).toBe(3);
        expect(object.IsPrimaryGeometry).toBe(true);
        expect((object.PositionUncertainty as PositionUncertainty).Component).toHaveLength(2);
        // DOR uses the EML 2.3 external-array envelope (QualifiedType + Uuid).
        const dor = object.SupportingRepresentation as Record<string, unknown>;
        expect(dor.QualifiedType).toBe("resqml30.Grid2d");
        expect(dor.Uuid).toBe("2a1b0c9d-8e7f-4a6b-9c5d-223344556677");
    });

    it("throws when building with an invalid facet", () => {
        expect(() =>
            buildPointGeometryProperty({
                title: "bad",
                supportingRepUuid: "x",
                supportingRepType: "resqml30.Grid2d",
                count: 1,
                positionUncertainty: { Component: [] },
            }),
        ).toThrow(/Invalid PositionUncertainty/);
    });
});
