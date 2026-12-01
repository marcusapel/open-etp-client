/**
 * Bound CRS helpers (RESQML 3.0.0 D-56 counterpart for 2.0.1 / 2.2).
 *
 * OSDU's common CRS identity for a projected CRS on a legacy datum (ED50,
 * NAD27, ...) is the *bound* CRS: `BoundProjected:EPSG::<p>_EPSG::<ct>` with an
 * early-bound (`EBC`) persistable reference = late-bound CRS + `singleCT`.
 * RESQML 3.0.0 carries the CT as `ProjectedBoundEpsgCrs.TransformationEpsgCode`;
 * EML 2.0 / 2.3 have no slot for it, so the client reads / writes it as an
 * `ExtraMetadata` (2.0.1 `NameValuePair`) or `ExtensionNameValue` (2.3) entry
 * named `TransformationEpsgCode` (also accepted with an `osdu:` / `osdu/` /
 * `resqml:` prefix). Ids and references are pure functions of the two codes -
 * no CRS-service lookup is needed to produce them.
 */

/** ExtraMetadata names that carry the datum-transformation EPSG code. */
export const TRANSFORMATION_EPSG_NAME = "TransformationEpsgCode";
const TRANSFORMATION_NAME_RE = /^(?:(?:osdu|resqml)[:/])?TransformationEpsgCode$/;

/**
 * Datum-transformation (CT) EPSG code declared on a RESQML CRS object through
 * its `ExtraMetadata` (2.0.1) / `ExtensionNameValue` (2.3) entries.
 */
export function transformationEpsgFromExtraMetadata(
  entries: { Name?: string; Value?: unknown }[] | undefined
): number | undefined {
  if (!Array.isArray(entries)) return undefined;
  for (const e of entries) {
    if (typeof e?.Name !== "string" || !TRANSFORMATION_NAME_RE.test(e.Name)) continue;
    const raw = typeof e.Value === "object" && e.Value !== null ? (e.Value as any)._ : e.Value;
    const n = Number(raw);
    if (Number.isInteger(n) && n > 0) return n;
  }
  return undefined;
}

/** `Projected:EPSG::<p>` or, with a CT, `BoundProjected:EPSG::<p>_EPSG::<ct>`. */
export function osduProjectedCrsCode(epsgProjected: number, transformationEpsg?: number): string {
  return transformationEpsg !== undefined
    ? `BoundProjected:EPSG::${epsgProjected}_EPSG::${transformationEpsg}`
    : `Projected:EPSG::${epsgProjected}`;
}

/**
 * OSDU persistable reference JSON for the projected CRS: `LBC` when unbound,
 * `EBC` (late-bound CRS + `singleCT`) when a CT is given. Mirrors
 * `resqml_common.crs_view.osdu_persistable_reference` (names are `EPSG:<code>`
 * labels unless a registry name is supplied; the catalog keys on `authCode`).
 */
export function osduPersistableReference(
  epsgProjected: number,
  transformationEpsg?: number,
  projectedName?: string
): string {
  const lbc = {
    authCode: { auth: "EPSG", code: String(epsgProjected) },
    name: projectedName ?? `EPSG:${epsgProjected}`,
    type: "LBC",
    ver: "PE_10_9_1"
  };
  if (transformationEpsg === undefined) return JSON.stringify(lbc);
  return JSON.stringify({
    lateBoundCRS: lbc,
    singleCT: {
      authCode: { auth: "EPSG", code: String(transformationEpsg) },
      name: `EPSG:${transformationEpsg}`,
      type: "ST",
      ver: "PE_10_9_1"
    },
    type: "EBC",
    ver: "PE_10_9_1"
  });
}

/**
 * `(projected, ct)` parsed back from an OSDU CoordinateReferenceSystemID
 * (`Projected:EPSG::<p>` / `BoundProjected:EPSG::<p>_EPSG::<ct>`, with or
 * without record prefix and trailing colon).
 */
export function parseOsduCrsId(
  id: string | undefined
): { epsgProjected?: number; transformationEpsg?: number } {
  if (!id) return {};
  const bound = /BoundProjected:EPSG::(\d+)_EPSG::(\d+)/.exec(id);
  if (bound) return { epsgProjected: Number(bound[1]), transformationEpsg: Number(bound[2]) };
  const plain = /(?<![A-Za-z])Projected:EPSG::(\d+)/.exec(id);
  return plain ? { epsgProjected: Number(plain[1]) } : {};
}

/** `(projected, ct)` parsed back from an LBC / EBC persistable reference. */
export function parsePersistableReference(
  ref: string | undefined
): { epsgProjected?: number; transformationEpsg?: number } {
  if (!ref) return {};
  let obj: any;
  try {
    obj = JSON.parse(ref);
  } catch {
    return {};
  }
  const code = (o: any) => {
    const c = Number(o?.authCode?.code);
    return Number.isInteger(c) && c > 0 ? c : undefined;
  };
  if (obj?.type === "EBC") {
    return { epsgProjected: code(obj.lateBoundCRS), transformationEpsg: code(obj.singleCT) };
  }
  const p = code(obj);
  return p === undefined ? {} : { epsgProjected: p };
}
