// ============================================================================
// Offline unit test of the generated RESQML 3.0.0 typed codecs
// (src/lib/model/resqml3/{model,codec,runtime}.ts, vendored from rddmsmg
// energistics/resqml/3.0.0 via tools/sync_to_etpserver.py). The canonical
// wire forms are pinned cross-language by the conformance gate in rddmsmg
// (tools/sdkgen/conformance.py); this test only proves the vendored copy is
// wired into the client build: typed construction, XML <-> JSON identity and
// strictness on unknown content.
// ============================================================================

import "jest";
import * as r3 from "../lib/model/resqml3";

const XML = `<?xml version="1.0" encoding="UTF-8"?>
<resqml:RockVolumeFeature xmlns:eml="http://www.energistics.org/energyml/data/commonv2" xmlns:resqml="http://www.energistics.org/energyml/data/resqmlv3" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" uuid="fd91ba19-b89d-4df9-87fb-b05b5fe428b2" schemaVersion="${r3.SCHEMA_VERSION.resqml}">
  <eml:Citation>
    <eml:Title>Volantis Gp reservoir rock volume</eml:Title>
    <eml:Originator>Equinor Drogon FMU</eml:Originator>
    <eml:Creation>2026-11-20T12:00:00Z</eml:Creation>
    <eml:Format>RDDMS:3.0.0-example</eml:Format>
  </eml:Citation>
</resqml:RockVolumeFeature>
`;

describe("RESQML 3.0.0 typed codecs (vendored SDK)", () => {
    it("parses canonical XML into the typed record and back byte-identically", () => {
        const obj = r3.fromXml(XML);
        expect(obj.$type).toBe("RockVolumeFeature");
        const feature = obj as r3.RockVolumeFeature;
        expect(feature.Uuid).toBe("fd91ba19-b89d-4df9-87fb-b05b5fe428b2");
        expect(feature.Citation?.Title).toBe("Volantis Gp reservoir rock volume");
        expect(r3.toXml(obj)).toBe(XML);
    });

    it("round-trips through $type-JSON with the tag first", () => {
        const obj = r3.fromXml(XML);
        const text = r3.dumpsJson(obj);
        expect(text.startsWith('{\n  "$type": "RockVolumeFeature",')).toBe(true);
        expect(r3.toXml(r3.loadsJson(text))).toBe(XML);
    });

    it("forces the model schemaVersion on the root and rejects unknown content", () => {
        const feature: r3.RockVolumeFeature = {
            $type: "RockVolumeFeature",
            Uuid: "00000000-0000-4000-8000-000000000001",
            SchemaVersion: "2.2",
            Citation: { $type: "Citation", Title: "t", Originator: "o", Creation: "2026-01-01T00:00:00Z", Format: "f" },
        };
        expect(r3.toXml(feature)).toContain(`schemaVersion="${r3.SCHEMA_VERSION.resqml}"`);
        expect(() => r3.fromXml(XML.replace("</eml:Citation>", "</eml:Citation><resqml:Bogus/>"))).toThrow(r3.CodecError);
        expect(() => r3.fromJson({ $type: "NoSuchType" })).toThrow(r3.CodecError);
        expect(r3.RESQML_VERSION).toBe("3.0.0");
    });
});
