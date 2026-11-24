/**
 * RESQML 3.0.0 array profile — which carrier property reconstructs which bulk
 * array of a representation.
 *
 * Compiled by `rddmsmg/energistics/resqml/3.0.0/model/rules/build_registry.py`
 * from `mapping/resqml_array_profile.yaml` into the vendored
 * `validation/resqml_rules.json` (`array_roles` key). The same table drives the
 * Python 2.x→3.0.0 bridge (`ArrayRole` stamping) and the array-profile checker,
 * so a native 3.0.0 writer that reads it emits exactly what the bridge/reader
 * expects — no per-builder literal for the carrier class, indexable element,
 * role name or element type.
 *
 * Edit the YAML source and regenerate - never this table.
 */

import registryJson from "../../validation/resqml_rules.json";

/** Writer-facing facts of one profile role row. */
export interface ArrayRoleRow {
    /** Carrier property class (`PointGeometryProperty`, `ContinuousProperty`, ...). */
    carrier: string;
    /** `ArrayElementType` of the bulk (`double`, `int64`, `boolean`, `complex128`, ...). */
    element_type: string;
    /** `IndexableElement` the values attach to. */
    indexable: string;
    /** Symbolic shape (`["N", 3]`, `["NodeCount"]`, `["jagged"]`). */
    dims: (string | number)[];
    /** Admitted `DataArrayPart.Encoding` values, preferred first. */
    encodings: string[];
    required: boolean;
    /** True for the defining node geometry of the representation. */
    primary_geometry?: boolean;
    present_iff?: string;
    required_unless?: string | string[];
}

export type ArrayRoles = Record<string, Record<string, ArrayRoleRow>>;

export const ARRAY_ROLES: ArrayRoles =
    (registryJson as unknown as { array_roles?: ArrayRoles }).array_roles ?? {};

/**
 * The profile row of `role` on 3.0.0 class `object`; throws when the pair is not
 * in the profile, so a writer cannot silently emit an unknown role.
 */
export function arrayRole(object: string, role: string): ArrayRoleRow {
    const row = ARRAY_ROLES[object]?.[role];
    if (!row) {
        const known = Object.keys(ARRAY_ROLES[object] ?? {}).join(", ") || "<none>";
        throw new Error(`array profile: ${object} has no role "${role}" (known: ${known})`);
    }
    return row;
}
