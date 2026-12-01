/**
 * RESQML 3.0.0 bound CRS (D-56) -> OSDU bound-CRS identity.
 *
 * `ProjectedBoundEpsgCrs` (EpsgCode + TransformationEpsgCode) is the RESQML
 * 3.0.0 member of the EML 2.3 `AbstractProjectedCrs` choice. Parsed through the
 * vendored typed codec (XML -> record) and fed to the manifest spatial-info
 * path, it must yield the OSDU `BoundProjected:EPSG::<p>_EPSG::<ct>` id and an
 * early-bound (EBC) persistable reference offline - no CRS catalog / converter
 * needed to state WHICH transformation places the data on WGS 84.
 */
import "jest";
import * as r3 from "../lib/model/resqml3";
import { OSDUContext } from "../lib/jsonTypes/OsduContext";
import { ResqmlWorkProductComponent } from "../lib/jsonTypes/WorkProductComponent";
import { parsePersistableReference, transformationEpsgFromExtraMetadata } from "../lib/common/boundCrs";

const PROJECTED_XML = `<?xml version="1.0" encoding="UTF-8"?>
<eml:ProjectedCrs xmlns:eml="http://www.energistics.org/energyml/data/commonv2" xmlns:resqml="http://www.energistics.org/energyml/data/resqmlv3" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" uuid="015f706d-f5a8-5dab-a874-32a9ac01b7eb" schemaVersion="2.3" uom="m">
  <eml:Citation>
    <eml:Title>ED50 / UTM zone 31N, bound to WGS 84 by EPSG::1612</eml:Title>
    <eml:Originator>Equinor Drogon FMU</eml:Originator>
    <eml:Creation>2026-10-20T12:00:00Z</eml:Creation>
    <eml:Format>Energistics:resqml300-tools:3.0.0/RESQML 3.0.0</eml:Format>
  </eml:Citation>
  <eml:AxisOrder>easting northing</eml:AxisOrder>
  <eml:AbstractProjectedCrs xsi:type="resqml:ProjectedBoundEpsgCrs">
    <resqml:EpsgCode>23031</resqml:EpsgCode>
    <resqml:TransformationEpsgCode>1612</resqml:TransformationEpsgCode>
    <resqml:TargetGeographicEpsgCode>4326</resqml:TargetGeographicEpsgCode>
  </eml:AbstractProjectedCrs>
</eml:ProjectedCrs>
`;

const citation = { $type: "Citation", Title: "t", Originator: "o", Creation: "2026-10-20T12:00:00Z", Format: "f" } as const;

describe("RESQML 3.0.0 ProjectedBoundEpsgCrs -> OSDU bound CRS", () => {
    it("parses the bound projected CRS through the vendored codec byte-identically", () => {
        const obj = r3.fromXml(PROJECTED_XML) as any;
        expect(obj.$type).toBe("ProjectedCrs");
        expect(obj.AbstractProjectedCrs).toEqual({
            $type: "ProjectedBoundEpsgCrs", EpsgCode: 23031, TransformationEpsgCode: 1612, TargetGeographicEpsgCode: 4326,
        });
        expect(r3.toXml(obj)).toBe(PROJECTED_XML);
        expect(r3.toXml(r3.fromJson(r3.toJson(obj)))).toBe(PROJECTED_XML);
    });

    it("emits BoundProjected id + EBC reference from the compound CRS without any catalog", async () => {
        const projected = r3.fromXml(PROJECTED_XML) as any;
        const crs2d: any = {
            $type: "LocalEngineering2dCrs", Uuid: "1ced7e3c-3c0b-5f84-b0aa-3d9f25a4c913", SchemaVersion: "2.3",
            Citation: citation,
            Azimuth: { value: 0, uom: "dega" }, AzimuthReference: "grid north",
            OriginProjectedCoordinate1: 456000, OriginProjectedCoordinate2: 5934000,
            HorizontalAxes: { Direction1: "east", Direction2: "north", Uom: "m", IsTime: false },
            OriginProjectedCrs: { ...projected, Uuid: "b5f9dbd2-dd3a-56ee-9879-6c63cbc5e112" },
        };
        const compound: any = {
            $type: "LocalEngineeringCompoundCrs", Uuid: "0b53e867-83f9-53ee-ad40-2ac975eb1c52", SchemaVersion: "2.3",
            Citation: citation,
            VerticalCrs: { Uuid: "0bebc8ad-9bfd-5312-821f-3c5a4cfa5b92", QualifiedType: "eml23.VerticalCrs", Title: "MSL" },
            OriginVerticalCoordinate: 0, VerticalAxis: { Direction: "down", Uom: "m", IsTime: false },
            LocalEngineering2dCrs: { Uuid: crs2d.Uuid, QualifiedType: "eml23.LocalEngineering2dCrs", Title: "2d", _data: crs2d },
        };
        // typed-codec validation of the hand-assembled records
        expect(r3.toJson(r3.fromJson(r3.toJson(crs2d)))).toEqual(r3.toJson(crs2d));

        const ctx = new OSDUContext("ns", "test");
        const calls: unknown[] = [];
        ctx.findProjectedEPSGCrs = async (p, ct) => { calls.push(["find", p, ct]); return undefined; };
        ctx.convertPointsWGS84 = async (_pts, p, ct) => { calls.push(["convert", p, ct]); return [[2.334503, 53.551147]]; };

        const info = await ResqmlWorkProductComponent.createSpatialInfoFrom2dPoints(
            {} as any, "eml:///dataspace('test')", [[0, 0]], compound, ctx);

        expect(info.FrameOfReferenceCRS.coordinateReferenceSystemID).toBe(
            "ns:reference-data--CoordinateReferenceSystem:BoundProjected:EPSG::23031_EPSG::1612:");
        const ref = JSON.parse(info.FrameOfReferenceCRS.persistableReference);
        expect(ref.type).toBe("EBC");
        expect(parsePersistableReference(info.FrameOfReferenceCRS.persistableReference))
            .toEqual({ epsgProjected: 23031, transformationEpsg: 1612 });
        expect(calls).toEqual([["find", 23031, 1612], ["convert", 23031, 1612]]);
        expect(info.Wgs84Coordinates).toEqual([[2.334503, 53.551147]]);
        const point = (info.SpatialPoint as any).AsIngestedCoordinates.features[0].geometry.coordinates;
        expect(point).toEqual([456000, 5934000]);
    });

    it("keeps modern datums (ProjectedEpsgCrs) on the plain Projected id", async () => {
        const crs2d: any = {
            $type: "LocalEngineering2dCrs", Uuid: "00000000-0000-4000-8000-000000000002", SchemaVersion: "2.3",
            Citation: citation, Azimuth: { value: 0, uom: "dega" }, AzimuthReference: "grid north",
            OriginProjectedCoordinate1: 0, OriginProjectedCoordinate2: 0,
            HorizontalAxes: { Direction1: "east", Direction2: "north", Uom: "m", IsTime: false },
            OriginProjectedCrs: {
                $type: "ProjectedCrs", Uuid: "00000000-0000-4000-8000-000000000003", SchemaVersion: "2.3", Citation: citation,
                AxisOrder: "easting northing", Uom: "m",
                AbstractProjectedCrs: { $type: "ProjectedEpsgCrs", EpsgCode: 25832 },
            },
        };
        const compound: any = {
            $type: "LocalEngineeringCompoundCrs", Uuid: "00000000-0000-4000-8000-000000000001", SchemaVersion: "2.3",
            Citation: citation, OriginVerticalCoordinate: 0, VerticalAxis: { Direction: "down", Uom: "m", IsTime: false },
            LocalEngineering2dCrs: { Uuid: crs2d.Uuid, QualifiedType: "eml23.LocalEngineering2dCrs", Title: "2d", _data: crs2d },
        };
        const ctx = new OSDUContext("ns", "test");
        ctx.findProjectedEPSGCrs = async () => undefined;
        ctx.convertPointsWGS84 = async () => Promise.reject("no catalog");
        const info = await ResqmlWorkProductComponent.createSpatialInfoFrom2dPoints(
            {} as any, "eml:///dataspace('test')", [[0, 0]], compound, ctx);
        expect(info.FrameOfReferenceCRS.coordinateReferenceSystemID).toBe(
            "ns:reference-data--CoordinateReferenceSystem:Projected:EPSG::25832:");
        expect(JSON.parse(info.FrameOfReferenceCRS.persistableReference).type).toBe("LBC");
        expect(transformationEpsgFromExtraMetadata(undefined)).toBeUndefined();
    });
});
