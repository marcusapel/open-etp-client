/**
 * RESQML 3.0.0 JSON rule evaluation: registry handlers S20/S21/S22
 * (AxisDefinition <-> ArrayParts.Dimensions tensor shape).
 *
 * The fixtures and expected rule-id sets are IDENTICAL to the Python suite
 * `tools/resqml_converter/tests/test_rule_registry_binding.py` (S20-S22 block)
 * and the open-etp-server C++ `run_test_common_resqml`, so the three engines are
 * proven to agree on the shared algorithm.
 */

import { canonicalRuleId } from "../lib/validation/ruleIds";
import { RuleEngine, JsonView, XmlView, HANDLERS } from "../lib/validation/RuleEngine";
import registry from "../lib/validation/resqml_rules.json";

function tensor(dims: number[], axes: Array<[number, number]>, type = "ContinuousProperty") {
    return {
        $type: type,
        Uuid: "33333333-3333-4333-8333-333333333333",
        Count: 1,
        IndexableElement: "nodes",
        ArrayParts: [{ Encoding: "external", ElementType: "double", Dimensions: dims, PathInResource: "/RESQML/p/values" }],
        AxisDefinition: axes.map(([o, c]) => ({ Order: o, Count: c, Name: `axis${o}` })),
    };
}

// legacy codes are registry aliases; findings carry the canonical id
const [S07, S20, S21, S22, IC01] = ["S07", "S20", "S21", "S22", "IC01"].map(canonicalRuleId);

const engine = new RuleEngine();
const ids = (objs: any[]) =>
    engine.evaluateJson(objs)
        .map(e => /^\[([^\]]+)\]/.exec(e.message)?.[1])
        .filter((id): id is string => id === S20 || id === S21 || id === S22)
        .sort();

describe("RuleEngine: AxisDefinition tensor rules (S20-S22) on 3.0.0 JSON", () => {
    it("binds every axis_definition_* handler declared in the registry", () => {
        const declared = (registry as any).rules
            .filter((r: any) => typeof r.handler === "string" && r.handler.startsWith("axis_definition_"))
            .map((r: any) => r.handler);
        expect(declared.sort()).toEqual(Object.keys(HANDLERS).sort());
    });

    it("binds every registry handler (per-view, corpus engine or package layer)", () => {
        expect(engine.unboundHandlers()).toEqual([]);
    });

    it("scalar-per-element property passes", () => {
        expect(ids([tensor([1200], [])])).toEqual([]);
    });

    it("rank-4 azimuthal-resistivity tensor with consistent axes passes", () => {
        expect(ids([tensor([1200, 4, 2, 32], [[1, 4], [2, 2], [3, 32]])])).toEqual([]);
    });

    it("permuted but consistent Order passes", () => {
        expect(ids([tensor([1200, 4, 2], [[2, 2], [1, 4]])])).toEqual([]);
    });

    it("S20: missing axis fails without cascade", () => {
        expect(ids([tensor([1200, 4, 2], [[1, 4]])])).toEqual([S20]);
    });

    it("S20: rank-1 array with an axis fails", () => {
        expect(ids([tensor([1200], [[1, 4]])])).toEqual([S20]);
    });

    it("S21: extent mismatch fails with the offending axis in the message", () => {
        const errs = engine.evaluateJson([tensor([1200, 4, 2], [[1, 4], [2, 3]])])
            .filter(e => [S20, S21, S22].some(id => e.message.startsWith(`[${id}]`)));
        expect(errs.map(e => e.message)).toEqual([
            expect.stringMatching(new RegExp(`^\\[${S21}\\] .*axis Order=2 Count=3 vs ArrayParts\\[0\\]\\.Dimensions\\[2\\]=2`)),
        ]);
        expect(errs[0].severity).toBe("error");
        expect(errs[0].object_type).toBe("ContinuousProperty");
    });

    it("S22: duplicate Order fails", () => {
        expect(ids([tensor([1200, 4, 4], [[1, 4], [1, 4]])])).toContain(S22);
    });

    it("S22: non-contiguous Order fails", () => {
        expect(ids([tensor([1200, 4, 2], [[1, 4], [3, 2]])])).toEqual([S22]);
    });

    it("applies to every Property subtype and not to representations", () => {
        expect(ids([tensor([10, 2], [], "DiscreteProperty")])).toEqual([S20]);
        expect(ids([tensor([10, 2], [], "Grid3d")])).toEqual([]);
    });

    it("declarative rules evaluate on the JSON view too (S07 Count > 0)", () => {
        const o = { ...tensor([10], []), Count: 0 };
        const msgs = engine.evaluateJson([o]).map(e => e.message);
        expect(msgs).toEqual(expect.arrayContaining([expect.stringContaining(`[${S07}]`)]));
    });

    it("JsonView resolves dotted paths, repeated ints and DOR uuids", () => {
        const v = new JsonView({
            $type: "ContinuousProperty", Uuid: "u", Count: 3,
            SupportingRepresentation: { Uuid: "abc" },
            ArrayParts: [{ Dimensions: [5, 6] }],
            Ijk: { Ni: 7 },
        });
        expect(v.fieldText("Ijk.Ni")).toBe("7");
        expect(v.blocks("ArrayParts")[0].fieldInts("Dimensions")).toEqual([5, 6]);
        expect(v.refUuid("SupportingRepresentation")).toBe("abc");
        expect(v.has("Missing")).toBe(false);
    });
});

describe("RuleEngine: applies_to.lines scopes a rule to a RESQML line", () => {
    const ic01 = (errs: { message: string }[]) => errs.filter(e => e.message.startsWith(`[${IC01}]`));
    const UUID = "7d426d28-06eb-47b7-8b67-bbe94339384c";

    it("IC01 is declared for the native 3.0.0 line only", () => {
        const rule = (registry as any).rules.find((r: any) => r.id === IC01);
        expect(rule.applies_to.lines).toEqual(["3.0.0"]);
    });

    it("skips a 2.0.1 rank interpretation whose <Unit> is a DOR, not a reading row", () => {
        const xml =
            `<resqml2:obj_StratigraphicColumnRankInterpretation schemaVersion="2.0" uuid="${UUID}" ` +
            `xmlns:resqml2="http://www.energistics.org/energyml/data/resqmlv2">` +
            `<resqml2:StratigraphicUnits><resqml2:Index>0</resqml2:Index>` +
            `<resqml2:Unit><eml:UUID xmlns:eml="x">11111111-1111-4111-8111-111111111111</eml:UUID></resqml2:Unit>` +
            `</resqml2:StratigraphicUnits></resqml2:obj_StratigraphicColumnRankInterpretation>`;
        const view = new XmlView(xml, UUID, "StratigraphicColumnRankInterpretation", (registry as any).lineage);
        expect(view.canonicalType).toBe("ModelInterpretation");
        expect(view.line).toBe("2.0.1");
        expect(ic01(engine.evaluateViews([view]))).toEqual([]);
    });

    it("fires on a 3.0.0 ModelInterpretation reading row without Feature", () => {
        const o = { $type: "ModelInterpretation", Uuid: UUID, Kind: "stratigraphic", Unit: [{ Uuid: "u1" }] };
        expect(ic01(engine.evaluateJson([o]))).toHaveLength(1);
    });
});
