/**
 * RESQML 2.x → 3.0.0 lineage.
 *
 * Compiled by `rddmsmg/energistics/resqml/3.0.0/model/rules/build_registry.py`
 * from `mapping/resqml_version_migration.yaml` into the vendored
 * `validation/resqml_rules.json` (`lineage` key). One table, two consumers:
 *
 *   - builders (`builders/core.ts`): a 2.x-named `rtype("obj_X…Representation",
 *     "3.0.0")` emits the 3.0.0 class, so every version-aware builder targets
 *     the 3.0.0 line without a per-builder rename table;
 *   - validation (`validation/RuleEngine.ts`): rules authored once in 3.0.0
 *     names evaluate 2.x XML (type folds + field aliases).
 *
 * Edit the YAML source and regenerate - never this table.
 */

import registryJson from "../../validation/resqml_rules.json";

export interface FieldAlias {
    /** 3.0.0 class the alias is scoped to (omit = global). */
    owner?: string;
    /** 3.0.0 registry field path. */
    v300: string;
    /** 2.x element names, first present wins. */
    v2x?: string[];
    /** 2.x repeated element whose occurrence count is the value. */
    count_of?: string;
}

export interface Lineage {
    /** 2.x object kind (no `obj_`) → 3.0.0 class. */
    types: Record<string, string>;
    fields: FieldAlias[];
}

export const EMPTY_LINEAGE: Lineage = { types: {}, fields: [] };

export const LINEAGE: Lineage =
    (registryJson as unknown as { lineage?: Lineage }).lineage ?? EMPTY_LINEAGE;

/** 3.0.0 class a (2.x or 3.0.0) type name folds onto; identity when unknown. */
export function canonicalType(typeName: string, lineage: Lineage = LINEAGE): string {
    const bare = (typeName.includes(".") ? typeName.split(".")[1] : typeName).replace(/^obj_/, "");
    return lineage.types[bare] ?? bare;
}
