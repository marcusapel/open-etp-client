/**
 * Registry of RESQML 3.0.0 corpus engines, keyed by the `handler:` names of
 * `resqml_rules.yaml` (same names as Python `strict_validation.RULE_HANDLERS`
 * and the open-etp-server C++ engine). Each engine runs ONCE over the whole
 * object set and reports findings tagged with the rule id it serves; the
 * `RuleEngine` turns them into `ValidationError`s using the registry message,
 * severity and category.
 *
 * Handlers that need package / binary context (EPC zip, rels graph, HDF5,
 * XML serialisation) are implemented by the `ResqmlValidator` layers and
 * declared in `PACKAGE_LAYER_HANDLERS` so the binding is auditable.
 */
import { BoundRule, Corpus, Engine300 } from "./common";
import { checkContextEdges, checkPropertyContextSubset, checkTypedContextSubset, edgeTable } from "./context";
import { checkInterpretations, kindTable } from "./interpretation";
import { checkRealizations } from "./realization";
import { checkDefaults, checkLattices, checkMasterFeatures, checkReferencedKinds } from "./features";
import { checkBoundCrs, checkDorVisibility, checkRepresentations } from "./graph";
import { checkDistributions, checkEnums } from "./enums";
import { checkMarkers } from "./markers";
import { checkContextDomainCrs, checkDorIntegrity, checkRankOrdering, checkSubrepIndices } from "./business";
import { CHECKS, checkInvariants } from "./invariants";
import { checkElements } from "./elements";
import { checkDisplay, DISPLAY_HANDLERS } from "./display";

export type { Corpus, Finding300, Engine300, BoundRule, ArraySidecar } from "./common";
export { memorySidecar } from "./common";
export { ModelIndex, modelIndex, bareType } from "./ModelIndex";

const firstId = (rules: BoundRule[]): string => rules[0]?.id ?? "";

/** One engine per rule id it emits, filtered to the ids bound to this handler. */
function only(engine: (corpus: Corpus, rules: BoundRule[]) => ReturnType<Engine300>): Engine300 {
    return (corpus, rules) => {
        const ids = new Set(rules.map(r => r.id));
        return engine(corpus, rules).filter(f => ids.has(f.ruleId));
    };
}

const idOf = (allRules: BoundRule[], handler: string): string | undefined =>
    allRules.find(r => r.handler === handler)?.id;

/** Engines that need sibling handler ids (one Python module serving several handlers). */
function family(handler: string, run: (corpus: Corpus, all: BoundRule[]) => ReturnType<Engine300>): Engine300 {
    return only((corpus, rules) => run(corpus, registryRules(rules, handler)));
}

let REGISTRY_RULES: BoundRule[] = [];
/** The engine registry is given the full rule list once so sibling ids resolve. */
export function bindRegistry(rules: BoundRule[]): void { REGISTRY_RULES = rules; }
function registryRules(rules: BoundRule[], handler: string): BoundRule[] {
    return REGISTRY_RULES.length ? REGISTRY_RULES : rules.map(r => ({ ...r, handler }));
}

const markerIds = (all: BoundRule[]) => {
    // `reference_agreement` serves two rules; registry order is the contract
    // (owner agreement first, StartMd <= StopMd second), as in the Python engine.
    const [owner, ordered] = all.filter(r => r.handler === "reference_agreement").map(r => r.id);
    return {
        mode: idOf(all, "marker_uncertainty_mode"),
        bounds: idOf(all, "marker_uncertainty_bounds"),
        boundary: idOf(all, "pick_single_home"),
        owner,
        ordered,
    };
};

const interpretationIds = (all: BoundRule[]) => ({
    rankRole: idOf(all, "strat_rank_role_subset"),
    stacking: idOf(all, "strat_unit_stacking"),
    ages: idOf(all, "strat_boundary_age_consistency"),
    membership: idOf(all, "strat_rank_membership"),
    order: idOf(all, "strat_persisted_order"),
    bounds: idOf(all, "reading_bounds_ordered"),
    perDomain: idOf(all, "model_interpretation_per_domain"),
});
const boundChains = (all: BoundRule[]): string[][] =>
    all.find(r => r.handler === "reading_bounds_ordered")?.params?.chains ?? [];

const realizationIds = (all: BoundRule[]) => ({
    geometry: idOf(all, "realization_geometry_agreement"),
    scope: idOf(all, "realization_ensemble_scope"),
    aggregate: idOf(all, "realization_aggregate_facet"),
});

const dorIds = (all: BoundRule[]) => ({
    exists: idOf(all, "dor_target_exists"),
    title: idOf(all, "dor_title_match"),
    contentType: idOf(all, "dor_content_type_match"),
    qualifiedType: idOf(all, "dor_qualified_type_match"),
    version: idOf(all, "dor_version_match"),
    duplicate: idOf(all, "dor_duplicate_uuid"),
    hasType: idOf(all, "dor_has_type"),
    propertyKind: idOf(all, "property_kind_uuid_known"),
    uuidUnique: idOf(all, "uuid_unique"),
});

let isStandardPropertyKind: (u: string) => boolean = () => false;
/** PWLS membership test injected by the validator (avoids a circular import). */
export function bindStandardPropertyKinds(fn: (u: string) => boolean): void { isStandardPropertyKind = fn; }

const interpretationEngine = (h: string): Engine300 =>
    family(h, (c, all) => checkInterpretations(c, kindTable(all as any), interpretationIds(all), boundChains(all)));
const invariantEngine = (h: string): Engine300 => (c, r) => checkInvariants(c, h, r);
const elementEngine = (h: string): Engine300 => (c, r) => checkElements(c, h, r);
const displayEngine = (h: string): Engine300 => family(h, (c, all) => checkDisplay(c, h, all));
const realizationEngine = (h: string): Engine300 => family(h, (c, all) => checkRealizations(c, realizationIds(all)));
const markerEngine = (h: string): Engine300 => family(h, (c, all) => checkMarkers(c, markerIds(all)));
const dorEngine = (h: string): Engine300 => family(h, (c, all) => checkDorIntegrity(c, dorIds(all), isStandardPropertyKind));
const contextEngine = (h: string): Engine300 =>
    family(h, (c, all) => checkContextEdges(c, edgeTable(all as any), idOf(all, "context_per_feature_unique") ?? null));

/** handler name -> corpus engine (3.0.0 JSON object sets). */
export const ENGINES: Record<string, Engine300> = {
    // business rules (strict_validation)
    strat_rank_ordering: (c, r) => checkRankOrdering(c, firstId(r)),
    subrep_indices_nonnegative: (c, r) => checkSubrepIndices(c, firstId(r)),
    context_domain_crs_agreement: (c, r) => checkContextDomainCrs(c, firstId(r)),
    distribution_shape: (c, r) => checkDistributions(c, firstId(r)),
    marker_uncertainty_mode: markerEngine("marker_uncertainty_mode"),
    marker_uncertainty_bounds: markerEngine("marker_uncertainty_bounds"),
    pick_single_home: markerEngine("pick_single_home"),
    reference_agreement: markerEngine("reference_agreement"),
    // FIRP context edges
    context_feature_agreement: contextEngine("context_feature_agreement"),
    context_per_feature_unique: contextEngine("context_per_feature_unique"),
    typed_context_subset: (c, r) => checkTypedContextSubset(c, firstId(r)),
    property_context_subset: (c, r) => checkPropertyContextSubset(c, firstId(r)),
    referenced_feature_kind: (c, r) => checkReferencedKinds(c, firstId(r), r[0]?.params ?? {}),
    // ModelInterpretation
    model_kind_attributes: interpretationEngine("model_kind_attributes"),
    strat_rank_role_subset: interpretationEngine("strat_rank_role_subset"),
    strat_unit_stacking: interpretationEngine("strat_unit_stacking"),
    strat_boundary_age_consistency: interpretationEngine("strat_boundary_age_consistency"),
    strat_rank_membership: interpretationEngine("strat_rank_membership"),
    strat_persisted_order: interpretationEngine("strat_persisted_order"),
    reading_bounds_ordered: interpretationEngine("reading_bounds_ordered"),
    model_interpretation_per_domain: interpretationEngine("model_interpretation_per_domain"),
    // element rules
    inherited_element_values: elementEngine("inherited_element_values"),
    sealed_contact_patch_arity: elementEngine("sealed_contact_patch_arity"),
    // display
    ...Object.fromEntries(DISPLAY_HANDLERS.map(h => [h, displayEngine(h)])),
    // core-model invariants (table-driven from params)
    ...Object.fromEntries(Object.keys(CHECKS).map(h => [h, invariantEngine(h)])),
    // realization axis
    realization_geometry_agreement: realizationEngine("realization_geometry_agreement"),
    realization_ensemble_scope: realizationEngine("realization_ensemble_scope"),
    realization_aggregate_facet: realizationEngine("realization_aggregate_facet"),
    // features / representations / CRS
    lattice_geometry_source: (c, r) => checkLattices(c, firstId(r)),
    master_feature_same_family: (c, r) => checkMasterFeatures(c, firstId(r)),
    representation_duplicate_signature: (c, r) => checkRepresentations(c, firstId(r)),
    default_child_belongs_to_owner: (c, r) => checkDefaults(c, firstId(r)),
    legacy_datum_binds_transformation: (c, r) => checkBoundCrs(c, firstId(r), r[0]?.params?.legacy_datums ?? {}),
    // governance / reference data
    dor_acl_closure: (c, r) => checkDorVisibility(c, firstId(r)),
    enum_governance: (c, r) => checkEnums(c, firstId(r)),
    // DOR integrity on dicts
    dor_target_exists: dorEngine("dor_target_exists"),
    dor_title_match: dorEngine("dor_title_match"),
    dor_content_type_match: dorEngine("dor_content_type_match"),
    dor_qualified_type_match: dorEngine("dor_qualified_type_match"),
    dor_version_match: dorEngine("dor_version_match"),
    dor_duplicate_uuid: dorEngine("dor_duplicate_uuid"),
    dor_has_type: dorEngine("dor_has_type"),
    property_kind_uuid_known: dorEngine("property_kind_uuid_known"),
    uuid_unique: dorEngine("uuid_unique"),
};

/**
 * Handlers that need package / binary context; implemented in the named
 * `ResqmlValidator` layer (findings there carry the same `rule_id`).
 */
export const PACKAGE_LAYER_HANDLERS: Record<string, string> = {
    epc_valid_zip: "validateEpcStructure",
    epc_content_types_present: "validateEpcStructure",
    epc_root_rels_present: "validateEpcStructure",
    epc_partname_leading_slash: "validateEpcStructure",
    epc_parts_exist: "validateEpcStructure",
    epc_rels_graph: "validateRelsGraph",
    hdf5_path_leading_slash: "validateHdf5References",
    hdf5_dataset_exists: "validateHdf5References",
    fesapi_root_xsi_type: "validateFesapiCompat",
    fesapi_no_obj_prefix: "validateFesapiCompat",
    fesapi_extrametadata_last: "validateFesapiCompat",
    rddms_content_type_shape: "validateRddmsCompat",
    rddms_external_resource_rel: "validateRddmsCompat",
    rddms_root_xsi_type: "validateRddmsCompat",
    rddms_tag_match: "validateRddmsCompat",
    // 2.x XML packages run these through the imperative DOR layer too
};
