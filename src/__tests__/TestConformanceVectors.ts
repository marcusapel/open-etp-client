/**
 * Conformance vectors (vendored from rddmsmg
 * `energistics/resqml/3.0.0/tests/conformance/vectors`, synced by
 * `tools/sync_to_etpserver.py`): per registry rule a witness that must NOT
 * fire the rule (`pass`) and one that MUST (`fail`). Mirrors the Python
 * runner `tests/conformance/run_vectors.py`, so both validators are held to
 * the same contract.
 *
 *   objects kind - `pass.json` / `fail.json` 3.0.0 `$type` dicts, optional
 *                  `sidecar.yaml` datasets -> `validateJsonObjects`
 *   package kind - `pass/` / `fail/` 2.0.1 EPC parts (zipped here,
 *                  `__raw__` = the file bytes verbatim) -> `validateEpc`
 */
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import AdmZip from "adm-zip";
import * as yaml from "js-yaml";

import { ValidationCategory, ValidationReport, validateEpc, validateJsonObjects, validateObjects } from "../lib/validation/ResqmlValidator";
import { memorySidecar } from "../lib/validation/rules300/common";
import { NAMESPACES, fromJson, fromXml, toJson } from "../lib/model/resqml3/codec";
import { parseXml, writeXml } from "../lib/model/resqml3/runtime";

const VECTORS = path.join(__dirname, "fixtures", "conformance", "vectors");

interface Manifest {
    rule: string;
    kind: "objects" | "package";
    version?: string;
    expect: { pass: string[]; fail: string[] };
}

const ruleDirs = fs.readdirSync(VECTORS).filter(d => fs.existsSync(path.join(VECTORS, d, "vector.yaml"))).sort();

function readSidecar(dir: string) {
    const p = path.join(dir, "sidecar.yaml");
    if (!fs.existsSync(p)) return undefined;
    const spec = yaml.load(fs.readFileSync(p, "utf-8")) as { datasets?: Record<string, number[]> };
    return memorySidecar(spec?.datasets ?? {});
}

/** Zip the parts of `src` (`[Content_Types].xml` first, like the Python runner). */
function buildEpc(src: string, dest: string): void {
    const raw = path.join(src, "__raw__");
    if (fs.existsSync(raw)) {
        fs.copyFileSync(raw, dest);
        return;
    }
    const files: string[] = [];
    const walk = (d: string) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const p = path.join(d, e.name);
            if (e.isDirectory()) walk(p); else files.push(p);
        }
    };
    walk(src);
    files.sort((a, b) => {
        const ka = path.basename(a) !== "[Content_Types].xml" ? 1 : 0;
        const kb = path.basename(b) !== "[Content_Types].xml" ? 1 : 0;
        return ka - kb || a.localeCompare(b);
    });
    const zip = new AdmZip();
    for (const f of files) zip.addFile(path.relative(src, f), fs.readFileSync(f));
    zip.writeZip(dest);
}

function run(dir: string, man: Manifest, witness: "pass" | "fail"): ValidationReport {
    const sidecar = readSidecar(dir);
    if (man.kind === "objects") {
        const objects = JSON.parse(fs.readFileSync(path.join(dir, `${witness}.json`), "utf-8"));
        return validateJsonObjects(objects, { sidecar });
    }
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `vec-${man.rule}-`));
    try {
        const epc = path.join(tmp, `${witness}.epc`);
        buildEpc(path.join(dir, witness), epc);
        return validateEpc(epc, { sidecar, skip_hdf5: sidecar === undefined });
    } finally {
        fs.rmSync(tmp, { recursive: true, force: true });
    }
}

/** The XML twin's `<ConformanceVector>` wrapper split into one document per data object. */
function xmlTwinDocuments(dir: string, witness: "pass" | "fail"): Array<{ content_type: string; uuid: string; xml: string }> {
    const root = parseXml(fs.readFileSync(path.join(dir, `${witness}.xml`)));
    return root.children.map(el => ({
        content_type: `application/x-resqml+xml;version=3.0;type=${el.name}`,
        uuid: el.get("uuid") ?? "",
        xml: writeXml(el, NAMESPACES),
    }));
}

describe("conformance vectors", () => {
    test("every registry vector directory is vendored", () => {
        expect(ruleDirs.length).toBeGreaterThan(0);
    });

    describe.each(ruleDirs)("%s", rule => {
        const dir = path.join(VECTORS, rule);
        const man = yaml.load(fs.readFileSync(path.join(dir, "vector.yaml"), "utf-8")) as Manifest;

        test("manifest names its directory", () => {
            expect(man.rule).toBe(rule);
            expect(["objects", "package"]).toContain(man.kind);
        });

        test("pass witness does not fire the rule", () => {
            const report = run(dir, man, "pass");
            const mine = report.errors.filter(e => e.rule_id === rule).map(e => e.message);
            expect(mine).toEqual([]);
        });

        test("fail witness fires the rule", () => {
            const report = run(dir, man, "fail");
            const fired = report.errors.filter(e => e.rule_id === rule);
            expect(fired.length).toBeGreaterThan(0);
        });

        if (man.kind === "objects") {
            test("XML twin through validateObjects agrees", () => {
                const sidecar = readSidecar(dir);
                const report = (w: "pass" | "fail") => validateObjects(xmlTwinDocuments(dir, w), { sidecar });
                expect(report("pass").errors.some(e => e.rule_id === rule)).toBe(false);

                // The XML twin is the canonical serialisation of fail.json. It
                // carries the defect unless (a) the typed codec rejects the
                // document (schema-invalid witness -> reported as a schema
                // error, the rule is not reachable), or (b) canonicalisation
                // normalised the defect away (e.g. schemaVersion is always the
                // model's) - then the twin is a conformant document.
                const failReport = report("fail");
                const docs = xmlTwinDocuments(dir, "fail");
                let decoded: unknown[] | null;
                try {
                    decoded = docs.map(d => toJson(fromXml(d.xml)));
                } catch {
                    decoded = null;
                }
                if (decoded === null) {
                    expect(failReport.errors.some(e => e.category === ValidationCategory.XSD_SCHEMA)).toBe(true);
                    return;
                }
                const expected = JSON.parse(fs.readFileSync(path.join(dir, "fail.json"), "utf-8"));
                const carriesDefect = JSON.stringify(decoded) === JSON.stringify(expected.map((o: unknown) => toJson(fromJson(o))));
                if (carriesDefect) expect(failReport.errors.some(e => e.rule_id === rule)).toBe(true);
            });
        }
    });
});
