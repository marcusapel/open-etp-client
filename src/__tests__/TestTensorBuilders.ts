// ============================================================================
// N-D tensor property + 3.0.0 WellboreFrame builders, and the WITSML log →
// RESQML frame import route. Pure object-graph tests (no transport); the
// 3.0.0 outputs are run through the shared RuleEngine so the builders and the
// registry (S20–S22 shape rules) stay in lock-step.
// Fixture shape mirrors rddmsmg examples/wells/udar_rh_curtain_a2.json:
// ContinuousProperty Dims [101, 21], lattice "tvd offset" axis start -50 step 5.
// ============================================================================

import "jest";
import {
    buildNdContinuousProperty,
    validateNdSpec,
    defaultChunk,
    axesAsExtraMetadata,
    type NdPropertySpec,
} from "../lib/builders/tensor";
import { buildWellboreFrame, regularStep } from "../lib/builders/wellbore";
import { RuleEngine } from "../lib/validation/RuleEngine";
import { importLogToFrame, regroupArrayCurves, axisFromWitsml } from "../lib/wellbore/logToFrame";
import { WellboreBridge } from "../lib/wellbore/facade";
import type { LasCurve } from "../lib/wellbore/las";

const HDF = "11111111-1111-4111-8111-111111111111";
const FRAME = "22222222-2222-4222-8222-222222222222";
const WELLBORE = "33333333-3333-4333-8333-333333333333";
const TRAJ = "44444444-4444-4444-8444-444444444444";

const NODES = 101;
const OFFSETS = 21;
const md = Array.from({ length: NODES }, (_, i) => 1000 + i * 0.5);
const curtain = Array.from({ length: NODES * OFFSETS }, (_, i) => 1 + (i % OFFSETS) * 0.1);

function curtainSpec(version: NdPropertySpec["version"]): NdPropertySpec {
    return {
        title: "RH_CURTAIN",
        hdfUuid: HDF,
        version,
        supportingRepUuid: FRAME,
        supportingRepType: "obj_WellboreFrameRepresentation",
        kind: "resistivity",
        uom: "ohm.m",
        mnemonic: "RH_CURTAIN",
        dimensions: [NODES, OFFSETS],
        axes: [{ name: "tvd offset", role: "tvd offset", uom: "m", values: { start: -50, step: 5 } }],
        values: curtain,
        nullValue: -999.25,
        indexable: "nodes",
    };
}

const shapeErrors = (engine: RuleEngine, objs: Record<string, unknown>[]) =>
    engine.evaluateJson(objs).filter(e => e.message.startsWith("[S2"));

describe("N-D ContinuousProperty builder (3.0.0)", () => {
    const built = buildNdContinuousProperty(curtainSpec("3.0.0"));
    const obj = built.object as Record<string, any>;

    it("emits a resqml30 JSON object mirroring the UDAR curtain fixture", () => {
        expect(obj.$type).toBe("resqml30.ContinuousProperty");
        expect(obj.Count).toBe(NODES * OFFSETS);
        expect(obj.Mnemonic).toBe("RH_CURTAIN");
        expect(obj.Uom).toBe("ohm.m");
        expect(obj.LogMetadata).toEqual({ NullValue: -999.25 });
        expect(obj.SupportingRepresentation.Uuid).toBe(FRAME);
        expect(obj.SupportingRepresentation.QualifiedType).toBe("resqml30.WellboreFrame");
        const part = obj.ArrayParts[0];
        expect(part.Encoding).toBe("external");
        expect(part.Dimensions).toEqual([NODES, OFFSETS]);
        expect(part.ChunkDimensions).toEqual([1, OFFSETS]);
        expect(part.StorageFormat).toBe("hdf5");
        expect(part.ExternalDataset.Uuid).toBe(HDF);
    });

    it("declares one lattice AxisDefinition per non-element dimension", () => {
        expect(obj.AxisDefinition).toHaveLength(1);
        const ax = obj.AxisDefinition[0];
        expect(ax).toMatchObject({ Order: 1, Count: OFFSETS, Name: "tvd offset", Role: "tvd offset", Uom: "m" });
        expect(ax.Values).toMatchObject({
            Encoding: "lattice",
            Count: OFFSETS,
            StartValue: -50,
            Offsets: [{ Value: 5, Count: OFFSETS - 1 }],
        });
    });

    it("passes the registry shape rules S20–S22", () => {
        expect(shapeErrors(new RuleEngine(), [obj])).toEqual([]);
    });

    it("carries the chunk hint on the bulk array (ETP preferredSubarrayDimensions)", () => {
        expect(built.arrays).toHaveLength(1);
        expect(built.arrays[0].Dimensions).toEqual([NODES, OFFSETS]);
        expect(built.arrays[0].PreferredSubarrayDimensions).toEqual([1, OFFSETS]);
        expect(built.arrays[0].PathInResource).toBe(`/RESQML/${obj.Uuid}/values`);
    });

    it("honours an explicit chunk shape", () => {
        const b = buildNdContinuousProperty({ ...curtainSpec("3.0.0"), chunkDimensions: [NODES, OFFSETS] });
        expect((b.object as any).ArrayParts[0].ChunkDimensions).toEqual([NODES, OFFSETS]);
    });
});

// Rank-4 raw acquisition tensor shared verbatim with the py/c++ parity tests
// (rddmsmg examples/wells/udar_raw_phase_a2.json): Dims [station, spacing,
// frequency, azimuth] = [101, 3, 4, 12]; spacing+frequency inline axes, azimuth
// lattice start 0 step 30.
describe("N-D ContinuousProperty builder (UDAR raw phase, rank-4)", () => {
    const RAW_DIMS = [NODES, 3, 4, 12] as const;
    const total = RAW_DIMS.reduce((a, b) => a * b, 1);
    const built = buildNdContinuousProperty({
        title: "RAW_PS",
        hdfUuid: HDF,
        version: "3.0.0",
        supportingRepUuid: FRAME,
        supportingRepType: "obj_WellboreFrameRepresentation",
        kind: "phase shift",
        uom: "dega",
        mnemonic: "RAW_PS",
        dimensions: [...RAW_DIMS],
        axes: [
            { name: "transmitter spacing", role: "transmitter spacing", uom: "m", values: [20, 40, 80] },
            { name: "frequency", role: "frequency", uom: "Hz", values: [2000, 6000, 12000, 24000] },
            { name: "azimuth", role: "azimuth", uom: "dega", values: { start: 0, step: 30 } },
        ],
        values: Array.from({ length: total }, (_, i) => 1 + (i % 360) * 0.01),
        indexable: "nodes",
    });
    const obj = built.object as Record<string, any>;

    it("emits the rank-4 shape with per-dimension chunking", () => {
        expect(obj.Count).toBe(total);
        expect(obj.ArrayParts[0].Dimensions).toEqual([NODES, 3, 4, 12]);
        expect(obj.ArrayParts[0].ChunkDimensions).toEqual([1, 3, 4, 12]);
    });

    it("declares three ordered axes (inline, inline, lattice)", () => {
        expect(obj.AxisDefinition.map((a: any) => a.Order)).toEqual([1, 2, 3]);
        expect(obj.AxisDefinition.map((a: any) => a.Count)).toEqual([3, 4, 12]);
        expect(obj.AxisDefinition[0].Values.Encoding).toBe("inline");
        expect(obj.AxisDefinition[2].Values.Encoding).toBe("lattice");
    });

    it("passes the registry shape rules S20–S22", () => {
        expect(shapeErrors(new RuleEngine(), [obj])).toEqual([]);
    });
});

describe("N-D ContinuousProperty builder (2.x degradation)", () => {
    const built = buildNdContinuousProperty(curtainSpec("2.0.1"));
    const obj = built.object as Record<string, any>;

    it("keeps the 2.x Count semantics (values per indexable element)", () => {
        expect(obj.$type).toBe("resqml20.obj_ContinuousProperty");
        expect(obj.Count).toBe(OFFSETS);
    });

    it("renders the axes as ExtraMetadata and keeps the chunk hint", () => {
        const em = obj.ExtraMetadata as { Name: string; Value: string }[];
        const byName = Object.fromEntries(em.map(e => [e.Name, e.Value]));
        expect(byName["mnemonic"] ?? byName["Mnemonic"]).toBe("RH_CURTAIN");
        expect(byName["axis.rank"]).toBe("2");
        expect(byName["axis.1.count"]).toBe(String(OFFSETS));
        expect(byName["axis.1.role"]).toBe("tvd offset");
        expect(byName["axis.1.values"]).toBe("lattice:-50:5");
        expect(built.arrays[0].PreferredSubarrayDimensions).toEqual([1, OFFSETS]);
    });

    it("adds no axis metadata for scalar curves", () => {
        expect(axesAsExtraMetadata([], [NODES])).toEqual([]);
    });
});

describe("validateNdSpec", () => {
    it("rejects S20 (axis count != rank-1)", () => {
        const errs = validateNdSpec({ ...curtainSpec("3.0.0"), axes: [] });
        expect(errs.some(e => e.startsWith("S20"))).toBe(true);
    });

    it("rejects S21 (inline axis values != extent)", () => {
        const errs = validateNdSpec({ ...curtainSpec("3.0.0"), axes: [{ values: [1, 2, 3] }] });
        expect(errs.some(e => e.startsWith("S21"))).toBe(true);
    });

    it("rejects a payload that does not fill the dimensions", () => {
        const errs = validateNdSpec({ ...curtainSpec("3.0.0"), values: [1, 2] });
        expect(errs.some(e => /product\(dimensions\)/.test(e))).toBe(true);
    });

    it("rejects a chunk outside the array", () => {
        const errs = validateNdSpec({ ...curtainSpec("3.0.0"), chunkDimensions: [1, OFFSETS + 1] });
        expect(errs.some(e => /chunkDimensions/.test(e))).toBe(true);
    });

    it("defaults the chunk to one element slab", () => {
        expect(defaultChunk([101, 12, 4])).toEqual([1, 12, 4]);
    });
});

describe("WellboreFrame builder (3.0.0)", () => {
    const frame = buildWellboreFrame({
        uuid: FRAME,
        title: "A-2 UDAR frame",
        hdfUuid: HDF,
        version: "3.0.0",
        trajectoryUuid: TRAJ,
        wellboreUuid: WELLBORE,
        nodeMd: md,
        mdUom: "m",
        witsmlLog: { uuid: "55555555-5555-4555-8555-555555555555", title: "UDAR log" },
        growing: true,
    });
    const obj = frame.object as Record<string, any>;

    it("emits frame + MD reference channel as separate parts", () => {
        expect(obj.$type).toBe("resqml30.WellboreFrame");
        expect(frame.parts).toHaveLength(2);
        expect(frame.referenceChannel).toBeDefined();
        expect(obj.ReferenceChannel.Uuid).toBe(frame.referenceChannel!.object.Uuid);
        expect(obj.Feature.Uuid).toBe(WELLBORE);
        expect(obj.Feature.QualifiedType).toBe("resqml30.WellboreFeature");
        expect(obj.NodeCount).toBe(NODES);
        expect(obj.MinMd).toEqual({ value: md[0], uom: "m" });
        expect(obj.MaxMd).toEqual({ value: md[NODES - 1], uom: "m" });
        expect(obj.SamplingInterval).toEqual({ value: 0.5, uom: "m" });
        expect(obj.IndexKind).toBe("measured depth");
        expect(obj.GrowingObject).toMatchObject({ IsActive: true });
        expect(obj.WitsmlLog).toMatchObject({ Standard: "witsml", QualifiedType: "witsml21.Log", Fidelity: "referenced" });
        // 3.0.0 keeps the trajectory the frame is sampled along (folded 2.x type).
        expect(obj.Trajectory).toMatchObject({ Uuid: TRAJ, QualifiedType: "resqml30.WellboreTrajectory" });
    });

    it("stores a regular MD as a lattice part (no bulk array)", () => {
        const mdObj = frame.referenceChannel!.object as Record<string, any>;
        expect(mdObj.$type).toBe("resqml30.ContinuousProperty");
        expect(mdObj.Mnemonic).toBe("MD");
        // Carrier facts come from the array profile role WellboreFrame.md.
        expect(mdObj.ArrayRole).toBe("md");
        expect(mdObj.IndexableElement).toBe("nodes");
        expect(mdObj.IsPrimaryGeometry).toBeUndefined();
        expect(mdObj.ArrayParts[0]).toMatchObject({ Encoding: "lattice", StartValue: md[0], Count: NODES });
        expect(frame.referenceChannel!.arrays).toHaveLength(0);
    });

    it("passes the registry shape rules", () => {
        expect(shapeErrors(new RuleEngine(), frame.parts.map(p => p.object as Record<string, unknown>))).toEqual([]);
    });

    it("detects regular vs irregular sampling", () => {
        expect(regularStep(md)).toBeCloseTo(0.5);
        expect(regularStep([0, 1, 3])).toBeUndefined();
    });

    it("2.x build keeps a single part (backwards compatible)", () => {
        const f2 = buildWellboreFrame({ uuid: FRAME, title: "f", hdfUuid: HDF, trajectoryUuid: TRAJ, nodeMd: md });
        expect(f2.parts).toEqual([{ object: f2.object, arrays: f2.arrays }]);
        expect(f2.object.$type).toBe("resqml20.obj_WellboreFrameRepresentation");
    });
});

describe("importLogToFrame (WITSML log → RESQML frame)", () => {
    const gr = md.map((_, i) => 50 + (i % 7));

    it("3.0.0: frame + MD channel + scalar + tensor channel, all rule-clean", () => {
        const res = importLogToFrame({
            version: "3.0.0",
            hdfUuid: HDF,
            nodeMd: md,
            mdUom: "m",
            wellboreUuid: WELLBORE,
            witsmlLog: { uuid: "55555555-5555-4555-8555-555555555555" },
            newFrameUuid: FRAME,
            channels: [
                { mnemonic: "GR", kind: "gamma ray", uom: "gAPI", values: gr },
                {
                    mnemonic: "RH_CURTAIN",
                    kind: "resistivity",
                    uom: "ohm.m",
                    values: curtain,
                    dimensions: [NODES, OFFSETS],
                    axes: [axisFromWitsml({ AxisCount: OFFSETS, AxisName: "tvd offset", AxisStart: -50, AxisSpacing: 5, AxisUom: "m" })],
                },
            ],
        });
        expect(res.frameUuid).toBe(FRAME);
        expect(res.referenceChannelUuid).toBeDefined();
        expect(res.propertyUuids).toHaveLength(2);
        expect(res.parts.map(p => p.object.$type)).toEqual([
            "resqml30.WellboreFrame",
            "resqml30.ContinuousProperty",
            "resqml30.ContinuousProperty",
            "resqml30.ContinuousProperty",
        ]);
        const tensor = res.parts[3].object as Record<string, any>;
        expect(tensor.AxisDefinition[0].Values.StartValue).toBe(-50);
        expect(res.parts[3].arrays[0].PreferredSubarrayDimensions).toEqual([1, OFFSETS]);
        const scalar = res.parts[2].object as Record<string, any>;
        expect(scalar.AxisDefinition).toBeUndefined();
        expect(shapeErrors(new RuleEngine(), res.parts.map(p => p.object as Record<string, unknown>))).toEqual([]);
    });

    it("2.x: requires a trajectory and keeps XML-line types", () => {
        expect(() => importLogToFrame({ hdfUuid: HDF, nodeMd: md, channels: [] })).toThrow(/trajectoryUuid/);
        const res = importLogToFrame({
            hdfUuid: HDF,
            nodeMd: md,
            trajectoryUuid: TRAJ,
            channels: [{ mnemonic: "GR", kind: "gamma ray", uom: "gAPI", values: gr }],
        });
        expect(res.parts.map(p => p.object.$type)).toEqual([
            "resqml20.obj_WellboreFrameRepresentation",
            "resqml20.obj_ContinuousProperty",
        ]);
        expect(res.referenceChannelUuid).toBeUndefined();
    });

    it("rejects a channel whose row count disagrees with the frame", () => {
        expect(() =>
            importLogToFrame({
                version: "3.0.0",
                hdfUuid: HDF,
                nodeMd: md,
                channels: [{ mnemonic: "GR", kind: "gamma ray", uom: "gAPI", values: [1, 2, 3] }],
            }),
        ).toThrow(/rows/);
    });
});

describe("regroupArrayCurves (DLIS MNEM[k] columns → tensor channel)", () => {
    const rows = 4;
    const col = (k: number): LasCurve => ({
        mnemonic: `RAW[${k}]`,
        unit: "ohm.m",
        description: "",
        data: Array.from({ length: rows }, (_, r) => r * 10 + k),
    });
    const curves: LasCurve[] = [
        { mnemonic: "GR", unit: "gAPI", description: "", data: [1, 2, 3, 4] },
        col(0), col(1), col(2), col(3), col(4), col(5),
    ];

    it("interleaves columns row-major using the DLIS DIMENSION shape", () => {
        const chans = regroupArrayCurves(curves, () => "resistivity", { RAW: [2, 3] });
        expect(chans.map(c => c.mnemonic)).toEqual(["GR", "RAW"]);
        const raw = chans[1];
        expect(raw.dimensions).toEqual([rows, 2, 3]);
        expect(raw.axes).toHaveLength(2);
        expect(raw.axes![0].role).toBe("component");
        expect(raw.values.slice(0, 6)).toEqual([0, 1, 2, 3, 4, 5]);
        expect(raw.values.slice(6, 12)).toEqual([10, 11, 12, 13, 14, 15]);
        expect(chans[0].dimensions).toBeUndefined();
    });

    it("defaults the shape to the column count", () => {
        const chans = regroupArrayCurves(curves, () => "x");
        expect(chans[1].dimensions).toEqual([rows, 6]);
    });

    it("rejects a shape that does not match the column count", () => {
        expect(() => regroupArrayCurves(curves, () => "x", { RAW: [4] })).toThrow(/do not fill shape/);
    });
});

describe("WellboreBridge.frameFromImportedLog", () => {
    const las = [
        "~V", " VERS. 2.0:", " WRAP. NO:",
        "~W", " STRT.M 1000.0:", " STOP.M 1001.0:", " STEP.M 0.5:", " NULL. -999.25:", " WELL. A-2:",
        "~C", " DEPT.M :", " GR.GAPI :",
        "~A", "1000.0 50", "1000.5 51", "1001.0 52",
    ].join("\n");

    it("frames an imported LAS end-to-end on 3.0.0 with WitsmlLog back-link", () => {
        const b = new WellboreBridge({ hdfUuid: HDF, version: "3.0.0" });
        const { channelSetUuid } = b.importLas(las);
        const res = b.frameFromImportedLog(channelSetUuid, { kindOf: () => "gamma ray", wellboreUuid: WELLBORE });
        const frame = res.parts[0].object as Record<string, any>;
        expect(frame.$type).toBe("resqml30.WellboreFrame");
        expect(frame.WitsmlLog.Uuid).toBe(channelSetUuid);
        expect(frame.NodeCount).toBe(3);
        expect(res.propertyUuids).toHaveLength(1);
        const payload = b.build();
        expect(payload.resqml.objects.map(o => o.$type)).toEqual(res.parts.map(p => p.object.$type));
        expect(payload.witsml.objects.some(o => o.$type === "witsml21.ChannelSet")).toBe(true);
    });

    it("throws for an unknown channel set", () => {
        const b = new WellboreBridge({ hdfUuid: HDF });
        expect(() => b.frameFromImportedLog("nope", { kindOf: () => "x" })).toThrow(/No imported log/);
    });
});
