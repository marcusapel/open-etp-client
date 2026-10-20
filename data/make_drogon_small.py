#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
make_drogon_small.py - Derive a *very small* multi-kind Drogon EPC+H5 from the
curated drogon.epc/drogon.h5 for use as a lightweight CI acceptance fixture.

The curated drogon.epc already carries ~30 RESQML kinds, but its H5 (20.8 MB) is
dominated by the heavy grid/surface/property arrays (ContinuousProperty 41 MB,
Grid2d 21 MB, IjkGrid 11 MB, CategoricalProperty 8 MB, PointSet 8 MB uncompressed).

This tool drops the bulky representation families (IjkGrid, Grid2d, PointSet,
GridConnectionSet and all Property objects bound to them) but KEEPS the full
well / fault / horizon-interpretation / strat-column kind diversity, whose arrays
are tiny. The result still exercises an EPC+H5 round-trip with real HDF5 arrays
(zero skipped) across many kinds, at a fraction of the size.

Packaging is kept valid: [Content_Types].xml overrides and every per-part .rels
are filtered to surviving parts, the EpcExternalPartReference proxy list is
pruned, and only HDF5 datasets referenced by surviving parts are copied into a
fresh drogon_small.h5.

Usage:
    python make_drogon_small.py [--dry-run]
"""
from __future__ import annotations

import argparse
import os
import re
import sys
import zipfile
from io import BytesIO
from pathlib import Path

import h5py

SCRIPT_DIR = Path(__file__).resolve().parent
SRC_EPC = SCRIPT_DIR / "drogon.epc"
SRC_H5 = SCRIPT_DIR / "drogon.h5"
OUT_EPC = SCRIPT_DIR / "drogon_small.epc"
OUT_H5 = SCRIPT_DIR / "drogon_small.h5"
OUT_H5_NAME = "drogon_small.h5"

CT_PART = "[Content_Types].xml"

# Representation/property families whose arrays dominate the H5 - dropped.
DROP_KINDS = {
    "IjkGridRepresentation",
    "Grid2dRepresentation",
    "PointSetRepresentation",
    "GridConnectionSetRepresentation",
    "ContinuousProperty",
    "CategoricalProperty",
    "DiscreteProperty",
    # Provenance Activity records the full workflow lineage and inline-references
    # the dropped grid/property objects, so it would dangle - drop it too.
    "Activity",
    "ActivityTemplate",
}


def is_obj_part(name: str) -> bool:
    base = os.path.basename(name)
    return base.startswith("obj_") and base.endswith(".xml")


def kind_of(name: str) -> str | None:
    m = re.match(r"obj_([A-Za-z0-9]+)_[0-9a-fA-F-]{36}", os.path.basename(name))
    return m.group(1) if m else None


def uuid_of(name: str) -> str | None:
    m = re.search(r"([0-9a-fA-F-]{36})", os.path.basename(name))
    return m.group(1).lower() if m else None


# --- Synthetic small IJK grid -------------------------------------------------
# The curated Drogon IjkGrids are large parametric split-pillar grids (11 MB of
# arrays) and are dropped. To keep a *grid* kind in the fixture we inject one
# clean, tiny explicit IJK grid (Ni=Nj=Nk=2) whose geometry is a single node
# coordinate array (no split coordinate lines), so it references exactly ONE
# HDF5 dataset and round-trips with zero skipped arrays.
GRID_NI, GRID_NJ, GRID_NK = 2, 2, 2

_IJK_NS = (
    'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" '
    'xmlns:xsd="http://www.w3.org/2001/XMLSchema" '
    'xmlns:resqml2="http://www.energistics.org/energyml/data/resqmlv2" '
    'xmlns:eml="http://www.energistics.org/energyml/data/commonv2"'
)


def _hdf_proxy(ext_uuid: str) -> str:
    return (
        '<eml:HdfProxy xsi:type="eml:DataObjectReference">'
        '<eml:ContentType xsi:type="xsd:string">application/x-eml+xml;version=2.0;type=obj_EpcExternalPartReference</eml:ContentType>'
        f'<eml:Title xsi:type="eml:DescriptionString">{OUT_H5_NAME}</eml:Title>'
        f'<eml:UUID xsi:type="eml:UuidString">{ext_uuid}</eml:UUID>'
        '<eml:UuidAuthority xsi:type="xsd:string">pdgm</eml:UuidAuthority>'
        '</eml:HdfProxy>'
    )


def build_synthetic_grid(fout, ext_uuid: str, crs_uuid: str):
    """Create the points dataset in fout and return packaging fragments."""
    import uuid as _uuid

    import numpy as np

    grid_uuid = str(_uuid.uuid4())
    ni, nj, nk = GRID_NI, GRID_NJ, GRID_NK
    npillars = (ni + 1) * (nj + 1)
    # Coordinate-line nodes: shape (Nk+1, (Ni+1)*(Nj+1), 3), pillar = j*(Ni+1)+i.
    pts = np.zeros((nk + 1, npillars, 3), dtype=np.float64)
    for kk in range(nk + 1):
        for j in range(nj + 1):
            for i in range(ni + 1):
                p = j * (ni + 1) + i
                pts[kk, p, 0] = 1000.0 + i * 100.0
                pts[kk, p, 1] = 2000.0 + j * 100.0
                pts[kk, p, 2] = 1500.0 + kk * 50.0
    ds_path = f"RESQML/{grid_uuid}/points"
    fout.create_dataset(ds_path, data=pts, compression="gzip", compression_opts=9)

    proxy = _hdf_proxy(ext_uuid)
    ncells = ni * nj * nk
    grid_xml = (
        "<?xml version='1.0' encoding='UTF-8' standalone='no'?>\n"
        f'<resqml2:IjkGridRepresentation {_IJK_NS} schemaVersion="2.0" '
        f'uuid="{grid_uuid}" xsi:type="resqml2:obj_IjkGridRepresentation">'
        '<eml:Citation xsi:type="eml:Citation">'
        '<eml:Title xsi:type="eml:DescriptionString">Small Demo IJK Grid</eml:Title>'
        '<eml:Originator xsi:type="eml:NameString">make_drogon_small</eml:Originator>'
        '<eml:Creation xsi:type="xsd:dateTime">2026-01-01T00:00:00Z</eml:Creation>'
        '<eml:Format xsi:type="eml:DescriptionString">make_drogon_small.py</eml:Format>'
        '</eml:Citation>'
        f'<resqml2:Nk xsi:type="xsd:positiveInteger">{nk}</resqml2:Nk>'
        f'<resqml2:Ni xsi:type="xsd:positiveInteger">{ni}</resqml2:Ni>'
        f'<resqml2:Nj xsi:type="xsd:positiveInteger">{nj}</resqml2:Nj>'
        '<resqml2:Geometry xsi:type="resqml2:IjkGridGeometry">'
        '<resqml2:LocalCrs xsi:type="eml:DataObjectReference">'
        '<eml:ContentType xsi:type="xsd:string">application/x-resqml+xml;version=2.0;type=obj_LocalDepth3dCrs</eml:ContentType>'
        '<eml:Title xsi:type="eml:DescriptionString">Local Depth CRS</eml:Title>'
        f'<eml:UUID xsi:type="eml:UuidString">{crs_uuid}</eml:UUID>'
        '<eml:UuidAuthority xsi:type="xsd:string">pdgm</eml:UuidAuthority>'
        '</resqml2:LocalCrs>'
        '<resqml2:Points xsi:type="resqml2:Point3dHdf5Array">'
        '<resqml2:Coordinates xsi:type="eml:Hdf5Dataset">'
        f'<eml:PathInHdfFile xsi:type="xsd:string">/{ds_path}</eml:PathInHdfFile>'
        f'{proxy}'
        '</resqml2:Coordinates>'
        '</resqml2:Points>'
        '<resqml2:KDirection xsi:type="resqml2:KDirection">down</resqml2:KDirection>'
        '<resqml2:PillarGeometryIsDefined xsi:type="resqml2:BooleanConstantArray">'
        '<resqml2:Value xsi:type="xsd:boolean">true</resqml2:Value>'
        f'<resqml2:Count xsi:type="xsd:positiveInteger">{npillars}</resqml2:Count>'
        '</resqml2:PillarGeometryIsDefined>'
        '<resqml2:PillarShape xsi:type="resqml2:PillarShape">vertical</resqml2:PillarShape>'
        '<resqml2:CellGeometryIsDefined xsi:type="resqml2:BooleanConstantArray">'
        '<resqml2:Value xsi:type="xsd:boolean">true</resqml2:Value>'
        f'<resqml2:Count xsi:type="xsd:positiveInteger">{ncells}</resqml2:Count>'
        '</resqml2:CellGeometryIsDefined>'
        '<resqml2:GridIsRighthanded xsi:type="xsd:boolean">true</resqml2:GridIsRighthanded>'
        '</resqml2:Geometry>'
        '</resqml2:IjkGridRepresentation>'
    )

    grid_obj_name = f"obj_IjkGridRepresentation_{grid_uuid}.xml"
    grid_rels_name = f"_rels/{grid_obj_name}.rels"
    grid_rels_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        f'<Relationship Id="_{crs_uuid}_{grid_uuid}" '
        'Type="http://schemas.energistics.org/package/2012/relationships/destinationObject" '
        f'Target="obj_LocalDepth3dCrs_{crs_uuid}.xml"/>'
        f'<Relationship Id="_{ext_uuid}_{grid_uuid}" '
        'Type="http://schemas.energistics.org/package/2012/relationships/mlToExternalPartProxy" '
        f'Target="obj_EpcExternalPartReference_{ext_uuid}.xml"/>'
        '</Relationships>'
    )
    override_line = (
        f'<Override PartName="/{grid_obj_name}" '
        'ContentType="application/x-resqml+xml;version=2.0;type=obj_IjkGridRepresentation"/>'
    )
    reverse_rel = (
        f'<Relationship Id="_{grid_uuid}_{ext_uuid}" '
        'Type="http://schemas.energistics.org/package/2012/relationships/externalPartProxyToMl" '
        f'Target="../{grid_obj_name}"/>'
    )
    return {
        "uuid": grid_uuid,
        "obj_name": grid_obj_name,
        "obj_xml": grid_xml,
        "rels_name": grid_rels_name,
        "rels_xml": grid_rels_xml,
        "override_line": override_line,
        "reverse_rel": reverse_rel,
        "ds_path": ds_path,
    }



def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    if not SRC_EPC.exists() or not SRC_H5.exists():
        print(f"Missing source {SRC_EPC} / {SRC_H5}", file=sys.stderr)
        return 2

    zin = zipfile.ZipFile(SRC_EPC)
    names = zin.namelist()

    obj_parts = [n for n in names if is_obj_part(n)]
    keep_objs, drop_objs = [], []
    for n in obj_parts:
        (drop_objs if kind_of(n) in DROP_KINDS else keep_objs).append(n)

    drop_uuids = {uuid_of(n) for n in drop_objs if uuid_of(n)}
    keep_uuids = {uuid_of(n) for n in keep_objs if uuid_of(n)}

    # Referential safety: a kept object must not inline-reference a dropped uuid.
    bad = []
    for n in keep_objs:
        data = zin.read(n).decode("utf-8", "ignore")
        for u in drop_uuids:
            if u and u in data.lower():
                bad.append((os.path.basename(n), u))
    if bad:
        print("WARNING: kept parts reference dropped uuids (will still drop):")
        for b in bad[:20]:
            print("   ", b)

    from collections import Counter
    kept_kinds = Counter(kind_of(n) for n in keep_objs)
    print(f"Source obj parts: {len(obj_parts)}  keep: {len(keep_objs)}  drop: {len(drop_objs)}")
    print("Kept kinds:")
    for k, c in sorted(kept_kinds.items(), key=lambda x: (-x[1], x[0])):
        print(f"   {c:3d}  {k}")

    # Decide which parts survive: kept objects + their .rels + content-types +
    # non-object support parts (ext-ref proxy handled below). Drop dropped objs
    # and their .rels.
    def rels_for(obj_name: str) -> str:
        d = os.path.dirname(obj_name)
        b = os.path.basename(obj_name)
        return (d + "/" if d else "") + "_rels/" + b + ".rels"

    drop_set = set(drop_objs) | {rels_for(n) for n in drop_objs}

    # Build surviving H5 dataset uuid set = kept object uuids.
    # Copy only datasets whose group name carries a kept uuid.
    fin = h5py.File(SRC_H5, "r")
    keep_ds = []

    def visit(name, obj):
        if isinstance(obj, h5py.Dataset):
            u = re.search(r"([0-9a-fA-F-]{36})", name)
            if u and u.group(1).lower() in keep_uuids:
                keep_ds.append(name)

    fin.visititems(visit)
    kept_bytes = sum(fin[n].nbytes for n in keep_ds)
    print(f"\nH5 datasets kept: {len(keep_ds)}  uncompressed: {kept_bytes:,} bytes")

    if args.dry_run:
        fin.close()
        zin.close()
        return 0

    # Write small H5 (gzip) with only kept datasets, preserving group paths.
    if OUT_H5.exists():
        OUT_H5.unlink()
    fout = h5py.File(OUT_H5, "w")
    for name in keep_ds:
        src = fin[name]
        fout.create_dataset(name, data=src[()], compression="gzip", compression_opts=9)

    # Inject a small synthetic explicit IJK grid (one node array, no splits).
    ext_uuid = uuid_of(
        next(n for n in names if "EpcExternalPartReference" in n and is_obj_part(n))
    )
    crs_name = next(
        (n for n in keep_objs if kind_of(n) == "LocalDepth3dCrs"), None
    )
    grid = None
    if crs_name and ext_uuid:
        grid = build_synthetic_grid(fout, ext_uuid, uuid_of(crs_name))
        print(f"\nInjected synthetic IJK grid {GRID_NI}x{GRID_NJ}x{GRID_NK} "
              f"uuid={grid['uuid']} -> /{grid['ds_path']}")
    else:
        print("\nWARNING: no surviving LocalDepth3dCrs / ext-ref; skipping grid injection")

    fout.close()
    fin.close()

    ext_rels_name = f"_rels/obj_EpcExternalPartReference_{ext_uuid}.xml.rels"

    # Repoint ext-ref + rewrite EPC. We keep every surviving part verbatim
    # except: filter _rels Relationship entries whose Target is a dropped part,
    # rewrite the HDF proxy filename drogon.h5 -> drogon_small.h5, and drop the
    # Content_Types overrides for dropped parts.
    def target_dropped(target: str, base_dir: str) -> bool:
        # Resolve a .rels Target (relative) to a part name and test drop.
        t = target.lstrip("/")
        # Normalise ../ against base_dir
        parts = (base_dir + "/" + t) if base_dir else t
        norm = os.path.normpath(parts).replace("\\", "/")
        # match by basename against dropped object basenames
        base = os.path.basename(norm)
        return any(os.path.basename(dn) == base for dn in drop_objs)

    with zipfile.ZipFile(OUT_EPC, "w", zipfile.ZIP_DEFLATED) as zout:
        for n in names:
            if n in drop_set:
                continue
            data = zin.read(n)
            if n == CT_PART:
                text = data.decode("utf-8")
                # drop Override entries for dropped parts
                for dn in drop_objs:
                    text = re.sub(
                        r"\s*<Override[^>]*PartName=\"/?" + re.escape(dn) + r"\"[^>]*/>",
                        "", text)
                # add Override for the injected synthetic grid
                if grid:
                    text = text.replace("</Types>", f"\t{grid['override_line']}\n</Types>")
                data = text.encode("utf-8")
            elif n.endswith(".rels"):
                text = data.decode("utf-8")
                base_dir = os.path.dirname(os.path.dirname(n))  # strip _rels
                # drop Relationship whose Target is a dropped part
                def _keep_rel(m):
                    tgt = re.search(r'Target="([^"]+)"', m.group(0))
                    if tgt and target_dropped(tgt.group(1), base_dir):
                        return ""
                    return m.group(0)
                text = re.sub(r"<Relationship\b[^>]*/>", _keep_rel, text)
                text = text.replace("drogon.h5", OUT_H5_NAME)
                # add reverse ext-ref -> grid relationship in the proxy's rels
                if grid and n == ext_rels_name:
                    text = text.replace(
                        "</Relationships>", f"\t{grid['reverse_rel']}\n</Relationships>")
                data = text.encode("utf-8")
            elif is_obj_part(n):
                text = data.decode("utf-8")
                text = text.replace("drogon.h5", OUT_H5_NAME)
                data = text.encode("utf-8")
            zout.writestr(n, data)

        # add the injected synthetic grid part + its rels
        if grid:
            zout.writestr(grid["obj_name"], grid["obj_xml"].encode("utf-8"))
            zout.writestr(grid["rels_name"], grid["rels_xml"].encode("utf-8"))
    zin.close()

    print(f"\nWrote {OUT_EPC.name} ({OUT_EPC.stat().st_size:,} B) + "
          f"{OUT_H5.name} ({OUT_H5.stat().st_size:,} B)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
