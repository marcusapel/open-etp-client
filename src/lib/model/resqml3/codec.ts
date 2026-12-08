// RESQML 3.0.0 typed bindings - GENERATED, do not edit.
// RESQML 3.0 data bindings and codecs generated from the RUM (model/resqml30.yaml) through the codec IR (tools/sdkgen/ir.py). The RESQML data standard is governed by the Energistics Product License Agreement (http://www.energistics.org/product-license-agreement). This generated tooling code is Apache-2.0. Do not hand-edit; regenerate via tools/generate_sdks.py.
/**
 * Typed JSON / XML codecs for every RESQML 3.0 record: `toJson` / `fromJson`
 * (canonical $type-JSON as plain objects) and `toXml` / `fromXml` (canonical
 * Energistics XML text). Generated from the codec IR; the only hand-written
 * part is `runtime` (lexical forms, XML tree).
 */
import type * as m from "./model.js";
import * as rt from "./runtime.js";
import { CodecError, XmlElement } from "./runtime.js";

export { CodecError, XmlElement };

/** prefix -> namespace URI, declared on every root in this (sorted) order */
export const NAMESPACES: Readonly<Record<string, string>> = {
  eml: "http://www.energistics.org/energyml/data/commonv2",
  resqml: "http://www.energistics.org/energyml/data/resqmlv3",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
};
export const SCHEMA_VERSION: Readonly<Record<string, string>> = { resqml: "3.0", eml: "2.3" };

// -- enum code sets (of the enums some record member carries) -----------
/** extension-literal shape every OPEN enum admits besides its codes */
const EXTENSION_LITERAL = new RegExp("^(?:.*:.*)$");
const E_BoundaryKind = rt.enumCodes(EXTENSION_LITERAL, ["horizon", "geobody boundary", "erosion surface", "intrusive boundary", "fault", "fracture", "free water contact", "gas oil contact", "gas water contact", "water oil contact", "seal"]);
const E_SealState = rt.enumCodes(EXTENSION_LITERAL, ["sealed", "leaking", "partially sealed", "open", "unknown"]);
const E_SaturationFunctionKind = rt.enumCodes(EXTENSION_LITERAL, ["relative permeability", "capillary pressure"]);
const E_SaturationProcess = rt.enumCodes(EXTENSION_LITERAL, ["drainage", "imbibition"]);
const E_TableType = rt.enumCodes(EXTENSION_LITERAL, ["Facies", "SaturationFunction", "PVT", "Equilibration", "RockCompressibility", "Aquifer", "SummaryVector", "Volumetrics", "DesignMatrix"]);
const E_FluidPhase = rt.enumCodes(null, ["gas", "oil", "water"]);
const E_SeismicAcquisitionMethod = rt.enumCodes(EXTENSION_LITERAL, ["marine towed streamer", "ocean bottom cable", "ocean bottom node", "land vibroseis", "land dynamite", "vertical seismic profile", "crosswell"]);
const E_SeismicPickingKind = rt.enumCodes(EXTENSION_LITERAL, ["manual", "automatic", "mixed"]);
const E_SeismicHorizonKind = rt.enumCodes(EXTENSION_LITERAL, ["peak", "trough", "zero down", "zero up", "envelope", "first arrival"]);
const E_LifecycleStage = rt.enumCodes(EXTENSION_LITERAL, ["proposed", "active", "superseded", "archived", "deprecated"]);
const E_IdentityKind = rt.enumCodes(null, ["collocation", "previous collocation", "equivalence", "previous equivalence"]);
const E_ContactVerb = rt.enumCodes(null, ["stops", "splits", "crosses"]);
const E_ContactSide = rt.enumCodes(null, ["footwall", "hanging wall", "north", "south", "east", "west", "younger", "older", "both"]);
const E_ContactMode = rt.enumCodes(null, ["conformable", "extended", "unconformable"]);
const E_CulturalKind = rt.enumCodes(EXTENSION_LITERAL, ["fieldblock", "licenses", "pipeline", "project boundaries", "model frontier"]);
const E_StreamlineFlux = rt.enumCodes(EXTENSION_LITERAL, ["oil", "gas", "water", "total", "other"]);
const E_DataMaturity = rt.enumCodes(EXTENSION_LITERAL, ["raw", "edited", "corrected", "interpreted", "derived"]);
const E_ArrayElementType = rt.enumCodes(null, ["double", "float", "int64", "int32", "int16", "int8", "uint8", "boolean", "complex128", "complex64", "string"]);
const E_ArrayEncoding = rt.enumCodes(null, ["external", "constant", "lattice", "jagged", "inline"]);
const E_ArrayStorageFormat = rt.enumCodes(null, ["hdf5", "parquet", "zarr", "jsonb"]);
const E_ExternalResourceKind = rt.enumCodes(EXTENSION_LITERAL, ["epc-hdf5", "epca", "zarr", "parquet", "simulation-deck", "osdu-dataset", "etp-dataobject"]);
const E_ChannelIndexKind = rt.enumCodes(null, ["measured depth", "true vertical depth", "pass indexed depth", "time", "elapsed time", "date time", "temperature", "pressure", "scalar"]);
const E_StatisticRole = rt.enumCodes(EXTENSION_LITERAL, ["p10", "p50", "p90", "average", "standard deviation"]);
const E_GeologicRole = rt.enumCodes(EXTENSION_LITERAL, ["facies", "lithology", "depositional environment", "stratigraphic unit"]);
const E_RegionRole = rt.enumCodes(EXTENSION_LITERAL, ["saturation", "pvt", "equilibration", "fluid in place", "rock", "aquifer"]);
const E_SensitivityRole = rt.enumCodes(EXTENSION_LITERAL, ["base case", "low case", "high case", "one-at-a-time variant"]);
const E_DistributionFamily = rt.enumCodes(EXTENSION_LITERAL, ["uniform", "loguniform", "triangular", "normal", "lognormal", "truncated normal", "discrete", "beta", "constant", "empirical", "histogram"]);
const E_UncertaintyDomain = rt.enumCodes(EXTENSION_LITERAL, ["measured depth", "true vertical depth", "easting", "northing", "elevation", "radial"]);
const E_CorrelationMethod = rt.enumCodes(null, ["pearson linear", "spearman rank", "copula"]);
const E_StratigraphicRole = rt.enumCodes(EXTENSION_LITERAL, ["Chronostratigraphic", "Lithostratigraphic", "Biostratigraphic", "Chemostratigraphic", "Magnetostratigraphic", "Seismicstratigraphic", "Sequencestratigraphic"]);
const E_StratigraphicRankKind = rt.enumCodes(EXTENSION_LITERAL, ["Chronostratigraphic.Eonothem", "Chronostratigraphic.Erathem", "Chronostratigraphic.System", "Chronostratigraphic.Series", "Chronostratigraphic.Stage", "Chronostratigraphic.Chronozone", "Lithostratigraphic.Group", "Lithostratigraphic.Formation", "Lithostratigraphic.Member", "Biostratigraphic.Biozone", "Biostratigraphic.Biosubzone", "Chemostratigraphic.Chemozone", "Magnetostratigraphic.Magnetochron", "Sequencestratigraphic.SuperSequence", "Sequencestratigraphic.CompositeSequenceSet", "Sequencestratigraphic.CompositeSequence", "Sequencestratigraphic.SequenceSet", "Sequencestratigraphic.Sequence", "Sequencestratigraphic.LowstandSystemsTract", "Sequencestratigraphic.TransgressiveSystemsTract", "Sequencestratigraphic.HighstandSystemsTract", "Sequencestratigraphic.Parasequence", "Sequencestratigraphic.ComplexSet", "Sequencestratigraphic.Complex", "Sequencestratigraphic.Channel", "Sequencestratigraphic.StoreySet", "Sequencestratigraphic.Storey", "Sequencestratigraphic.Bedset", "Sequencestratigraphic.Bed", "Sequencestratigraphic.LaminaeSet", "Sequencestratigraphic.Laminae"]);
const E_PropertyFacetKind = rt.enumCodes(null, ["conditions", "side", "direction", "netgross", "qualifier", "statistics", "what", "geology", "region"]);
const E_ThrowKind = rt.enumCodes(EXTENSION_LITERAL, ["reverse", "strike-slip", "normal", "thrust", "scissor", "variable"]);
const E_SequenceSurfaceKind = rt.enumCodes(EXTENSION_LITERAL, ["flooding", "maximum flooding", "regressive", "maximum regressive", "transgressive", "maximum transgressive", "abandonment", "correlative conformity", "ravinement", "sequence boundary"]);
const E_BiostratigraphicEvent = rt.enumCodes(EXTENSION_LITERAL, ["FDO", "TOP", "BASE", "LDO", "FCO", "LCO", "FAO", "LAO", "LSAO"]);
const E_DepositionMode = rt.enumCodes(EXTENSION_LITERAL, ["proportional between top and bottom", "parallel to bottom", "parallel to top", "parallel to another boundary", "natural", "relative geologic time"]);
const E_DepositionalEnvironment = rt.enumCodes(EXTENSION_LITERAL, ["Alluvial", "Erg", "Lacustrine", "GlacigenicUndiff", "Delta", "Estuary", "TideDominatedCoast", "BarrierIsland", "Shoreface", "Shelf", "UpperSlope", "LowerSlope", "BasinFloor", "CarbonatePlatformUndifferentiated", "RampUndifferentiated", "Basinal", "EvaporiteUndifferentiated"]);
const E_DepositionalSubEnvironment = rt.enumCodes(EXTENSION_LITERAL, ["AlluvialFan", "Fluvial", "Overbank", "DuneComplex", "DeltaFront", "DeltaTop", "Prodelta", "Lagoon", "Foreshore", "Shoreface", "Offshore", "ChannelComplex", "LobeComplex", "Hemipelagic", "Pelagic"]);
const E_DepositionalSystemType = rt.enumCodes(EXTENSION_LITERAL, ["Clastic", "Carbonate", "Evaporite", "Volcanic", "Intrusive", "Metamorphic", "Mixed"]);
const E_LithologyType = rt.enumCodes(EXTENSION_LITERAL, ["Sedimentite.Clastic.Sandstone", "Sedimentite.Clastic.Siltstone", "Sedimentite.Clastic.Shale", "Sedimentite.Clastic.Claystone", "Sedimentite.Clastic.Mudstone", "Sedimentite.Clastic.Conglomerate", "Sedimentite.Carbonate.Limestone", "Sedimentite.Carbonate.Dolostone", "Sedimentite.Carbonate.Marl", "Sedimentite.Evaporite.Salt", "Sedimentite.Evaporite.Anhydrite", "Sedimentite.Coal", "Magmatite.Extrusive.Basalt", "Magmatite.Intrusive.Granite", "Metamorphite.Gneiss"]);
const E_LithologyQualifier = rt.enumCodes(EXTENSION_LITERAL, ["Composition.Argillaceous", "Composition.Calcaerous", "Texture.Bioturbated", "Texture.Carbonate.Grainstone", "Cement.Calcite", "Genesis.Marine", "Mineral.Glauconite", "Sorting.Well", "Grain-Type.Bioclastic", "Sample.Unconsolidated"]);
const E_GrainSizeClass = rt.enumCodes(EXTENSION_LITERAL, ["Grain-Size.Clay", "Grain-Size.Silt", "Grain-Size.VeryFineSand", "Grain-Size.Fine", "Grain-Size.Medium", "Grain-Size.Coarse", "Grain-Size.VeryCoarseSand", "Grain-Size.Granule", "Grain-Size.Pebble", "Grain-Size.Cobble", "Grain-Size.Boulder"]);
const E_GrainSizeTrend = rt.enumCodes(null, ["fining upward", "coarsening upward", "uniform", "symmetric", "irregular"]);
const E_DiageneticProcess = rt.enumCodes(EXTENSION_LITERAL, ["Diagenesis.Compaction", "Diagenesis.Cementation", "Diagenesis.Dissolution", "Diagenesis.Dolomitisation", "Diagenesis.Dedolomitisation", "Diagenesis.Recrystallisation", "Diagenesis.Silicification", "Diagenesis.Pyritisation", "Diagenesis.Kaolinitisation", "Diagenesis.Illitisation", "Diagenesis.Chloritisation", "Diagenesis.Albitisation", "Diagenesis.Stylolitisation", "Diagenesis.Fracturing"]);
const E_MaterialEmplacement = rt.enumCodes(EXTENSION_LITERAL, ["intrusive", "non-intrusive"]);
const E_Shape3d = rt.enumCodes(EXTENSION_LITERAL, ["sheet", "dyke", "dome", "mushroom", "channel", "delta", "dune", "fan", "reef", "wedge"]);
const E_LineRole = rt.enumCodes(EXTENSION_LITERAL, ["fault center line", "pick", "inner ring", "outer ring", "trajectory", "interpretation line", "contact", "depositional line", "erosion line", "contour", "pillar", "break line", "structural closure", "culture"]);
const E_SurfaceRole = rt.enumCodes(EXTENSION_LITERAL, ["map", "pick"]);
const E_CellShape = rt.enumCodes(EXTENSION_LITERAL, ["tetrahedral", "pyramidal", "prism", "hexahedral", "polyhedral"]);
const E_MdDomain = rt.enumCodes(EXTENSION_LITERAL, ["driller", "logger"]);
const E_VerticalMeasurementPath = rt.enumCodes(EXTENSION_LITERAL, ["elevation", "measured depth", "true vertical depth", "true vertical height"]);
const E_FluidMarker = rt.enumCodes(EXTENSION_LITERAL, ["gas down to", "gas up to", "oil down to", "oil up to", "water down to", "water up to"]);
const E_MarkerKind = rt.enumCodes(EXTENSION_LITERAL, ["Lithostratigraphy", "Chronostratigraphy", "Biostratigraphy", "SequenceStratigraphy", "FluidStratigraphy", "Magnetostratigraphy", "Unspecified"]);
const E_SurveyToolKind = rt.enumCodes(EXTENSION_LITERAL, ["MWD+SRGM_A001Mc", "MWD+HRGM_B001Mc", "MWD+IFR1_A005Mc", "MWD+IFR1+SAG+MS_A010Mc", "EMS+SRGM_A014Mc", "GYRO-MWD_A019Gb", "GYRO-NS_A020Gb", "GYRO-NS-CT_A021Gc", "DIPMETER_A018Mb", "INC-ONLY_A027Ub", "BLIND_A026Ua", "UNKNOWN_A029Ub", "ZERO-ERROR_A030Ua"]);
const E_BoundaryRelation = rt.enumCodes(EXTENSION_LITERAL, ["conformable", "unconformable", "erosion", "baselap"]);
const E_FluidContact = rt.enumCodes(EXTENSION_LITERAL, ["free water contact", "gas oil contact", "gas water contact", "water oil contact", "seal"]);
const E_InterpretationDomain = rt.enumCodes(EXTENSION_LITERAL, ["depth", "time", "mixed"]);
const E_ColumnShape = rt.enumCodes(null, ["triangular", "quadrilateral", "polygonal"]);
const E_PillarShape = rt.enumCodes(null, ["vertical", "straight", "curved"]);
const E_KDirection = rt.enumCodes(EXTENSION_LITERAL, ["down", "up", "not monotonic"]);
const E_RockFluidPhase = rt.enumCodes(EXTENSION_LITERAL, ["aquifer", "gas cap", "oil column", "seal"]);
const E_RockVolumeKind = rt.enumCodes(EXTENSION_LITERAL, ["stratigraphic unit", "geobody", "rock fluid unit"]);
const E_WellboreOpeningState = rt.enumCodes(EXTENSION_LITERAL, ["Open", "Closed", "Squeeze"]);
const E_LoggingMethod = rt.enumCodes(EXTENSION_LITERAL, ["LWD", "MWD", "wireline", "slickline", "coiled tubing", "mud logging", "production logging", "computed"]);
const E_AxisRole = rt.enumCodes(EXTENSION_LITERAL, ["tvd offset", "normal offset", "lateral offset", "along-hole offset", "tvdss", "radial distance", "toolface azimuth", "azimuth", "transmitter spacing", "frequency", "layer index", "component", "realization", "time"]);
const E_WellboreTrajectoryType = rt.enumCodes(EXTENSION_LITERAL, ["Vertical", "Inclined", "Directional", "Horizontal", "Inclined.DeepInclined", "Inclined.SType", "Inclined.SlantHole", "Horizontal.Level", "Horizontal.ToeDown", "Horizontal.ToeUp", "Horizontal.Undulating"]);
const E_WellActivityPhase = rt.enumCodes(EXTENSION_LITERAL, ["Location/Site Prep", "Conductor", "Surface", "Intermediate", "Production", "Completion", "Lower Completion", "Upper Completion", "Well Test", "Intervention/Workover", "Tieback", "Subsea", "Wellhead/Tree", "Clean/Displace", "Suspend", "Resume", "Temporary Abandonment", "Permanent Abandonment", "Rig Move", "Mobilisation", "Demobilise", "Prepare", "Non-Well"]);
const E_ModelKind = rt.enumCodes(EXTENSION_LITERAL, ["structural", "stratigraphic", "stratigraphic-occurrence", "rock-fluid", "earth-model"]);
const E_CaseKind = rt.enumCodes(EXTENSION_LITERAL, ["base", "alternative", "sensitivity", "realization"]);
const E_OrderingCriteria = rt.enumCodes(null, ["age", "apparent depth", "measured depth"]);
const E_FaceSide = rt.enumCodes(null, ["both", "right", "left"]);
const E_ActivityParameterKind = rt.enumCodes(null, ["dataObject", "double", "integer", "string", "timestamp", "subActivity"]);
const E_AxisDirectionKind = rt.enumCodes(null, ["aft", "away-from", "clockwise", "column-negative", "column-positive", "counter-clockwise", "display-down", "display-left", "display-right", "display-up", "down", "east", "east-north-east", "east-south-east", "forward", "future", "geocentric x", "geocentric y", "geocentric z", "north", "north-east", "north-north-east", "north-north-west", "north-west", "past", "port", "row-negative", "row-positive", "south", "south-east", "south-south-east", "south-south-west", "south-west", "starboard", "towards", "up", "west", "west-north-west", "west-south-west"]);
const E_AxisOrder2d = rt.enumCodes(null, ["easting northing", "easting southing", "southing easting", "northing easting", "westing southing", "southing westing", "northing westing", "westing northing"]);
const E_IndexableElement = rt.enumCodes(null, ["cells", "intervals from datum", "column edges", "columns", "contacts", "coordinate lines", "edges", "edges per column", "enumerated elements", "faces", "faces per cell", "interval edges", "intervals", "I0", "I0 edges", "J0", "J0 edges", "layers", "lines", "nodes", "nodes per cell", "nodes per edge", "nodes per face", "patches", "pillars", "regions", "representation", "subnodes", "triangles"]);
const E_IntegerType = rt.enumCodes(null, ["arrayOfInt8", "arrayOfUInt8", "arrayOfInt16LE", "arrayOfInt32LE", "arrayOfInt64LE", "arrayOfUInt16LE", "arrayOfUInt32LE", "arrayOfUInt64LE", "arrayOfInt16BE", "arrayOfInt32BE", "arrayOfInt64BE", "arrayOfUInt16BE", "arrayOfUInt32BE", "arrayOfUInt64BE"]);
const E_MeasureClass = rt.enumCodes(null, ["absorbed dose", "activity of radioactivity", "activity of radioactivity per volume", "amount of substance", "amount of substance per amount of substance", "amount of substance per area", "amount of substance per time", "amount of substance per time per area", "amount of substance per volume", "angle per length", "angle per volume", "angular acceleration", "angular velocity", "api gamma ray", "api gravity", "api neutron", "area", "area per amount of substance", "area per area", "area per count", "area per mass", "area per time", "area per volume", "attenuation per frequency interval", "capacitance", "cation exchange capacity", "data transfer speed", "diffusion coefficient", "diffusive time of flight", "digital storage", "dimensionless", "dipole moment", "dose equivalent", "dynamic viscosity", "electric charge", "electric charge per area", "electric charge per mass", "electric charge per volume", "electric conductance", "electric conductivity", "electric current", "electric current density", "electric field strength", "electric potential difference", "electric resistance", "electric resistance per length", "electrical resistivity", "electromagnetic moment", "energy", "energy length per area", "energy length per time area temperature", "energy per area", "energy per length", "energy per mass", "energy per mass per time", "energy per volume", "force", "force area", "force length per length", "force per force", "force per length", "force per volume", "frequency", "frequency interval", "heat capacity", "heat flow rate", "heat transfer coefficient", "illuminance", "inductance", "isothermal compressibility", "kinematic viscosity", "length", "length per angle", "length per length", "length per mass", "length per pressure", "length per temperature", "length per time", "length per volume", "light exposure", "linear acceleration", "linear thermal expansion", "logarithmic power ratio", "logarithmic power ratio per length", "luminance", "luminous efficacy", "luminous flux", "luminous intensity", "magnetic dipole moment", "magnetic field strength", "magnetic flux", "magnetic flux density", "magnetic flux density per length", "magnetic permeability", "magnetic vector potential", "mass", "mass length", "mass per area", "mass per energy", "mass per length", "mass per mass", "mass per time", "mass per time per area", "mass per time per length", "mass per volume", "mass per volume per length", "mass per volume per pressure", "mass per volume per temperature", "mobility", "molar energy", "molar heat capacity", "molar volume", "molecular weight", "moment of force", "moment of inertia", "momentum", "normalized power", "permeability length", "permeability rock", "permittivity", "plane angle", "potential difference per power drop", "power", "power per area", "power per power", "power per volume", "pressure", "pressure per flowrate", "pressure per flowrate squared", "pressure per pressure", "pressure per time", "pressure per volume", "pressure squared", "pressure squared per force time per area", "pressure time per volume", "quantity of light", "radiance", "radiant intensity", "reciprocal area", "reciprocal electric potential difference", "reciprocal force", "reciprocal length", "reciprocal mass", "reciprocal mass time", "reciprocal pressure", "reciprocal time", "reciprocal volume", "reluctance", "second moment of area", "signaling event per time", "solid angle", "specific heat capacity", "temperature interval", "temperature interval per length", "temperature interval per pressure", "temperature interval per time", "thermal conductance", "thermal conductivity", "thermal diffusivity", "thermal insulance", "thermal resistance", "thermodynamic temperature", "thermodynamic temperature per thermodynamic temperature", "time", "time per length", "time per mass", "time per time", "time per volume", "vertical coordinate", "volume", "volume flow rate per volume flow rate", "volume per area", "volume per length", "volume per mass", "volume per pressure", "volume per rotation", "volume per time", "volume per time length", "volume per time per area", "volume per time per length", "volume per time per pressure", "volume per time per pressure length", "volume per time per time", "volume per time per volume", "volume per volume", "volumetric heat transfer coefficient", "volumetric thermal expansion", "unitless"]);
const E_NorthReferenceKind = rt.enumCodes(null, ["astronomic north", "compass north", "grid north", "magnetic north", "plant north", "true north"]);
const E_OSDULineageRelationshipKind = rt.enumCodes(null, ["direct", "indirect", "reference"]);
const E_VerticalDirection = rt.enumCodes(null, ["up", "down"]);
const E_WellStatus = rt.enumCodes(null, ["abandoned", "active", "active -- injecting", "active -- producing", "completed", "drilling", "partially plugged", "permitted", "plugged and abandoned", "proposed", "sold", "suspended", "temporarily abandoned", "testing", "tight", "working over", "unknown"]);
const E_ColorMapKind = rt.enumCodes(null, ["continuous", "discrete"]);
const E_ColorInterpolationDomain = rt.enumCodes(null, ["rgb", "hsv"]);
const E_ColorInterpolationMethod = rt.enumCodes(null, ["linear", "logarithmic"]);
const E_ViewerKind = rt.enumCodes(EXTENSION_LITERAL, ["3d", "base map", "section", "well correlation"]);
const E_NodeSymbol = rt.enumCodes(EXTENSION_LITERAL, ["circle", "cross", "cube", "diamond", "plus", "point", "pyramid", "sphere", "star", "tetrahedron"]);
const E_EdgePattern = rt.enumCodes(EXTENSION_LITERAL, ["solid", "dashed", "dotted", "wavy"]);
const E_DisplaySpace = rt.enumCodes(null, ["device", "model"]);

function measureToJson(v: m.Measure): Record<string, unknown> {
  return { value: v.value, uom: v.uom };
}

function measureFromJson(j0: unknown): m.Measure {
  const j = rt.jsonObject(j0, "Measure");
  return { value: rt.jsonDouble(rt.get(j, "value", "Measure")), uom: rt.jsonText(rt.get(j, "uom", "Measure")) };
}

function measureToXml(v: m.Measure, el: XmlElement): void {
  el.set("uom", v.uom);
  el.text = rt.formatDouble(v.value);
}

function measureFromXml(el: XmlElement): m.Measure {
  return { value: rt.parseDouble(el.leafText()), uom: rt.req(el.get("uom"), "Measure.uom") };
}

function LatticeOffset_toJson(o: m.LatticeOffset): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Value = rt.req(o.Value, "LatticeOffset.Value");
  j.Count = rt.req(o.Count, "LatticeOffset.Count");
  return j;
}

function LatticeOffset_fromJson(j0: unknown): m.LatticeOffset {
  const j = rt.jsonObject(j0, "LatticeOffset");
  return {
    $type: "LatticeOffset",
    Value: rt.jsonDouble(rt.get(j, "Value", "LatticeOffset")),
    Count: rt.jsonInteger(rt.get(j, "Count", "LatticeOffset")),
  };
}

function LatticeOffset_toXml(o: m.LatticeOffset, el: XmlElement): void {
  { const x = rt.req(o.Value, "LatticeOffset.Value"); el.child(NAMESPACES.resqml, "Value").text = rt.formatDouble(x); }
  { const x = rt.req(o.Count, "LatticeOffset.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
}

function LatticeOffset_fromXml(el: XmlElement): m.LatticeOffset {
  let v_Value: number | undefined;
  let v_Count: number | undefined;
  for (const x of el.children) {
    if (x.name === "Value") v_Value = rt.parseDouble(x.leafText());
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else throw new CodecError(`LatticeOffset: unexpected element ${x.name}`);
  }
  return {
    $type: "LatticeOffset",
    Value: rt.req(v_Value, "LatticeOffset.Value"),
    Count: rt.req(v_Count, "LatticeOffset.Count"),
  };
}

function Activation_toJson(o: m.Activation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.ToggleIndex = DataArrayPart_toJson(rt.req(o.ToggleIndex, "Activation.ToggleIndex"));
  j.TimeSeries = DataObjectReference_toJson(rt.req(o.TimeSeries, "Activation.TimeSeries"));
  return j;
}

function Activation_fromJson(j0: unknown): m.Activation {
  const j = rt.jsonObject(j0, "Activation");
  return {
    $type: "Activation",
    ToggleIndex: DataArrayPart_fromJson(rt.get(j, "ToggleIndex", "Activation")),
    TimeSeries: DataObjectReference_fromJson(rt.get(j, "TimeSeries", "Activation")),
  };
}

function Activation_toXml(o: m.Activation, el: XmlElement): void {
  { const x = rt.req(o.ToggleIndex, "Activation.ToggleIndex"); DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ToggleIndex")); }
  { const x = rt.req(o.TimeSeries, "Activation.TimeSeries"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TimeSeries")); }
}

function Activation_fromXml(el: XmlElement): m.Activation {
  let v_ToggleIndex: m.DataArrayPart | undefined;
  let v_TimeSeries: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "ToggleIndex") v_ToggleIndex = DataArrayPart_fromXml(x);
    else if (x.name === "TimeSeries") v_TimeSeries = DataObjectReference_fromXml(x);
    else throw new CodecError(`Activation: unexpected element ${x.name}`);
  }
  return {
    $type: "Activation",
    ToggleIndex: rt.req(v_ToggleIndex, "Activation.ToggleIndex"),
    TimeSeries: rt.req(v_TimeSeries, "Activation.TimeSeries"),
  };
}

function DataArrayPart_toJson(o: m.DataArrayPart): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Encoding = rt.req(o.Encoding, "DataArrayPart.Encoding");
  j.ElementType = rt.req(o.ElementType, "DataArrayPart.ElementType");
  if (o.Dimensions && o.Dimensions.length) j.Dimensions = o.Dimensions.map((x) => x);
  if (rt.has(o.Count)) j.Count = o.Count;
  if (rt.has(o.PathInResource)) j.PathInResource = o.PathInResource;
  if (rt.has(o.StorageFormat)) j.StorageFormat = o.StorageFormat;
  if (rt.has(o.ExternalDataset)) j.ExternalDataset = DataObjectReference_toJson(o.ExternalDataset);
  if (o.ChunkDimensions && o.ChunkDimensions.length) j.ChunkDimensions = o.ChunkDimensions.map((x) => x);
  if (rt.has(o.ConstantValue)) j.ConstantValue = o.ConstantValue;
  if (rt.has(o.StartValue)) j.StartValue = o.StartValue;
  if (o.Offsets && o.Offsets.length) j.Offsets = o.Offsets.map((x) => LatticeOffset_toJson(x));
  if (rt.has(o.CumulativeLengthPath)) j.CumulativeLengthPath = o.CumulativeLengthPath;
  if (o.InlineValues && o.InlineValues.length) j.InlineValues = o.InlineValues.map((x) => x);
  if (o.InlineStrings && o.InlineStrings.length) j.InlineStrings = o.InlineStrings.map((x) => x);
  if (rt.has(o.InlineBytes)) j.InlineBytes = o.InlineBytes;
  return j;
}

function DataArrayPart_fromJson(j0: unknown): m.DataArrayPart {
  const j = rt.jsonObject(j0, "DataArrayPart");
  return {
    $type: "DataArrayPart",
    Encoding: rt.jsonEnum(rt.get(j, "Encoding", "DataArrayPart"), E_ArrayEncoding, "ArrayEncoding") as m.ArrayEncoding,
    ElementType: rt.jsonEnum(rt.get(j, "ElementType", "DataArrayPart"), E_ArrayElementType, "ArrayElementType") as m.ArrayElementType,
    Dimensions: rt.has(j.Dimensions) ? rt.jsonList(j.Dimensions).map((x) => rt.jsonInteger(x)) : [],
    Count: rt.has(j.Count) ? rt.jsonInteger(j.Count) : undefined,
    PathInResource: rt.has(j.PathInResource) ? rt.jsonText(j.PathInResource) : undefined,
    StorageFormat: rt.has(j.StorageFormat) ? rt.jsonEnum(j.StorageFormat, E_ArrayStorageFormat, "ArrayStorageFormat") as m.ArrayStorageFormat : undefined,
    ExternalDataset: rt.has(j.ExternalDataset) ? DataObjectReference_fromJson(j.ExternalDataset) : undefined,
    ChunkDimensions: rt.has(j.ChunkDimensions) ? rt.jsonList(j.ChunkDimensions).map((x) => rt.jsonInteger(x)) : [],
    ConstantValue: rt.has(j.ConstantValue) ? rt.jsonDouble(j.ConstantValue) : undefined,
    StartValue: rt.has(j.StartValue) ? rt.jsonDouble(j.StartValue) : undefined,
    Offsets: rt.has(j.Offsets) ? rt.jsonList(j.Offsets).map((x) => LatticeOffset_fromJson(x)) : [],
    CumulativeLengthPath: rt.has(j.CumulativeLengthPath) ? rt.jsonText(j.CumulativeLengthPath) : undefined,
    InlineValues: rt.has(j.InlineValues) ? rt.jsonList(j.InlineValues).map((x) => rt.jsonDouble(x)) : [],
    InlineStrings: rt.has(j.InlineStrings) ? rt.jsonList(j.InlineStrings).map((x) => rt.jsonText(x)) : [],
    InlineBytes: rt.has(j.InlineBytes) ? rt.jsonText(j.InlineBytes) : undefined,
  };
}

function DataArrayPart_toXml(o: m.DataArrayPart, el: XmlElement): void {
  { const x = rt.req(o.Encoding, "DataArrayPart.Encoding"); el.child(NAMESPACES.resqml, "Encoding").text = x; }
  { const x = rt.req(o.ElementType, "DataArrayPart.ElementType"); el.child(NAMESPACES.resqml, "ElementType").text = x; }
  for (const x of o.Dimensions ?? []) el.child(NAMESPACES.resqml, "Dimensions").text = rt.formatInteger(x);
  if (rt.has(o.Count)) { const x = o.Count; el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  if (rt.has(o.PathInResource)) { const x = o.PathInResource; el.child(NAMESPACES.resqml, "PathInResource").text = x; }
  if (rt.has(o.StorageFormat)) { const x = o.StorageFormat; el.child(NAMESPACES.resqml, "StorageFormat").text = x; }
  if (rt.has(o.ExternalDataset)) { const x = o.ExternalDataset; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ExternalDataset")); }
  for (const x of o.ChunkDimensions ?? []) el.child(NAMESPACES.resqml, "ChunkDimensions").text = rt.formatInteger(x);
  if (rt.has(o.ConstantValue)) { const x = o.ConstantValue; el.child(NAMESPACES.resqml, "ConstantValue").text = rt.formatDouble(x); }
  if (rt.has(o.StartValue)) { const x = o.StartValue; el.child(NAMESPACES.resqml, "StartValue").text = rt.formatDouble(x); }
  for (const x of o.Offsets ?? []) LatticeOffset_toXml(x, el.child(NAMESPACES.resqml, "Offsets"));
  if (rt.has(o.CumulativeLengthPath)) { const x = o.CumulativeLengthPath; el.child(NAMESPACES.resqml, "CumulativeLengthPath").text = x; }
  for (const x of o.InlineValues ?? []) el.child(NAMESPACES.resqml, "InlineValues").text = rt.formatDouble(x);
  for (const x of o.InlineStrings ?? []) el.child(NAMESPACES.resqml, "InlineStrings").text = x;
  if (rt.has(o.InlineBytes)) { const x = o.InlineBytes; el.child(NAMESPACES.resqml, "InlineBytes").text = x; }
}

function DataArrayPart_fromXml(el: XmlElement): m.DataArrayPart {
  let v_Encoding: m.ArrayEncoding | undefined;
  let v_ElementType: m.ArrayElementType | undefined;
  const v_Dimensions: number[] = [];
  let v_Count: number | undefined;
  let v_PathInResource: string | undefined;
  let v_StorageFormat: m.ArrayStorageFormat | undefined;
  let v_ExternalDataset: m.DataObjectReference | undefined;
  const v_ChunkDimensions: number[] = [];
  let v_ConstantValue: number | undefined;
  let v_StartValue: number | undefined;
  const v_Offsets: m.LatticeOffset[] = [];
  let v_CumulativeLengthPath: string | undefined;
  const v_InlineValues: number[] = [];
  const v_InlineStrings: string[] = [];
  let v_InlineBytes: string | undefined;
  for (const x of el.children) {
    if (x.name === "Encoding") v_Encoding = rt.textEnum(x.leafText(), E_ArrayEncoding, "ArrayEncoding") as m.ArrayEncoding;
    else if (x.name === "ElementType") v_ElementType = rt.textEnum(x.leafText(), E_ArrayElementType, "ArrayElementType") as m.ArrayElementType;
    else if (x.name === "Dimensions") v_Dimensions.push(rt.parseInteger(x.leafText()));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "PathInResource") v_PathInResource = x.leafText();
    else if (x.name === "StorageFormat") v_StorageFormat = rt.textEnum(x.leafText(), E_ArrayStorageFormat, "ArrayStorageFormat") as m.ArrayStorageFormat;
    else if (x.name === "ExternalDataset") v_ExternalDataset = DataObjectReference_fromXml(x);
    else if (x.name === "ChunkDimensions") v_ChunkDimensions.push(rt.parseInteger(x.leafText()));
    else if (x.name === "ConstantValue") v_ConstantValue = rt.parseDouble(x.leafText());
    else if (x.name === "StartValue") v_StartValue = rt.parseDouble(x.leafText());
    else if (x.name === "Offsets") v_Offsets.push(LatticeOffset_fromXml(x));
    else if (x.name === "CumulativeLengthPath") v_CumulativeLengthPath = x.leafText();
    else if (x.name === "InlineValues") v_InlineValues.push(rt.parseDouble(x.leafText()));
    else if (x.name === "InlineStrings") v_InlineStrings.push(x.leafText());
    else if (x.name === "InlineBytes") v_InlineBytes = x.leafText();
    else throw new CodecError(`DataArrayPart: unexpected element ${x.name}`);
  }
  return {
    $type: "DataArrayPart",
    Encoding: rt.req(v_Encoding, "DataArrayPart.Encoding"),
    ElementType: rt.req(v_ElementType, "DataArrayPart.ElementType"),
    Dimensions: v_Dimensions,
    Count: v_Count,
    PathInResource: v_PathInResource,
    StorageFormat: v_StorageFormat,
    ExternalDataset: v_ExternalDataset,
    ChunkDimensions: v_ChunkDimensions,
    ConstantValue: v_ConstantValue,
    StartValue: v_StartValue,
    Offsets: v_Offsets,
    CumulativeLengthPath: v_CumulativeLengthPath,
    InlineValues: v_InlineValues,
    InlineStrings: v_InlineStrings,
    InlineBytes: v_InlineBytes,
  };
}

function AxisDefinition_toJson(o: m.AxisDefinition): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Order = rt.req(o.Order, "AxisDefinition.Order");
  j.Count = rt.req(o.Count, "AxisDefinition.Count");
  if (rt.has(o.Name)) j.Name = o.Name;
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  if (rt.has(o.Values)) j.Values = DataArrayPart_toJson(o.Values);
  if (rt.has(o.Role)) j.Role = o.Role;
  if (rt.has(o.RaggedCounts)) j.RaggedCounts = DataArrayPart_toJson(o.RaggedCounts);
  return j;
}

function AxisDefinition_fromJson(j0: unknown): m.AxisDefinition {
  const j = rt.jsonObject(j0, "AxisDefinition");
  return {
    $type: "AxisDefinition",
    Order: rt.jsonInteger(rt.get(j, "Order", "AxisDefinition")),
    Count: rt.jsonInteger(rt.get(j, "Count", "AxisDefinition")),
    Name: rt.has(j.Name) ? rt.jsonText(j.Name) : undefined,
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
    Values: rt.has(j.Values) ? DataArrayPart_fromJson(j.Values) : undefined,
    Role: rt.has(j.Role) ? rt.jsonEnum(j.Role, E_AxisRole, "AxisRole") as m.AxisRole : undefined,
    RaggedCounts: rt.has(j.RaggedCounts) ? DataArrayPart_fromJson(j.RaggedCounts) : undefined,
  };
}

function AxisDefinition_toXml(o: m.AxisDefinition, el: XmlElement): void {
  { const x = rt.req(o.Order, "AxisDefinition.Order"); el.child(NAMESPACES.resqml, "Order").text = rt.formatInteger(x); }
  { const x = rt.req(o.Count, "AxisDefinition.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  if (rt.has(o.Name)) { const x = o.Name; el.child(NAMESPACES.resqml, "Name").text = x; }
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
  if (rt.has(o.Values)) { const x = o.Values; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "Values")); }
  if (rt.has(o.Role)) { const x = o.Role; el.child(NAMESPACES.resqml, "Role").text = x; }
  if (rt.has(o.RaggedCounts)) { const x = o.RaggedCounts; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "RaggedCounts")); }
}

function AxisDefinition_fromXml(el: XmlElement): m.AxisDefinition {
  let v_Order: number | undefined;
  let v_Count: number | undefined;
  let v_Name: string | undefined;
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_Uom: string | undefined;
  let v_Values: m.DataArrayPart | undefined;
  let v_Role: m.AxisRole | undefined;
  let v_RaggedCounts: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "Order") v_Order = rt.parseInteger(x.leafText());
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "Name") v_Name = x.leafText();
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "Values") v_Values = DataArrayPart_fromXml(x);
    else if (x.name === "Role") v_Role = rt.textEnum(x.leafText(), E_AxisRole, "AxisRole") as m.AxisRole;
    else if (x.name === "RaggedCounts") v_RaggedCounts = DataArrayPart_fromXml(x);
    else throw new CodecError(`AxisDefinition: unexpected element ${x.name}`);
  }
  return {
    $type: "AxisDefinition",
    Order: rt.req(v_Order, "AxisDefinition.Order"),
    Count: rt.req(v_Count, "AxisDefinition.Count"),
    Name: v_Name,
    PropertyKind: v_PropertyKind,
    Uom: v_Uom,
    Values: v_Values,
    Role: v_Role,
    RaggedCounts: v_RaggedCounts,
  };
}

function WellboreAlignment_toJson(o: m.WellboreAlignment): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Frame = DataObjectReference_toJson(rt.req(o.Frame, "WellboreAlignment.Frame"));
  if (o.Axis && o.Axis.length) j.Axis = o.Axis.map((x) => AxisDefinition_toJson(x));
  if (rt.has(o.SectionAzimuth)) j.SectionAzimuth = DataObjectReference_toJson(o.SectionAzimuth);
  return j;
}

function WellboreAlignment_fromJson(j0: unknown): m.WellboreAlignment {
  const j = rt.jsonObject(j0, "WellboreAlignment");
  return {
    $type: "WellboreAlignment",
    Frame: DataObjectReference_fromJson(rt.get(j, "Frame", "WellboreAlignment")),
    Axis: rt.has(j.Axis) ? rt.jsonList(j.Axis).map((x) => AxisDefinition_fromJson(x)) : [],
    SectionAzimuth: rt.has(j.SectionAzimuth) ? DataObjectReference_fromJson(j.SectionAzimuth) : undefined,
  };
}

function WellboreAlignment_toXml(o: m.WellboreAlignment, el: XmlElement): void {
  { const x = rt.req(o.Frame, "WellboreAlignment.Frame"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Frame")); }
  for (const x of o.Axis ?? []) AxisDefinition_toXml(x, el.child(NAMESPACES.resqml, "Axis"));
  if (rt.has(o.SectionAzimuth)) { const x = o.SectionAzimuth; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SectionAzimuth")); }
}

function WellboreAlignment_fromXml(el: XmlElement): m.WellboreAlignment {
  let v_Frame: m.DataObjectReference | undefined;
  const v_Axis: m.AxisDefinition[] = [];
  let v_SectionAzimuth: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Frame") v_Frame = DataObjectReference_fromXml(x);
    else if (x.name === "Axis") v_Axis.push(AxisDefinition_fromXml(x));
    else if (x.name === "SectionAzimuth") v_SectionAzimuth = DataObjectReference_fromXml(x);
    else throw new CodecError(`WellboreAlignment: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreAlignment",
    Frame: rt.req(v_Frame, "WellboreAlignment.Frame"),
    Axis: v_Axis,
    SectionAzimuth: v_SectionAzimuth,
  };
}

function GrowingObject_toJson(o: m.GrowingObject): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.IndexKind = rt.req(o.IndexKind, "GrowingObject.IndexKind");
  if (rt.has(o.StartIndex)) j.StartIndex = o.StartIndex;
  if (rt.has(o.EndIndex)) j.EndIndex = o.EndIndex;
  if (rt.has(o.IsActive)) j.IsActive = o.IsActive;
  if (rt.has(o.LastAppend)) j.LastAppend = o.LastAppend;
  if (rt.has(o.IndexUom)) j.IndexUom = o.IndexUom;
  if (rt.has(o.StartDateTime)) j.StartDateTime = o.StartDateTime;
  if (rt.has(o.EndDateTime)) j.EndDateTime = o.EndDateTime;
  return j;
}

function GrowingObject_fromJson(j0: unknown): m.GrowingObject {
  const j = rt.jsonObject(j0, "GrowingObject");
  return {
    $type: "GrowingObject",
    IndexKind: rt.jsonEnum(rt.get(j, "IndexKind", "GrowingObject"), E_ChannelIndexKind, "ChannelIndexKind") as m.ChannelIndexKind,
    StartIndex: rt.has(j.StartIndex) ? rt.jsonDouble(j.StartIndex) : undefined,
    EndIndex: rt.has(j.EndIndex) ? rt.jsonDouble(j.EndIndex) : undefined,
    IsActive: rt.has(j.IsActive) ? rt.jsonBoolean(j.IsActive) : undefined,
    LastAppend: rt.has(j.LastAppend) ? rt.jsonText(j.LastAppend) : undefined,
    IndexUom: rt.has(j.IndexUom) ? rt.jsonText(j.IndexUom) : undefined,
    StartDateTime: rt.has(j.StartDateTime) ? rt.jsonText(j.StartDateTime) : undefined,
    EndDateTime: rt.has(j.EndDateTime) ? rt.jsonText(j.EndDateTime) : undefined,
  };
}

function GrowingObject_toXml(o: m.GrowingObject, el: XmlElement): void {
  { const x = rt.req(o.IndexKind, "GrowingObject.IndexKind"); el.child(NAMESPACES.resqml, "IndexKind").text = x; }
  if (rt.has(o.StartIndex)) { const x = o.StartIndex; el.child(NAMESPACES.resqml, "StartIndex").text = rt.formatDouble(x); }
  if (rt.has(o.EndIndex)) { const x = o.EndIndex; el.child(NAMESPACES.resqml, "EndIndex").text = rt.formatDouble(x); }
  if (rt.has(o.IsActive)) { const x = o.IsActive; el.child(NAMESPACES.resqml, "IsActive").text = rt.formatBoolean(x); }
  if (rt.has(o.LastAppend)) { const x = o.LastAppend; el.child(NAMESPACES.resqml, "LastAppend").text = x; }
  if (rt.has(o.IndexUom)) { const x = o.IndexUom; el.child(NAMESPACES.resqml, "IndexUom").text = x; }
  if (rt.has(o.StartDateTime)) { const x = o.StartDateTime; el.child(NAMESPACES.resqml, "StartDateTime").text = x; }
  if (rt.has(o.EndDateTime)) { const x = o.EndDateTime; el.child(NAMESPACES.resqml, "EndDateTime").text = x; }
}

function GrowingObject_fromXml(el: XmlElement): m.GrowingObject {
  let v_IndexKind: m.ChannelIndexKind | undefined;
  let v_StartIndex: number | undefined;
  let v_EndIndex: number | undefined;
  let v_IsActive: boolean | undefined;
  let v_LastAppend: string | undefined;
  let v_IndexUom: string | undefined;
  let v_StartDateTime: string | undefined;
  let v_EndDateTime: string | undefined;
  for (const x of el.children) {
    if (x.name === "IndexKind") v_IndexKind = rt.textEnum(x.leafText(), E_ChannelIndexKind, "ChannelIndexKind") as m.ChannelIndexKind;
    else if (x.name === "StartIndex") v_StartIndex = rt.parseDouble(x.leafText());
    else if (x.name === "EndIndex") v_EndIndex = rt.parseDouble(x.leafText());
    else if (x.name === "IsActive") v_IsActive = rt.parseBoolean(x.leafText());
    else if (x.name === "LastAppend") v_LastAppend = x.leafText();
    else if (x.name === "IndexUom") v_IndexUom = x.leafText();
    else if (x.name === "StartDateTime") v_StartDateTime = x.leafText();
    else if (x.name === "EndDateTime") v_EndDateTime = x.leafText();
    else throw new CodecError(`GrowingObject: unexpected element ${x.name}`);
  }
  return {
    $type: "GrowingObject",
    IndexKind: rt.req(v_IndexKind, "GrowingObject.IndexKind"),
    StartIndex: v_StartIndex,
    EndIndex: v_EndIndex,
    IsActive: v_IsActive,
    LastAppend: v_LastAppend,
    IndexUom: v_IndexUom,
    StartDateTime: v_StartDateTime,
    EndDateTime: v_EndDateTime,
  };
}

function LatticeAxis_toJson(o: m.LatticeAxis): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Direction = Point3d_toJson(rt.req(o.Direction, "LatticeAxis.Direction"));
  j.Spacing = DataArrayPart_toJson(rt.req(o.Spacing, "LatticeAxis.Spacing"));
  return j;
}

function LatticeAxis_fromJson(j0: unknown): m.LatticeAxis {
  const j = rt.jsonObject(j0, "LatticeAxis");
  return {
    $type: "LatticeAxis",
    Direction: Point3d_fromJson(rt.get(j, "Direction", "LatticeAxis")),
    Spacing: DataArrayPart_fromJson(rt.get(j, "Spacing", "LatticeAxis")),
  };
}

function LatticeAxis_toXml(o: m.LatticeAxis, el: XmlElement): void {
  { const x = rt.req(o.Direction, "LatticeAxis.Direction"); Point3d_toXml(x, el.child(NAMESPACES.resqml, "Direction")); }
  { const x = rt.req(o.Spacing, "LatticeAxis.Spacing"); DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "Spacing")); }
}

function LatticeAxis_fromXml(el: XmlElement): m.LatticeAxis {
  let v_Direction: m.Point3d | undefined;
  let v_Spacing: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "Direction") v_Direction = Point3d_fromXml(x);
    else if (x.name === "Spacing") v_Spacing = DataArrayPart_fromXml(x);
    else throw new CodecError(`LatticeAxis: unexpected element ${x.name}`);
  }
  return {
    $type: "LatticeAxis",
    Direction: rt.req(v_Direction, "LatticeAxis.Direction"),
    Spacing: rt.req(v_Spacing, "LatticeAxis.Spacing"),
  };
}

function PointLattice_toJson(o: m.PointLattice): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Origin = Point3d_toJson(rt.req(o.Origin, "PointLattice.Origin"));
  if (o.Axis && o.Axis.length) j.Axis = o.Axis.map((x) => LatticeAxis_toJson(x));
  if (rt.has(o.AllAxesOrthogonal)) j.AllAxesOrthogonal = o.AllAxesOrthogonal;
  return j;
}

function PointLattice_fromJson(j0: unknown): m.PointLattice {
  const j = rt.jsonObject(j0, "PointLattice");
  return {
    $type: "PointLattice",
    Origin: Point3d_fromJson(rt.get(j, "Origin", "PointLattice")),
    Axis: rt.has(j.Axis) ? rt.jsonList(j.Axis).map((x) => LatticeAxis_fromJson(x)) : [],
    AllAxesOrthogonal: rt.has(j.AllAxesOrthogonal) ? rt.jsonBoolean(j.AllAxesOrthogonal) : undefined,
  };
}

function PointLattice_toXml(o: m.PointLattice, el: XmlElement): void {
  { const x = rt.req(o.Origin, "PointLattice.Origin"); Point3d_toXml(x, el.child(NAMESPACES.resqml, "Origin")); }
  for (const x of o.Axis ?? []) LatticeAxis_toXml(x, el.child(NAMESPACES.resqml, "Axis"));
  if (rt.has(o.AllAxesOrthogonal)) { const x = o.AllAxesOrthogonal; el.child(NAMESPACES.resqml, "AllAxesOrthogonal").text = rt.formatBoolean(x); }
}

function PointLattice_fromXml(el: XmlElement): m.PointLattice {
  let v_Origin: m.Point3d | undefined;
  const v_Axis: m.LatticeAxis[] = [];
  let v_AllAxesOrthogonal: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Origin") v_Origin = Point3d_fromXml(x);
    else if (x.name === "Axis") v_Axis.push(LatticeAxis_fromXml(x));
    else if (x.name === "AllAxesOrthogonal") v_AllAxesOrthogonal = rt.parseBoolean(x.leafText());
    else throw new CodecError(`PointLattice: unexpected element ${x.name}`);
  }
  return {
    $type: "PointLattice",
    Origin: rt.req(v_Origin, "PointLattice.Origin"),
    Axis: v_Axis,
    AllAxesOrthogonal: v_AllAxesOrthogonal,
  };
}

function Point3d_toJson(o: m.Point3d): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Coordinate1 = rt.req(o.Coordinate1, "Point3d.Coordinate1");
  j.Coordinate2 = rt.req(o.Coordinate2, "Point3d.Coordinate2");
  j.Coordinate3 = rt.req(o.Coordinate3, "Point3d.Coordinate3");
  return j;
}

function Point3d_fromJson(j0: unknown): m.Point3d {
  const j = rt.jsonObject(j0, "Point3d");
  return {
    $type: "Point3d",
    Coordinate1: rt.jsonDouble(rt.get(j, "Coordinate1", "Point3d")),
    Coordinate2: rt.jsonDouble(rt.get(j, "Coordinate2", "Point3d")),
    Coordinate3: rt.jsonDouble(rt.get(j, "Coordinate3", "Point3d")),
  };
}

function Point3d_toXml(o: m.Point3d, el: XmlElement): void {
  { const x = rt.req(o.Coordinate1, "Point3d.Coordinate1"); el.child(NAMESPACES.resqml, "Coordinate1").text = rt.formatDouble(x); }
  { const x = rt.req(o.Coordinate2, "Point3d.Coordinate2"); el.child(NAMESPACES.resqml, "Coordinate2").text = rt.formatDouble(x); }
  { const x = rt.req(o.Coordinate3, "Point3d.Coordinate3"); el.child(NAMESPACES.resqml, "Coordinate3").text = rt.formatDouble(x); }
}

function Point3d_fromXml(el: XmlElement): m.Point3d {
  let v_Coordinate1: number | undefined;
  let v_Coordinate2: number | undefined;
  let v_Coordinate3: number | undefined;
  for (const x of el.children) {
    if (x.name === "Coordinate1") v_Coordinate1 = rt.parseDouble(x.leafText());
    else if (x.name === "Coordinate2") v_Coordinate2 = rt.parseDouble(x.leafText());
    else if (x.name === "Coordinate3") v_Coordinate3 = rt.parseDouble(x.leafText());
    else throw new CodecError(`Point3d: unexpected element ${x.name}`);
  }
  return {
    $type: "Point3d",
    Coordinate1: rt.req(v_Coordinate1, "Point3d.Coordinate1"),
    Coordinate2: rt.req(v_Coordinate2, "Point3d.Coordinate2"),
    Coordinate3: rt.req(v_Coordinate3, "Point3d.Coordinate3"),
  };
}

function SpatialEnvelope_toJson(o: m.SpatialEnvelope): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.MinX = rt.req(o.MinX, "SpatialEnvelope.MinX");
  j.MinY = rt.req(o.MinY, "SpatialEnvelope.MinY");
  j.MaxX = rt.req(o.MaxX, "SpatialEnvelope.MaxX");
  j.MaxY = rt.req(o.MaxY, "SpatialEnvelope.MaxY");
  if (rt.has(o.MinZ)) j.MinZ = o.MinZ;
  if (rt.has(o.MaxZ)) j.MaxZ = o.MaxZ;
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  return j;
}

function SpatialEnvelope_fromJson(j0: unknown): m.SpatialEnvelope {
  const j = rt.jsonObject(j0, "SpatialEnvelope");
  return {
    $type: "SpatialEnvelope",
    MinX: rt.jsonDouble(rt.get(j, "MinX", "SpatialEnvelope")),
    MinY: rt.jsonDouble(rt.get(j, "MinY", "SpatialEnvelope")),
    MaxX: rt.jsonDouble(rt.get(j, "MaxX", "SpatialEnvelope")),
    MaxY: rt.jsonDouble(rt.get(j, "MaxY", "SpatialEnvelope")),
    MinZ: rt.has(j.MinZ) ? rt.jsonDouble(j.MinZ) : undefined,
    MaxZ: rt.has(j.MaxZ) ? rt.jsonDouble(j.MaxZ) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
  };
}

function SpatialEnvelope_toXml(o: m.SpatialEnvelope, el: XmlElement): void {
  { const x = rt.req(o.MinX, "SpatialEnvelope.MinX"); el.child(NAMESPACES.resqml, "MinX").text = rt.formatDouble(x); }
  { const x = rt.req(o.MinY, "SpatialEnvelope.MinY"); el.child(NAMESPACES.resqml, "MinY").text = rt.formatDouble(x); }
  { const x = rt.req(o.MaxX, "SpatialEnvelope.MaxX"); el.child(NAMESPACES.resqml, "MaxX").text = rt.formatDouble(x); }
  { const x = rt.req(o.MaxY, "SpatialEnvelope.MaxY"); el.child(NAMESPACES.resqml, "MaxY").text = rt.formatDouble(x); }
  if (rt.has(o.MinZ)) { const x = o.MinZ; el.child(NAMESPACES.resqml, "MinZ").text = rt.formatDouble(x); }
  if (rt.has(o.MaxZ)) { const x = o.MaxZ; el.child(NAMESPACES.resqml, "MaxZ").text = rt.formatDouble(x); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
}

function SpatialEnvelope_fromXml(el: XmlElement): m.SpatialEnvelope {
  let v_MinX: number | undefined;
  let v_MinY: number | undefined;
  let v_MaxX: number | undefined;
  let v_MaxY: number | undefined;
  let v_MinZ: number | undefined;
  let v_MaxZ: number | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "MinX") v_MinX = rt.parseDouble(x.leafText());
    else if (x.name === "MinY") v_MinY = rt.parseDouble(x.leafText());
    else if (x.name === "MaxX") v_MaxX = rt.parseDouble(x.leafText());
    else if (x.name === "MaxY") v_MaxY = rt.parseDouble(x.leafText());
    else if (x.name === "MinZ") v_MinZ = rt.parseDouble(x.leafText());
    else if (x.name === "MaxZ") v_MaxZ = rt.parseDouble(x.leafText());
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else throw new CodecError(`SpatialEnvelope: unexpected element ${x.name}`);
  }
  return {
    $type: "SpatialEnvelope",
    MinX: rt.req(v_MinX, "SpatialEnvelope.MinX"),
    MinY: rt.req(v_MinY, "SpatialEnvelope.MinY"),
    MaxX: rt.req(v_MaxX, "SpatialEnvelope.MaxX"),
    MaxY: rt.req(v_MaxY, "SpatialEnvelope.MaxY"),
    MinZ: v_MinZ,
    MaxZ: v_MaxZ,
    Crs: v_Crs,
  };
}

function IjkOption_toJson(o: m.IjkOption): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Ni = rt.req(o.Ni, "IjkOption.Ni");
  j.Nj = rt.req(o.Nj, "IjkOption.Nj");
  j.Nk = rt.req(o.Nk, "IjkOption.Nk");
  if (rt.has(o.IsTruncated)) j.IsTruncated = o.IsTruncated;
  if (rt.has(o.ColumnShape)) j.ColumnShape = o.ColumnShape;
  if (rt.has(o.PillarShape)) j.PillarShape = o.PillarShape;
  if (rt.has(o.KDirection)) j.KDirection = o.KDirection;
  if (rt.has(o.IsRightHanded)) j.IsRightHanded = o.IsRightHanded;
  if (rt.has(o.IsRadial)) j.IsRadial = o.IsRadial;
  if (rt.has(o.IsRadialComplete)) j.IsRadialComplete = o.IsRadialComplete;
  if (rt.has(o.PillarCount)) j.PillarCount = o.PillarCount;
  if (rt.has(o.ColumnCount)) j.ColumnCount = o.ColumnCount;
  if (rt.has(o.KGapCount)) j.KGapCount = o.KGapCount;
  if (rt.has(o.SplitPillarCount)) j.SplitPillarCount = o.SplitPillarCount;
  if (rt.has(o.SplitCoordinateLineCount)) j.SplitCoordinateLineCount = o.SplitCoordinateLineCount;
  if (rt.has(o.SplitNodeCount)) j.SplitNodeCount = o.SplitNodeCount;
  if (rt.has(o.NodeIsColocatedInKDirection)) j.NodeIsColocatedInKDirection = o.NodeIsColocatedInKDirection;
  if (rt.has(o.NodeIsColocatedOnKEdge)) j.NodeIsColocatedOnKEdge = o.NodeIsColocatedOnKEdge;
  return j;
}

function IjkOption_fromJson(j0: unknown): m.IjkOption {
  const j = rt.jsonObject(j0, "IjkOption");
  return {
    $type: "IjkOption",
    Ni: rt.jsonInteger(rt.get(j, "Ni", "IjkOption")),
    Nj: rt.jsonInteger(rt.get(j, "Nj", "IjkOption")),
    Nk: rt.jsonInteger(rt.get(j, "Nk", "IjkOption")),
    IsTruncated: rt.has(j.IsTruncated) ? rt.jsonBoolean(j.IsTruncated) : undefined,
    ColumnShape: rt.has(j.ColumnShape) ? rt.jsonEnum(j.ColumnShape, E_ColumnShape, "ColumnShape") as m.ColumnShape : undefined,
    PillarShape: rt.has(j.PillarShape) ? rt.jsonEnum(j.PillarShape, E_PillarShape, "PillarShape") as m.PillarShape : undefined,
    KDirection: rt.has(j.KDirection) ? rt.jsonEnum(j.KDirection, E_KDirection, "KDirection") as m.KDirection : undefined,
    IsRightHanded: rt.has(j.IsRightHanded) ? rt.jsonBoolean(j.IsRightHanded) : undefined,
    IsRadial: rt.has(j.IsRadial) ? rt.jsonBoolean(j.IsRadial) : undefined,
    IsRadialComplete: rt.has(j.IsRadialComplete) ? rt.jsonBoolean(j.IsRadialComplete) : undefined,
    PillarCount: rt.has(j.PillarCount) ? rt.jsonInteger(j.PillarCount) : undefined,
    ColumnCount: rt.has(j.ColumnCount) ? rt.jsonInteger(j.ColumnCount) : undefined,
    KGapCount: rt.has(j.KGapCount) ? rt.jsonInteger(j.KGapCount) : undefined,
    SplitPillarCount: rt.has(j.SplitPillarCount) ? rt.jsonInteger(j.SplitPillarCount) : undefined,
    SplitCoordinateLineCount: rt.has(j.SplitCoordinateLineCount) ? rt.jsonInteger(j.SplitCoordinateLineCount) : undefined,
    SplitNodeCount: rt.has(j.SplitNodeCount) ? rt.jsonInteger(j.SplitNodeCount) : undefined,
    NodeIsColocatedInKDirection: rt.has(j.NodeIsColocatedInKDirection) ? rt.jsonBoolean(j.NodeIsColocatedInKDirection) : undefined,
    NodeIsColocatedOnKEdge: rt.has(j.NodeIsColocatedOnKEdge) ? rt.jsonBoolean(j.NodeIsColocatedOnKEdge) : undefined,
  };
}

function IjkOption_toXml(o: m.IjkOption, el: XmlElement): void {
  { const x = rt.req(o.Ni, "IjkOption.Ni"); el.child(NAMESPACES.resqml, "Ni").text = rt.formatInteger(x); }
  { const x = rt.req(o.Nj, "IjkOption.Nj"); el.child(NAMESPACES.resqml, "Nj").text = rt.formatInteger(x); }
  { const x = rt.req(o.Nk, "IjkOption.Nk"); el.child(NAMESPACES.resqml, "Nk").text = rt.formatInteger(x); }
  if (rt.has(o.IsTruncated)) { const x = o.IsTruncated; el.child(NAMESPACES.resqml, "IsTruncated").text = rt.formatBoolean(x); }
  if (rt.has(o.ColumnShape)) { const x = o.ColumnShape; el.child(NAMESPACES.resqml, "ColumnShape").text = x; }
  if (rt.has(o.PillarShape)) { const x = o.PillarShape; el.child(NAMESPACES.resqml, "PillarShape").text = x; }
  if (rt.has(o.KDirection)) { const x = o.KDirection; el.child(NAMESPACES.resqml, "KDirection").text = x; }
  if (rt.has(o.IsRightHanded)) { const x = o.IsRightHanded; el.child(NAMESPACES.resqml, "IsRightHanded").text = rt.formatBoolean(x); }
  if (rt.has(o.IsRadial)) { const x = o.IsRadial; el.child(NAMESPACES.resqml, "IsRadial").text = rt.formatBoolean(x); }
  if (rt.has(o.IsRadialComplete)) { const x = o.IsRadialComplete; el.child(NAMESPACES.resqml, "IsRadialComplete").text = rt.formatBoolean(x); }
  if (rt.has(o.PillarCount)) { const x = o.PillarCount; el.child(NAMESPACES.resqml, "PillarCount").text = rt.formatInteger(x); }
  if (rt.has(o.ColumnCount)) { const x = o.ColumnCount; el.child(NAMESPACES.resqml, "ColumnCount").text = rt.formatInteger(x); }
  if (rt.has(o.KGapCount)) { const x = o.KGapCount; el.child(NAMESPACES.resqml, "KGapCount").text = rt.formatInteger(x); }
  if (rt.has(o.SplitPillarCount)) { const x = o.SplitPillarCount; el.child(NAMESPACES.resqml, "SplitPillarCount").text = rt.formatInteger(x); }
  if (rt.has(o.SplitCoordinateLineCount)) { const x = o.SplitCoordinateLineCount; el.child(NAMESPACES.resqml, "SplitCoordinateLineCount").text = rt.formatInteger(x); }
  if (rt.has(o.SplitNodeCount)) { const x = o.SplitNodeCount; el.child(NAMESPACES.resqml, "SplitNodeCount").text = rt.formatInteger(x); }
  if (rt.has(o.NodeIsColocatedInKDirection)) { const x = o.NodeIsColocatedInKDirection; el.child(NAMESPACES.resqml, "NodeIsColocatedInKDirection").text = rt.formatBoolean(x); }
  if (rt.has(o.NodeIsColocatedOnKEdge)) { const x = o.NodeIsColocatedOnKEdge; el.child(NAMESPACES.resqml, "NodeIsColocatedOnKEdge").text = rt.formatBoolean(x); }
}

function IjkOption_fromXml(el: XmlElement): m.IjkOption {
  let v_Ni: number | undefined;
  let v_Nj: number | undefined;
  let v_Nk: number | undefined;
  let v_IsTruncated: boolean | undefined;
  let v_ColumnShape: m.ColumnShape | undefined;
  let v_PillarShape: m.PillarShape | undefined;
  let v_KDirection: m.KDirection | undefined;
  let v_IsRightHanded: boolean | undefined;
  let v_IsRadial: boolean | undefined;
  let v_IsRadialComplete: boolean | undefined;
  let v_PillarCount: number | undefined;
  let v_ColumnCount: number | undefined;
  let v_KGapCount: number | undefined;
  let v_SplitPillarCount: number | undefined;
  let v_SplitCoordinateLineCount: number | undefined;
  let v_SplitNodeCount: number | undefined;
  let v_NodeIsColocatedInKDirection: boolean | undefined;
  let v_NodeIsColocatedOnKEdge: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Ni") v_Ni = rt.parseInteger(x.leafText());
    else if (x.name === "Nj") v_Nj = rt.parseInteger(x.leafText());
    else if (x.name === "Nk") v_Nk = rt.parseInteger(x.leafText());
    else if (x.name === "IsTruncated") v_IsTruncated = rt.parseBoolean(x.leafText());
    else if (x.name === "ColumnShape") v_ColumnShape = rt.textEnum(x.leafText(), E_ColumnShape, "ColumnShape") as m.ColumnShape;
    else if (x.name === "PillarShape") v_PillarShape = rt.textEnum(x.leafText(), E_PillarShape, "PillarShape") as m.PillarShape;
    else if (x.name === "KDirection") v_KDirection = rt.textEnum(x.leafText(), E_KDirection, "KDirection") as m.KDirection;
    else if (x.name === "IsRightHanded") v_IsRightHanded = rt.parseBoolean(x.leafText());
    else if (x.name === "IsRadial") v_IsRadial = rt.parseBoolean(x.leafText());
    else if (x.name === "IsRadialComplete") v_IsRadialComplete = rt.parseBoolean(x.leafText());
    else if (x.name === "PillarCount") v_PillarCount = rt.parseInteger(x.leafText());
    else if (x.name === "ColumnCount") v_ColumnCount = rt.parseInteger(x.leafText());
    else if (x.name === "KGapCount") v_KGapCount = rt.parseInteger(x.leafText());
    else if (x.name === "SplitPillarCount") v_SplitPillarCount = rt.parseInteger(x.leafText());
    else if (x.name === "SplitCoordinateLineCount") v_SplitCoordinateLineCount = rt.parseInteger(x.leafText());
    else if (x.name === "SplitNodeCount") v_SplitNodeCount = rt.parseInteger(x.leafText());
    else if (x.name === "NodeIsColocatedInKDirection") v_NodeIsColocatedInKDirection = rt.parseBoolean(x.leafText());
    else if (x.name === "NodeIsColocatedOnKEdge") v_NodeIsColocatedOnKEdge = rt.parseBoolean(x.leafText());
    else throw new CodecError(`IjkOption: unexpected element ${x.name}`);
  }
  return {
    $type: "IjkOption",
    Ni: rt.req(v_Ni, "IjkOption.Ni"),
    Nj: rt.req(v_Nj, "IjkOption.Nj"),
    Nk: rt.req(v_Nk, "IjkOption.Nk"),
    IsTruncated: v_IsTruncated,
    ColumnShape: v_ColumnShape,
    PillarShape: v_PillarShape,
    KDirection: v_KDirection,
    IsRightHanded: v_IsRightHanded,
    IsRadial: v_IsRadial,
    IsRadialComplete: v_IsRadialComplete,
    PillarCount: v_PillarCount,
    ColumnCount: v_ColumnCount,
    KGapCount: v_KGapCount,
    SplitPillarCount: v_SplitPillarCount,
    SplitCoordinateLineCount: v_SplitCoordinateLineCount,
    SplitNodeCount: v_SplitNodeCount,
    NodeIsColocatedInKDirection: v_NodeIsColocatedInKDirection,
    NodeIsColocatedOnKEdge: v_NodeIsColocatedOnKEdge,
  };
}

function PropertyFacet_toJson(o: m.PropertyFacet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Role)) j.Role = o.Role;
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  if (rt.has(o.StatisticRole)) j.StatisticRole = o.StatisticRole;
  if (rt.has(o.RegionRole)) j.RegionRole = o.RegionRole;
  if (rt.has(o.GeologicRole)) j.GeologicRole = o.GeologicRole;
  if (rt.has(o.CorrelationGroup)) j.CorrelationGroup = o.CorrelationGroup;
  if (rt.has(o.SensitivityRole)) j.SensitivityRole = o.SensitivityRole;
  if (rt.has(o.Distribution)) j.Distribution = Distribution_toJson(o.Distribution);
  if (rt.has(o.Geology)) j.Geology = GeologicDescription_toJson(o.Geology);
  if (rt.has(o.GeologicReference)) j.GeologicReference = DataObjectReference_toJson(o.GeologicReference);
  return j;
}

function PropertyFacet_fromJson(j0: unknown): m.PropertyFacet {
  const j = rt.jsonObject(j0, "PropertyFacet");
  return {
    $type: "PropertyFacet",
    Role: rt.has(j.Role) ? rt.jsonText(j.Role) : undefined,
    Kind: rt.has(j.Kind) ? rt.jsonEnum(j.Kind, E_PropertyFacetKind, "PropertyFacetKind") as m.PropertyFacetKind : undefined,
    StatisticRole: rt.has(j.StatisticRole) ? rt.jsonEnum(j.StatisticRole, E_StatisticRole, "StatisticRole") as m.StatisticRole : undefined,
    RegionRole: rt.has(j.RegionRole) ? rt.jsonEnum(j.RegionRole, E_RegionRole, "RegionRole") as m.RegionRole : undefined,
    GeologicRole: rt.has(j.GeologicRole) ? rt.jsonEnum(j.GeologicRole, E_GeologicRole, "GeologicRole") as m.GeologicRole : undefined,
    CorrelationGroup: rt.has(j.CorrelationGroup) ? rt.jsonText(j.CorrelationGroup) : undefined,
    SensitivityRole: rt.has(j.SensitivityRole) ? rt.jsonEnum(j.SensitivityRole, E_SensitivityRole, "SensitivityRole") as m.SensitivityRole : undefined,
    Distribution: rt.has(j.Distribution) ? Distribution_fromJson(j.Distribution) : undefined,
    Geology: rt.has(j.Geology) ? GeologicDescription_fromJson(j.Geology) : undefined,
    GeologicReference: rt.has(j.GeologicReference) ? DataObjectReference_fromJson(j.GeologicReference) : undefined,
  };
}

function PropertyFacet_toXml(o: m.PropertyFacet, el: XmlElement): void {
  if (rt.has(o.Role)) { const x = o.Role; el.child(NAMESPACES.resqml, "Role").text = x; }
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.resqml, "Kind").text = x; }
  if (rt.has(o.StatisticRole)) { const x = o.StatisticRole; el.child(NAMESPACES.resqml, "StatisticRole").text = x; }
  if (rt.has(o.RegionRole)) { const x = o.RegionRole; el.child(NAMESPACES.resqml, "RegionRole").text = x; }
  if (rt.has(o.GeologicRole)) { const x = o.GeologicRole; el.child(NAMESPACES.resqml, "GeologicRole").text = x; }
  if (rt.has(o.CorrelationGroup)) { const x = o.CorrelationGroup; el.child(NAMESPACES.resqml, "CorrelationGroup").text = x; }
  if (rt.has(o.SensitivityRole)) { const x = o.SensitivityRole; el.child(NAMESPACES.resqml, "SensitivityRole").text = x; }
  if (rt.has(o.Distribution)) { const x = o.Distribution; Distribution_toXml(x, el.child(NAMESPACES.resqml, "Distribution")); }
  if (rt.has(o.Geology)) { const x = o.Geology; GeologicDescription_toXml(x, el.child(NAMESPACES.resqml, "Geology")); }
  if (rt.has(o.GeologicReference)) { const x = o.GeologicReference; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "GeologicReference")); }
}

function PropertyFacet_fromXml(el: XmlElement): m.PropertyFacet {
  let v_Role: string | undefined;
  let v_Kind: m.PropertyFacetKind | undefined;
  let v_StatisticRole: m.StatisticRole | undefined;
  let v_RegionRole: m.RegionRole | undefined;
  let v_GeologicRole: m.GeologicRole | undefined;
  let v_CorrelationGroup: string | undefined;
  let v_SensitivityRole: m.SensitivityRole | undefined;
  let v_Distribution: m.Distribution | undefined;
  let v_Geology: m.GeologicDescription | undefined;
  let v_GeologicReference: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Role") v_Role = x.leafText();
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_PropertyFacetKind, "PropertyFacetKind") as m.PropertyFacetKind;
    else if (x.name === "StatisticRole") v_StatisticRole = rt.textEnum(x.leafText(), E_StatisticRole, "StatisticRole") as m.StatisticRole;
    else if (x.name === "RegionRole") v_RegionRole = rt.textEnum(x.leafText(), E_RegionRole, "RegionRole") as m.RegionRole;
    else if (x.name === "GeologicRole") v_GeologicRole = rt.textEnum(x.leafText(), E_GeologicRole, "GeologicRole") as m.GeologicRole;
    else if (x.name === "CorrelationGroup") v_CorrelationGroup = x.leafText();
    else if (x.name === "SensitivityRole") v_SensitivityRole = rt.textEnum(x.leafText(), E_SensitivityRole, "SensitivityRole") as m.SensitivityRole;
    else if (x.name === "Distribution") v_Distribution = Distribution_fromXml(x);
    else if (x.name === "Geology") v_Geology = GeologicDescription_fromXml(x);
    else if (x.name === "GeologicReference") v_GeologicReference = DataObjectReference_fromXml(x);
    else throw new CodecError(`PropertyFacet: unexpected element ${x.name}`);
  }
  return {
    $type: "PropertyFacet",
    Role: v_Role,
    Kind: v_Kind,
    StatisticRole: v_StatisticRole,
    RegionRole: v_RegionRole,
    GeologicRole: v_GeologicRole,
    CorrelationGroup: v_CorrelationGroup,
    SensitivityRole: v_SensitivityRole,
    Distribution: v_Distribution,
    Geology: v_Geology,
    GeologicReference: v_GeologicReference,
  };
}

function DistributionParameter_toJson(o: m.DistributionParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Name = rt.req(o.Name, "DistributionParameter.Name");
  j.Value = rt.req(o.Value, "DistributionParameter.Value");
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  return j;
}

function DistributionParameter_fromJson(j0: unknown): m.DistributionParameter {
  const j = rt.jsonObject(j0, "DistributionParameter");
  return {
    $type: "DistributionParameter",
    Name: rt.jsonText(rt.get(j, "Name", "DistributionParameter")),
    Value: rt.jsonDouble(rt.get(j, "Value", "DistributionParameter")),
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
  };
}

function DistributionParameter_toXml(o: m.DistributionParameter, el: XmlElement): void {
  { const x = rt.req(o.Name, "DistributionParameter.Name"); el.child(NAMESPACES.resqml, "Name").text = x; }
  { const x = rt.req(o.Value, "DistributionParameter.Value"); el.child(NAMESPACES.resqml, "Value").text = rt.formatDouble(x); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
}

function DistributionParameter_fromXml(el: XmlElement): m.DistributionParameter {
  let v_Name: string | undefined;
  let v_Value: number | undefined;
  let v_Uom: string | undefined;
  for (const x of el.children) {
    if (x.name === "Name") v_Name = x.leafText();
    else if (x.name === "Value") v_Value = rt.parseDouble(x.leafText());
    else if (x.name === "Uom") v_Uom = x.leafText();
    else throw new CodecError(`DistributionParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "DistributionParameter",
    Name: rt.req(v_Name, "DistributionParameter.Name"),
    Value: rt.req(v_Value, "DistributionParameter.Value"),
    Uom: v_Uom,
  };
}

function DistributionPercentile_toJson(o: m.DistributionPercentile): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Probability = rt.req(o.Probability, "DistributionPercentile.Probability");
  j.Value = rt.req(o.Value, "DistributionPercentile.Value");
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  return j;
}

function DistributionPercentile_fromJson(j0: unknown): m.DistributionPercentile {
  const j = rt.jsonObject(j0, "DistributionPercentile");
  return {
    $type: "DistributionPercentile",
    Probability: rt.jsonDouble(rt.get(j, "Probability", "DistributionPercentile")),
    Value: rt.jsonDouble(rt.get(j, "Value", "DistributionPercentile")),
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
  };
}

function DistributionPercentile_toXml(o: m.DistributionPercentile, el: XmlElement): void {
  { const x = rt.req(o.Probability, "DistributionPercentile.Probability"); el.child(NAMESPACES.resqml, "Probability").text = rt.formatDouble(x); }
  { const x = rt.req(o.Value, "DistributionPercentile.Value"); el.child(NAMESPACES.resqml, "Value").text = rt.formatDouble(x); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
}

function DistributionPercentile_fromXml(el: XmlElement): m.DistributionPercentile {
  let v_Probability: number | undefined;
  let v_Value: number | undefined;
  let v_Uom: string | undefined;
  for (const x of el.children) {
    if (x.name === "Probability") v_Probability = rt.parseDouble(x.leafText());
    else if (x.name === "Value") v_Value = rt.parseDouble(x.leafText());
    else if (x.name === "Uom") v_Uom = x.leafText();
    else throw new CodecError(`DistributionPercentile: unexpected element ${x.name}`);
  }
  return {
    $type: "DistributionPercentile",
    Probability: rt.req(v_Probability, "DistributionPercentile.Probability"),
    Value: rt.req(v_Value, "DistributionPercentile.Value"),
    Uom: v_Uom,
  };
}

function Distribution_toJson(o: m.Distribution): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Family = rt.req(o.Family, "Distribution.Family");
  if (o.Parameter && o.Parameter.length) j.Parameter = o.Parameter.map((x) => DistributionParameter_toJson(x));
  if (rt.has(o.Mode)) j.Mode = o.Mode;
  if (o.Percentile && o.Percentile.length) j.Percentile = o.Percentile.map((x) => DistributionPercentile_toJson(x));
  if (rt.has(o.LowerBound)) j.LowerBound = o.LowerBound;
  if (rt.has(o.UpperBound)) j.UpperBound = o.UpperBound;
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  if (rt.has(o.Values)) j.Values = DataArrayPart_toJson(o.Values);
  if (rt.has(o.Weights)) j.Weights = DataArrayPart_toJson(o.Weights);
  if (rt.has(o.CumulativeProbability)) j.CumulativeProbability = DataArrayPart_toJson(o.CumulativeProbability);
  return j;
}

function Distribution_fromJson(j0: unknown): m.Distribution {
  const j = rt.jsonObject(j0, "Distribution");
  return {
    $type: "Distribution",
    Family: rt.jsonEnum(rt.get(j, "Family", "Distribution"), E_DistributionFamily, "DistributionFamily") as m.DistributionFamily,
    Parameter: rt.has(j.Parameter) ? rt.jsonList(j.Parameter).map((x) => DistributionParameter_fromJson(x)) : [],
    Mode: rt.has(j.Mode) ? rt.jsonDouble(j.Mode) : undefined,
    Percentile: rt.has(j.Percentile) ? rt.jsonList(j.Percentile).map((x) => DistributionPercentile_fromJson(x)) : [],
    LowerBound: rt.has(j.LowerBound) ? rt.jsonDouble(j.LowerBound) : undefined,
    UpperBound: rt.has(j.UpperBound) ? rt.jsonDouble(j.UpperBound) : undefined,
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
    Values: rt.has(j.Values) ? DataArrayPart_fromJson(j.Values) : undefined,
    Weights: rt.has(j.Weights) ? DataArrayPart_fromJson(j.Weights) : undefined,
    CumulativeProbability: rt.has(j.CumulativeProbability) ? DataArrayPart_fromJson(j.CumulativeProbability) : undefined,
  };
}

function Distribution_toXml(o: m.Distribution, el: XmlElement): void {
  { const x = rt.req(o.Family, "Distribution.Family"); el.child(NAMESPACES.resqml, "Family").text = x; }
  for (const x of o.Parameter ?? []) DistributionParameter_toXml(x, el.child(NAMESPACES.resqml, "Parameter"));
  if (rt.has(o.Mode)) { const x = o.Mode; el.child(NAMESPACES.resqml, "Mode").text = rt.formatDouble(x); }
  for (const x of o.Percentile ?? []) DistributionPercentile_toXml(x, el.child(NAMESPACES.resqml, "Percentile"));
  if (rt.has(o.LowerBound)) { const x = o.LowerBound; el.child(NAMESPACES.resqml, "LowerBound").text = rt.formatDouble(x); }
  if (rt.has(o.UpperBound)) { const x = o.UpperBound; el.child(NAMESPACES.resqml, "UpperBound").text = rt.formatDouble(x); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
  if (rt.has(o.Values)) { const x = o.Values; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "Values")); }
  if (rt.has(o.Weights)) { const x = o.Weights; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "Weights")); }
  if (rt.has(o.CumulativeProbability)) { const x = o.CumulativeProbability; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "CumulativeProbability")); }
}

function Distribution_fromXml(el: XmlElement): m.Distribution {
  let v_Family: m.DistributionFamily | undefined;
  const v_Parameter: m.DistributionParameter[] = [];
  let v_Mode: number | undefined;
  const v_Percentile: m.DistributionPercentile[] = [];
  let v_LowerBound: number | undefined;
  let v_UpperBound: number | undefined;
  let v_Uom: string | undefined;
  let v_Values: m.DataArrayPart | undefined;
  let v_Weights: m.DataArrayPart | undefined;
  let v_CumulativeProbability: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "Family") v_Family = rt.textEnum(x.leafText(), E_DistributionFamily, "DistributionFamily") as m.DistributionFamily;
    else if (x.name === "Parameter") v_Parameter.push(DistributionParameter_fromXml(x));
    else if (x.name === "Mode") v_Mode = rt.parseDouble(x.leafText());
    else if (x.name === "Percentile") v_Percentile.push(DistributionPercentile_fromXml(x));
    else if (x.name === "LowerBound") v_LowerBound = rt.parseDouble(x.leafText());
    else if (x.name === "UpperBound") v_UpperBound = rt.parseDouble(x.leafText());
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "Values") v_Values = DataArrayPart_fromXml(x);
    else if (x.name === "Weights") v_Weights = DataArrayPart_fromXml(x);
    else if (x.name === "CumulativeProbability") v_CumulativeProbability = DataArrayPart_fromXml(x);
    else throw new CodecError(`Distribution: unexpected element ${x.name}`);
  }
  return {
    $type: "Distribution",
    Family: rt.req(v_Family, "Distribution.Family"),
    Parameter: v_Parameter,
    Mode: v_Mode,
    Percentile: v_Percentile,
    LowerBound: v_LowerBound,
    UpperBound: v_UpperBound,
    Uom: v_Uom,
    Values: v_Values,
    Weights: v_Weights,
    CumulativeProbability: v_CumulativeProbability,
  };
}

function UncertaintyComponent_toJson(o: m.UncertaintyComponent): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Domain = rt.req(o.Domain, "UncertaintyComponent.Domain");
  j.Distribution = Distribution_toJson(rt.req(o.Distribution, "UncertaintyComponent.Distribution"));
  if (rt.has(o.ConfidenceInterval)) j.ConfidenceInterval = o.ConfidenceInterval;
  return j;
}

function UncertaintyComponent_fromJson(j0: unknown): m.UncertaintyComponent {
  const j = rt.jsonObject(j0, "UncertaintyComponent");
  return {
    $type: "UncertaintyComponent",
    Domain: rt.jsonEnum(rt.get(j, "Domain", "UncertaintyComponent"), E_UncertaintyDomain, "UncertaintyDomain") as m.UncertaintyDomain,
    Distribution: Distribution_fromJson(rt.get(j, "Distribution", "UncertaintyComponent")),
    ConfidenceInterval: rt.has(j.ConfidenceInterval) ? rt.jsonDouble(j.ConfidenceInterval) : undefined,
  };
}

function UncertaintyComponent_toXml(o: m.UncertaintyComponent, el: XmlElement): void {
  { const x = rt.req(o.Domain, "UncertaintyComponent.Domain"); el.child(NAMESPACES.resqml, "Domain").text = x; }
  { const x = rt.req(o.Distribution, "UncertaintyComponent.Distribution"); Distribution_toXml(x, el.child(NAMESPACES.resqml, "Distribution")); }
  if (rt.has(o.ConfidenceInterval)) { const x = o.ConfidenceInterval; el.child(NAMESPACES.resqml, "ConfidenceInterval").text = rt.formatDouble(x); }
}

function UncertaintyComponent_fromXml(el: XmlElement): m.UncertaintyComponent {
  let v_Domain: m.UncertaintyDomain | undefined;
  let v_Distribution: m.Distribution | undefined;
  let v_ConfidenceInterval: number | undefined;
  for (const x of el.children) {
    if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_UncertaintyDomain, "UncertaintyDomain") as m.UncertaintyDomain;
    else if (x.name === "Distribution") v_Distribution = Distribution_fromXml(x);
    else if (x.name === "ConfidenceInterval") v_ConfidenceInterval = rt.parseDouble(x.leafText());
    else throw new CodecError(`UncertaintyComponent: unexpected element ${x.name}`);
  }
  return {
    $type: "UncertaintyComponent",
    Domain: rt.req(v_Domain, "UncertaintyComponent.Domain"),
    Distribution: rt.req(v_Distribution, "UncertaintyComponent.Distribution"),
    ConfidenceInterval: v_ConfidenceInterval,
  };
}

function ParameterCorrelation_toJson(o: m.ParameterCorrelation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.FirstParameter = rt.req(o.FirstParameter, "ParameterCorrelation.FirstParameter");
  j.SecondParameter = rt.req(o.SecondParameter, "ParameterCorrelation.SecondParameter");
  j.CorrelationCoefficient = rt.req(o.CorrelationCoefficient, "ParameterCorrelation.CorrelationCoefficient");
  if (rt.has(o.Method)) j.Method = o.Method;
  return j;
}

function ParameterCorrelation_fromJson(j0: unknown): m.ParameterCorrelation {
  const j = rt.jsonObject(j0, "ParameterCorrelation");
  return {
    $type: "ParameterCorrelation",
    FirstParameter: rt.jsonText(rt.get(j, "FirstParameter", "ParameterCorrelation")),
    SecondParameter: rt.jsonText(rt.get(j, "SecondParameter", "ParameterCorrelation")),
    CorrelationCoefficient: rt.jsonDouble(rt.get(j, "CorrelationCoefficient", "ParameterCorrelation")),
    Method: rt.has(j.Method) ? rt.jsonEnum(j.Method, E_CorrelationMethod, "CorrelationMethod") as m.CorrelationMethod : undefined,
  };
}

function ParameterCorrelation_toXml(o: m.ParameterCorrelation, el: XmlElement): void {
  { const x = rt.req(o.FirstParameter, "ParameterCorrelation.FirstParameter"); el.child(NAMESPACES.resqml, "FirstParameter").text = x; }
  { const x = rt.req(o.SecondParameter, "ParameterCorrelation.SecondParameter"); el.child(NAMESPACES.resqml, "SecondParameter").text = x; }
  { const x = rt.req(o.CorrelationCoefficient, "ParameterCorrelation.CorrelationCoefficient"); el.child(NAMESPACES.resqml, "CorrelationCoefficient").text = rt.formatDouble(x); }
  if (rt.has(o.Method)) { const x = o.Method; el.child(NAMESPACES.resqml, "Method").text = x; }
}

function ParameterCorrelation_fromXml(el: XmlElement): m.ParameterCorrelation {
  let v_FirstParameter: string | undefined;
  let v_SecondParameter: string | undefined;
  let v_CorrelationCoefficient: number | undefined;
  let v_Method: m.CorrelationMethod | undefined;
  for (const x of el.children) {
    if (x.name === "FirstParameter") v_FirstParameter = x.leafText();
    else if (x.name === "SecondParameter") v_SecondParameter = x.leafText();
    else if (x.name === "CorrelationCoefficient") v_CorrelationCoefficient = rt.parseDouble(x.leafText());
    else if (x.name === "Method") v_Method = rt.textEnum(x.leafText(), E_CorrelationMethod, "CorrelationMethod") as m.CorrelationMethod;
    else throw new CodecError(`ParameterCorrelation: unexpected element ${x.name}`);
  }
  return {
    $type: "ParameterCorrelation",
    FirstParameter: rt.req(v_FirstParameter, "ParameterCorrelation.FirstParameter"),
    SecondParameter: rt.req(v_SecondParameter, "ParameterCorrelation.SecondParameter"),
    CorrelationCoefficient: rt.req(v_CorrelationCoefficient, "ParameterCorrelation.CorrelationCoefficient"),
    Method: v_Method,
  };
}

function StratigraphicRank_toJson(o: m.StratigraphicRank): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "StratigraphicRank.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.Citation)) j.Citation = Citation_toJson(o.Citation);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  j.RankIndex = rt.req(o.RankIndex, "StratigraphicRank.RankIndex");
  if (rt.has(o.Name)) j.Name = o.Name;
  if (rt.has(o.RankKind)) j.RankKind = o.RankKind;
  if (rt.has(o.Domain)) j.Domain = o.Domain;
  if (o.StratigraphicRole && o.StratigraphicRole.length) j.StratigraphicRole = o.StratigraphicRole.map((x) => x);
  return j;
}

function StratigraphicRank_fromJson(j0: unknown): m.StratigraphicRank {
  const j = rt.jsonObject(j0, "StratigraphicRank");
  return {
    $type: "StratigraphicRank",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "StratigraphicRank")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: rt.has(j.Citation) ? Citation_fromJson(j.Citation) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    RankIndex: rt.jsonInteger(rt.get(j, "RankIndex", "StratigraphicRank")),
    Name: rt.has(j.Name) ? rt.jsonText(j.Name) : undefined,
    RankKind: rt.has(j.RankKind) ? rt.jsonEnum(j.RankKind, E_StratigraphicRankKind, "StratigraphicRankKind") as m.StratigraphicRankKind : undefined,
    Domain: rt.has(j.Domain) ? rt.jsonEnum(j.Domain, E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain : undefined,
    StratigraphicRole: rt.has(j.StratigraphicRole) ? rt.jsonList(j.StratigraphicRole).map((x) => rt.jsonEnum(x, E_StratigraphicRole, "StratigraphicRole") as m.StratigraphicRole) : [],
  };
}

function StratigraphicRank_toXml(o: m.StratigraphicRank, el: XmlElement): void {
  { const x = rt.req(o.Uuid, "StratigraphicRank.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.Citation)) { const x = o.Citation; Citation_toXml(x, el.child(NAMESPACES.resqml, "Citation")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.resqml, "ExtensionNameValue"));
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.resqml, "CustomData")); }
  { const x = rt.req(o.RankIndex, "StratigraphicRank.RankIndex"); el.child(NAMESPACES.resqml, "RankIndex").text = rt.formatInteger(x); }
  if (rt.has(o.Name)) { const x = o.Name; el.child(NAMESPACES.resqml, "Name").text = x; }
  if (rt.has(o.RankKind)) { const x = o.RankKind; el.child(NAMESPACES.resqml, "RankKind").text = x; }
  if (rt.has(o.Domain)) { const x = o.Domain; el.child(NAMESPACES.resqml, "Domain").text = x; }
  for (const x of o.StratigraphicRole ?? []) el.child(NAMESPACES.resqml, "StratigraphicRole").text = x;
}

function StratigraphicRank_fromXml(el: XmlElement): m.StratigraphicRank {
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_CustomData: m.CustomData | undefined;
  let v_RankIndex: number | undefined;
  let v_Name: string | undefined;
  let v_RankKind: m.StratigraphicRankKind | undefined;
  let v_Domain: m.InterpretationDomain | undefined;
  const v_StratigraphicRole: m.StratigraphicRole[] = [];
  for (const x of el.children) {
    if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "RankIndex") v_RankIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Name") v_Name = x.leafText();
    else if (x.name === "RankKind") v_RankKind = rt.textEnum(x.leafText(), E_StratigraphicRankKind, "StratigraphicRankKind") as m.StratigraphicRankKind;
    else if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain;
    else if (x.name === "StratigraphicRole") v_StratigraphicRole.push(rt.textEnum(x.leafText(), E_StratigraphicRole, "StratigraphicRole") as m.StratigraphicRole);
    else throw new CodecError(`StratigraphicRank: unexpected element ${x.name}`);
  }
  return {
    $type: "StratigraphicRank",
    Uuid: rt.req(v_Uuid, "StratigraphicRank.Uuid"),
    Aliases: v_Aliases,
    Citation: v_Citation,
    ExtensionNameValue: v_ExtensionNameValue,
    CustomData: v_CustomData,
    RankIndex: rt.req(v_RankIndex, "StratigraphicRank.RankIndex"),
    Name: v_Name,
    RankKind: v_RankKind,
    Domain: v_Domain,
    StratigraphicRole: v_StratigraphicRole,
  };
}

function ElementReference_toJson(o: m.ElementReference): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Owner = DataObjectReference_toJson(rt.req(o.Owner, "ElementReference.Owner"));
  j.ElementUuid = rt.req(o.ElementUuid, "ElementReference.ElementUuid");
  return j;
}

function ElementReference_fromJson(j0: unknown): m.ElementReference {
  const j = rt.jsonObject(j0, "ElementReference");
  return {
    $type: "ElementReference",
    Owner: DataObjectReference_fromJson(rt.get(j, "Owner", "ElementReference")),
    ElementUuid: rt.jsonText(rt.get(j, "ElementUuid", "ElementReference")),
  };
}

function ElementReference_toXml(o: m.ElementReference, el: XmlElement): void {
  { const x = rt.req(o.Owner, "ElementReference.Owner"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Owner")); }
  { const x = rt.req(o.ElementUuid, "ElementReference.ElementUuid"); el.child(NAMESPACES.resqml, "ElementUuid").text = x; }
}

function ElementReference_fromXml(el: XmlElement): m.ElementReference {
  let v_Owner: m.DataObjectReference | undefined;
  let v_ElementUuid: string | undefined;
  for (const x of el.children) {
    if (x.name === "Owner") v_Owner = DataObjectReference_fromXml(x);
    else if (x.name === "ElementUuid") v_ElementUuid = x.leafText();
    else throw new CodecError(`ElementReference: unexpected element ${x.name}`);
  }
  return {
    $type: "ElementReference",
    Owner: rt.req(v_Owner, "ElementReference.Owner"),
    ElementUuid: rt.req(v_ElementUuid, "ElementReference.ElementUuid"),
  };
}

function VerticalMeasurement_toJson(o: m.VerticalMeasurement): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Measurement)) j.Measurement = o.Measurement;
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  if (rt.has(o.VerticalReference)) j.VerticalReference = o.VerticalReference;
  if (rt.has(o.Path)) j.Path = o.Path;
  if (rt.has(o.Source)) j.Source = o.Source;
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  return j;
}

function VerticalMeasurement_fromJson(j0: unknown): m.VerticalMeasurement {
  const j = rt.jsonObject(j0, "VerticalMeasurement");
  return {
    $type: "VerticalMeasurement",
    Measurement: rt.has(j.Measurement) ? rt.jsonDouble(j.Measurement) : undefined,
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
    VerticalReference: rt.has(j.VerticalReference) ? rt.jsonText(j.VerticalReference) : undefined,
    Path: rt.has(j.Path) ? rt.jsonEnum(j.Path, E_VerticalMeasurementPath, "VerticalMeasurementPath") as m.VerticalMeasurementPath : undefined,
    Source: rt.has(j.Source) ? rt.jsonText(j.Source) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
  };
}

function VerticalMeasurement_toXml(o: m.VerticalMeasurement, el: XmlElement): void {
  if (rt.has(o.Measurement)) { const x = o.Measurement; el.child(NAMESPACES.resqml, "Measurement").text = rt.formatDouble(x); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
  if (rt.has(o.VerticalReference)) { const x = o.VerticalReference; el.child(NAMESPACES.resqml, "VerticalReference").text = x; }
  if (rt.has(o.Path)) { const x = o.Path; el.child(NAMESPACES.resqml, "Path").text = x; }
  if (rt.has(o.Source)) { const x = o.Source; el.child(NAMESPACES.resqml, "Source").text = x; }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
}

function VerticalMeasurement_fromXml(el: XmlElement): m.VerticalMeasurement {
  let v_Measurement: number | undefined;
  let v_Uom: string | undefined;
  let v_VerticalReference: string | undefined;
  let v_Path: m.VerticalMeasurementPath | undefined;
  let v_Source: string | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Measurement") v_Measurement = rt.parseDouble(x.leafText());
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "VerticalReference") v_VerticalReference = x.leafText();
    else if (x.name === "Path") v_Path = rt.textEnum(x.leafText(), E_VerticalMeasurementPath, "VerticalMeasurementPath") as m.VerticalMeasurementPath;
    else if (x.name === "Source") v_Source = x.leafText();
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else throw new CodecError(`VerticalMeasurement: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalMeasurement",
    Measurement: v_Measurement,
    Uom: v_Uom,
    VerticalReference: v_VerticalReference,
    Path: v_Path,
    Source: v_Source,
    Crs: v_Crs,
  };
}

function LogCurveMetadata_toJson(o: m.LogCurveMetadata): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Mnemonic)) j.Mnemonic = o.Mnemonic;
  if (rt.has(o.NullValue)) j.NullValue = o.NullValue;
  if (rt.has(o.LongName)) j.LongName = o.LongName;
  if (rt.has(o.ApiCode)) j.ApiCode = o.ApiCode;
  if (rt.has(o.ServiceCompany)) j.ServiceCompany = o.ServiceCompany;
  if (rt.has(o.LoggingToolKind)) j.LoggingToolKind = o.LoggingToolKind;
  if (rt.has(o.RunNumber)) j.RunNumber = o.RunNumber;
  if (rt.has(o.TopIndex)) j.TopIndex = measureToJson(o.TopIndex);
  if (rt.has(o.BaseIndex)) j.BaseIndex = measureToJson(o.BaseIndex);
  if (rt.has(o.PassNumber)) j.PassNumber = o.PassNumber;
  if (rt.has(o.LoggingMethod)) j.LoggingMethod = o.LoggingMethod;
  if (rt.has(o.SensorOffset)) j.SensorOffset = measureToJson(o.SensorOffset);
  return j;
}

function LogCurveMetadata_fromJson(j0: unknown): m.LogCurveMetadata {
  const j = rt.jsonObject(j0, "LogCurveMetadata");
  return {
    $type: "LogCurveMetadata",
    Mnemonic: rt.has(j.Mnemonic) ? rt.jsonText(j.Mnemonic) : undefined,
    NullValue: rt.has(j.NullValue) ? rt.jsonDouble(j.NullValue) : undefined,
    LongName: rt.has(j.LongName) ? rt.jsonText(j.LongName) : undefined,
    ApiCode: rt.has(j.ApiCode) ? rt.jsonText(j.ApiCode) : undefined,
    ServiceCompany: rt.has(j.ServiceCompany) ? rt.jsonText(j.ServiceCompany) : undefined,
    LoggingToolKind: rt.has(j.LoggingToolKind) ? rt.jsonText(j.LoggingToolKind) : undefined,
    RunNumber: rt.has(j.RunNumber) ? rt.jsonText(j.RunNumber) : undefined,
    TopIndex: rt.has(j.TopIndex) ? measureFromJson(j.TopIndex) : undefined,
    BaseIndex: rt.has(j.BaseIndex) ? measureFromJson(j.BaseIndex) : undefined,
    PassNumber: rt.has(j.PassNumber) ? rt.jsonText(j.PassNumber) : undefined,
    LoggingMethod: rt.has(j.LoggingMethod) ? rt.jsonEnum(j.LoggingMethod, E_LoggingMethod, "LoggingMethod") as m.LoggingMethod : undefined,
    SensorOffset: rt.has(j.SensorOffset) ? measureFromJson(j.SensorOffset) : undefined,
  };
}

function LogCurveMetadata_toXml(o: m.LogCurveMetadata, el: XmlElement): void {
  if (rt.has(o.Mnemonic)) { const x = o.Mnemonic; el.child(NAMESPACES.resqml, "Mnemonic").text = x; }
  if (rt.has(o.NullValue)) { const x = o.NullValue; el.child(NAMESPACES.resqml, "NullValue").text = rt.formatDouble(x); }
  if (rt.has(o.LongName)) { const x = o.LongName; el.child(NAMESPACES.resqml, "LongName").text = x; }
  if (rt.has(o.ApiCode)) { const x = o.ApiCode; el.child(NAMESPACES.resqml, "ApiCode").text = x; }
  if (rt.has(o.ServiceCompany)) { const x = o.ServiceCompany; el.child(NAMESPACES.resqml, "ServiceCompany").text = x; }
  if (rt.has(o.LoggingToolKind)) { const x = o.LoggingToolKind; el.child(NAMESPACES.resqml, "LoggingToolKind").text = x; }
  if (rt.has(o.RunNumber)) { const x = o.RunNumber; el.child(NAMESPACES.resqml, "RunNumber").text = x; }
  if (rt.has(o.TopIndex)) { const x = o.TopIndex; measureToXml(x, el.child(NAMESPACES.resqml, "TopIndex")); }
  if (rt.has(o.BaseIndex)) { const x = o.BaseIndex; measureToXml(x, el.child(NAMESPACES.resqml, "BaseIndex")); }
  if (rt.has(o.PassNumber)) { const x = o.PassNumber; el.child(NAMESPACES.resqml, "PassNumber").text = x; }
  if (rt.has(o.LoggingMethod)) { const x = o.LoggingMethod; el.child(NAMESPACES.resqml, "LoggingMethod").text = x; }
  if (rt.has(o.SensorOffset)) { const x = o.SensorOffset; measureToXml(x, el.child(NAMESPACES.resqml, "SensorOffset")); }
}

function LogCurveMetadata_fromXml(el: XmlElement): m.LogCurveMetadata {
  let v_Mnemonic: string | undefined;
  let v_NullValue: number | undefined;
  let v_LongName: string | undefined;
  let v_ApiCode: string | undefined;
  let v_ServiceCompany: string | undefined;
  let v_LoggingToolKind: string | undefined;
  let v_RunNumber: string | undefined;
  let v_TopIndex: m.Measure | undefined;
  let v_BaseIndex: m.Measure | undefined;
  let v_PassNumber: string | undefined;
  let v_LoggingMethod: m.LoggingMethod | undefined;
  let v_SensorOffset: m.Measure | undefined;
  for (const x of el.children) {
    if (x.name === "Mnemonic") v_Mnemonic = x.leafText();
    else if (x.name === "NullValue") v_NullValue = rt.parseDouble(x.leafText());
    else if (x.name === "LongName") v_LongName = x.leafText();
    else if (x.name === "ApiCode") v_ApiCode = x.leafText();
    else if (x.name === "ServiceCompany") v_ServiceCompany = x.leafText();
    else if (x.name === "LoggingToolKind") v_LoggingToolKind = x.leafText();
    else if (x.name === "RunNumber") v_RunNumber = x.leafText();
    else if (x.name === "TopIndex") v_TopIndex = measureFromXml(x);
    else if (x.name === "BaseIndex") v_BaseIndex = measureFromXml(x);
    else if (x.name === "PassNumber") v_PassNumber = x.leafText();
    else if (x.name === "LoggingMethod") v_LoggingMethod = rt.textEnum(x.leafText(), E_LoggingMethod, "LoggingMethod") as m.LoggingMethod;
    else if (x.name === "SensorOffset") v_SensorOffset = measureFromXml(x);
    else throw new CodecError(`LogCurveMetadata: unexpected element ${x.name}`);
  }
  return {
    $type: "LogCurveMetadata",
    Mnemonic: v_Mnemonic,
    NullValue: v_NullValue,
    LongName: v_LongName,
    ApiCode: v_ApiCode,
    ServiceCompany: v_ServiceCompany,
    LoggingToolKind: v_LoggingToolKind,
    RunNumber: v_RunNumber,
    TopIndex: v_TopIndex,
    BaseIndex: v_BaseIndex,
    PassNumber: v_PassNumber,
    LoggingMethod: v_LoggingMethod,
    SensorOffset: v_SensorOffset,
  };
}

function TimeAttachment_toJson(o: m.TimeAttachment): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Step)) j.Step = TimeIndex_toJson(o.Step);
  if (rt.has(o.GeologicTime)) j.GeologicTime = o.GeologicTime;
  if (rt.has(o.GeologicYearOffset)) j.GeologicYearOffset = o.GeologicYearOffset;
  if (rt.has(o.UseInterval)) j.UseInterval = o.UseInterval;
  return j;
}

function TimeAttachment_fromJson(j0: unknown): m.TimeAttachment {
  const j = rt.jsonObject(j0, "TimeAttachment");
  return {
    $type: "TimeAttachment",
    Step: rt.has(j.Step) ? TimeIndex_fromJson(j.Step) : undefined,
    GeologicTime: rt.has(j.GeologicTime) ? rt.jsonText(j.GeologicTime) : undefined,
    GeologicYearOffset: rt.has(j.GeologicYearOffset) ? rt.jsonInteger(j.GeologicYearOffset) : undefined,
    UseInterval: rt.has(j.UseInterval) ? rt.jsonBoolean(j.UseInterval) : undefined,
  };
}

function TimeAttachment_toXml(o: m.TimeAttachment, el: XmlElement): void {
  if (rt.has(o.Step)) { const x = o.Step; TimeIndex_toXml(x, el.child(NAMESPACES.resqml, "Step")); }
  if (rt.has(o.GeologicTime)) { const x = o.GeologicTime; el.child(NAMESPACES.resqml, "GeologicTime").text = x; }
  if (rt.has(o.GeologicYearOffset)) { const x = o.GeologicYearOffset; el.child(NAMESPACES.resqml, "GeologicYearOffset").text = rt.formatInteger(x); }
  if (rt.has(o.UseInterval)) { const x = o.UseInterval; el.child(NAMESPACES.resqml, "UseInterval").text = rt.formatBoolean(x); }
}

function TimeAttachment_fromXml(el: XmlElement): m.TimeAttachment {
  let v_Step: m.TimeIndex | undefined;
  let v_GeologicTime: string | undefined;
  let v_GeologicYearOffset: number | undefined;
  let v_UseInterval: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Step") v_Step = TimeIndex_fromXml(x);
    else if (x.name === "GeologicTime") v_GeologicTime = x.leafText();
    else if (x.name === "GeologicYearOffset") v_GeologicYearOffset = rt.parseInteger(x.leafText());
    else if (x.name === "UseInterval") v_UseInterval = rt.parseBoolean(x.leafText());
    else throw new CodecError(`TimeAttachment: unexpected element ${x.name}`);
  }
  return {
    $type: "TimeAttachment",
    Step: v_Step,
    GeologicTime: v_GeologicTime,
    GeologicYearOffset: v_GeologicYearOffset,
    UseInterval: v_UseInterval,
  };
}

function ReferenceSupport_toJson(o: m.ReferenceSupport): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Element)) j.Element = o.Element;
  if (rt.has(o.Representation)) j.Representation = DataObjectReference_toJson(o.Representation);
  return j;
}

function ReferenceSupport_fromJson(j0: unknown): m.ReferenceSupport {
  const j = rt.jsonObject(j0, "ReferenceSupport");
  return {
    $type: "ReferenceSupport",
    Element: rt.has(j.Element) ? rt.jsonEnum(j.Element, E_IndexableElement, "IndexableElement") as m.IndexableElement : undefined,
    Representation: rt.has(j.Representation) ? DataObjectReference_fromJson(j.Representation) : undefined,
  };
}

function ReferenceSupport_toXml(o: m.ReferenceSupport, el: XmlElement): void {
  if (rt.has(o.Element)) { const x = o.Element; el.child(NAMESPACES.resqml, "Element").text = x; }
  if (rt.has(o.Representation)) { const x = o.Representation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Representation")); }
}

function ReferenceSupport_fromXml(el: XmlElement): m.ReferenceSupport {
  let v_Element: m.IndexableElement | undefined;
  let v_Representation: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Element") v_Element = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "Representation") v_Representation = DataObjectReference_fromXml(x);
    else throw new CodecError(`ReferenceSupport: unexpected element ${x.name}`);
  }
  return {
    $type: "ReferenceSupport",
    Element: v_Element,
    Representation: v_Representation,
  };
}

function SeismicContext_toJson(o: m.SeismicContext): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Support)) j.Support = DataObjectReference_toJson(o.Support);
  if (rt.has(o.PickingKind)) j.PickingKind = o.PickingKind;
  if (rt.has(o.HorizonKind)) j.HorizonKind = o.HorizonKind;
  return j;
}

function SeismicContext_fromJson(j0: unknown): m.SeismicContext {
  const j = rt.jsonObject(j0, "SeismicContext");
  return {
    $type: "SeismicContext",
    Support: rt.has(j.Support) ? DataObjectReference_fromJson(j.Support) : undefined,
    PickingKind: rt.has(j.PickingKind) ? rt.jsonEnum(j.PickingKind, E_SeismicPickingKind, "SeismicPickingKind") as m.SeismicPickingKind : undefined,
    HorizonKind: rt.has(j.HorizonKind) ? rt.jsonEnum(j.HorizonKind, E_SeismicHorizonKind, "SeismicHorizonKind") as m.SeismicHorizonKind : undefined,
  };
}

function SeismicContext_toXml(o: m.SeismicContext, el: XmlElement): void {
  if (rt.has(o.Support)) { const x = o.Support; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Support")); }
  if (rt.has(o.PickingKind)) { const x = o.PickingKind; el.child(NAMESPACES.resqml, "PickingKind").text = x; }
  if (rt.has(o.HorizonKind)) { const x = o.HorizonKind; el.child(NAMESPACES.resqml, "HorizonKind").text = x; }
}

function SeismicContext_fromXml(el: XmlElement): m.SeismicContext {
  let v_Support: m.DataObjectReference | undefined;
  let v_PickingKind: m.SeismicPickingKind | undefined;
  let v_HorizonKind: m.SeismicHorizonKind | undefined;
  for (const x of el.children) {
    if (x.name === "Support") v_Support = DataObjectReference_fromXml(x);
    else if (x.name === "PickingKind") v_PickingKind = rt.textEnum(x.leafText(), E_SeismicPickingKind, "SeismicPickingKind") as m.SeismicPickingKind;
    else if (x.name === "HorizonKind") v_HorizonKind = rt.textEnum(x.leafText(), E_SeismicHorizonKind, "SeismicHorizonKind") as m.SeismicHorizonKind;
    else throw new CodecError(`SeismicContext: unexpected element ${x.name}`);
  }
  return {
    $type: "SeismicContext",
    Support: v_Support,
    PickingKind: v_PickingKind,
    HorizonKind: v_HorizonKind,
  };
}

function SystemEnvelope_toJson(o: m.SystemEnvelope): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Field && o.Field.length) j.Field = o.Field.map((x) => x);
  if (o.Country && o.Country.length) j.Country = o.Country.map((x) => x);
  if (o.OwnerGroup && o.OwnerGroup.length) j.OwnerGroup = o.OwnerGroup.map((x) => x);
  if (o.ViewerGroup && o.ViewerGroup.length) j.ViewerGroup = o.ViewerGroup.map((x) => x);
  if (o.LegalTags && o.LegalTags.length) j.LegalTags = o.LegalTags.map((x) => x);
  if (rt.has(o.Source)) j.Source = o.Source;
  if (rt.has(o.CurationStatus)) j.CurationStatus = o.CurationStatus;
  if (rt.has(o.SecurityClassification)) j.SecurityClassification = o.SecurityClassification;
  if (rt.has(o.IsDiscoverable)) j.IsDiscoverable = o.IsDiscoverable;
  if (o.Tags && o.Tags.length) j.Tags = o.Tags.map((x) => x);
  if (rt.has(o.StoreLastWrite)) j.StoreLastWrite = o.StoreLastWrite;
  if (rt.has(o.LifecycleStage)) j.LifecycleStage = o.LifecycleStage;
  if (rt.has(o.DataMaturity)) j.DataMaturity = o.DataMaturity;
  if (rt.has(o.ValidFrom)) j.ValidFrom = o.ValidFrom;
  if (rt.has(o.ValidTo)) j.ValidTo = o.ValidTo;
  if (rt.has(o.ChangeReason)) j.ChangeReason = o.ChangeReason;
  if (o.Supersedes && o.Supersedes.length) j.Supersedes = o.Supersedes.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.SupersededBy)) j.SupersededBy = DataObjectReference_toJson(o.SupersededBy);
  if (o.WasDerivedFrom && o.WasDerivedFrom.length) j.WasDerivedFrom = o.WasDerivedFrom.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.WasGeneratedBy)) j.WasGeneratedBy = DataObjectReference_toJson(o.WasGeneratedBy);
  if (rt.has(o.Iri)) j.Iri = o.Iri;
  return j;
}

function SystemEnvelope_fromJson(j0: unknown): m.SystemEnvelope {
  const j = rt.jsonObject(j0, "SystemEnvelope");
  return {
    $type: "SystemEnvelope",
    Field: rt.has(j.Field) ? rt.jsonList(j.Field).map((x) => rt.jsonText(x)) : [],
    Country: rt.has(j.Country) ? rt.jsonList(j.Country).map((x) => rt.jsonText(x)) : [],
    OwnerGroup: rt.has(j.OwnerGroup) ? rt.jsonList(j.OwnerGroup).map((x) => rt.jsonText(x)) : [],
    ViewerGroup: rt.has(j.ViewerGroup) ? rt.jsonList(j.ViewerGroup).map((x) => rt.jsonText(x)) : [],
    LegalTags: rt.has(j.LegalTags) ? rt.jsonList(j.LegalTags).map((x) => rt.jsonText(x)) : [],
    Source: rt.has(j.Source) ? rt.jsonText(j.Source) : undefined,
    CurationStatus: rt.has(j.CurationStatus) ? rt.jsonText(j.CurationStatus) : undefined,
    SecurityClassification: rt.has(j.SecurityClassification) ? rt.jsonText(j.SecurityClassification) : undefined,
    IsDiscoverable: rt.has(j.IsDiscoverable) ? rt.jsonBoolean(j.IsDiscoverable) : undefined,
    Tags: rt.has(j.Tags) ? rt.jsonList(j.Tags).map((x) => rt.jsonText(x)) : [],
    StoreLastWrite: rt.has(j.StoreLastWrite) ? rt.jsonText(j.StoreLastWrite) : undefined,
    LifecycleStage: rt.has(j.LifecycleStage) ? rt.jsonEnum(j.LifecycleStage, E_LifecycleStage, "LifecycleStage") as m.LifecycleStage : undefined,
    DataMaturity: rt.has(j.DataMaturity) ? rt.jsonEnum(j.DataMaturity, E_DataMaturity, "DataMaturity") as m.DataMaturity : undefined,
    ValidFrom: rt.has(j.ValidFrom) ? rt.jsonText(j.ValidFrom) : undefined,
    ValidTo: rt.has(j.ValidTo) ? rt.jsonText(j.ValidTo) : undefined,
    ChangeReason: rt.has(j.ChangeReason) ? rt.jsonText(j.ChangeReason) : undefined,
    Supersedes: rt.has(j.Supersedes) ? rt.jsonList(j.Supersedes).map((x) => DataObjectReference_fromJson(x)) : [],
    SupersededBy: rt.has(j.SupersededBy) ? DataObjectReference_fromJson(j.SupersededBy) : undefined,
    WasDerivedFrom: rt.has(j.WasDerivedFrom) ? rt.jsonList(j.WasDerivedFrom).map((x) => DataObjectReference_fromJson(x)) : [],
    WasGeneratedBy: rt.has(j.WasGeneratedBy) ? DataObjectReference_fromJson(j.WasGeneratedBy) : undefined,
    Iri: rt.has(j.Iri) ? rt.jsonText(j.Iri) : undefined,
  };
}

function SystemEnvelope_toXml(o: m.SystemEnvelope, el: XmlElement): void {
  for (const x of o.Field ?? []) el.child(NAMESPACES.resqml, "Field").text = x;
  for (const x of o.Country ?? []) el.child(NAMESPACES.resqml, "Country").text = x;
  for (const x of o.OwnerGroup ?? []) el.child(NAMESPACES.resqml, "OwnerGroup").text = x;
  for (const x of o.ViewerGroup ?? []) el.child(NAMESPACES.resqml, "ViewerGroup").text = x;
  for (const x of o.LegalTags ?? []) el.child(NAMESPACES.resqml, "LegalTags").text = x;
  if (rt.has(o.Source)) { const x = o.Source; el.child(NAMESPACES.resqml, "Source").text = x; }
  if (rt.has(o.CurationStatus)) { const x = o.CurationStatus; el.child(NAMESPACES.resqml, "CurationStatus").text = x; }
  if (rt.has(o.SecurityClassification)) { const x = o.SecurityClassification; el.child(NAMESPACES.resqml, "SecurityClassification").text = x; }
  if (rt.has(o.IsDiscoverable)) { const x = o.IsDiscoverable; el.child(NAMESPACES.resqml, "IsDiscoverable").text = rt.formatBoolean(x); }
  for (const x of o.Tags ?? []) el.child(NAMESPACES.resqml, "Tags").text = x;
  if (rt.has(o.StoreLastWrite)) { const x = o.StoreLastWrite; el.child(NAMESPACES.resqml, "StoreLastWrite").text = x; }
  if (rt.has(o.LifecycleStage)) { const x = o.LifecycleStage; el.child(NAMESPACES.resqml, "LifecycleStage").text = x; }
  if (rt.has(o.DataMaturity)) { const x = o.DataMaturity; el.child(NAMESPACES.resqml, "DataMaturity").text = x; }
  if (rt.has(o.ValidFrom)) { const x = o.ValidFrom; el.child(NAMESPACES.resqml, "ValidFrom").text = x; }
  if (rt.has(o.ValidTo)) { const x = o.ValidTo; el.child(NAMESPACES.resqml, "ValidTo").text = x; }
  if (rt.has(o.ChangeReason)) { const x = o.ChangeReason; el.child(NAMESPACES.resqml, "ChangeReason").text = x; }
  for (const x of o.Supersedes ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Supersedes"));
  if (rt.has(o.SupersededBy)) { const x = o.SupersededBy; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupersededBy")); }
  for (const x of o.WasDerivedFrom ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WasDerivedFrom"));
  if (rt.has(o.WasGeneratedBy)) { const x = o.WasGeneratedBy; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WasGeneratedBy")); }
  if (rt.has(o.Iri)) { const x = o.Iri; el.child(NAMESPACES.resqml, "Iri").text = x; }
}

function SystemEnvelope_fromXml(el: XmlElement): m.SystemEnvelope {
  const v_Field: string[] = [];
  const v_Country: string[] = [];
  const v_OwnerGroup: string[] = [];
  const v_ViewerGroup: string[] = [];
  const v_LegalTags: string[] = [];
  let v_Source: string | undefined;
  let v_CurationStatus: string | undefined;
  let v_SecurityClassification: string | undefined;
  let v_IsDiscoverable: boolean | undefined;
  const v_Tags: string[] = [];
  let v_StoreLastWrite: string | undefined;
  let v_LifecycleStage: m.LifecycleStage | undefined;
  let v_DataMaturity: m.DataMaturity | undefined;
  let v_ValidFrom: string | undefined;
  let v_ValidTo: string | undefined;
  let v_ChangeReason: string | undefined;
  const v_Supersedes: m.DataObjectReference[] = [];
  let v_SupersededBy: m.DataObjectReference | undefined;
  const v_WasDerivedFrom: m.DataObjectReference[] = [];
  let v_WasGeneratedBy: m.DataObjectReference | undefined;
  let v_Iri: string | undefined;
  for (const x of el.children) {
    if (x.name === "Field") v_Field.push(x.leafText());
    else if (x.name === "Country") v_Country.push(x.leafText());
    else if (x.name === "OwnerGroup") v_OwnerGroup.push(x.leafText());
    else if (x.name === "ViewerGroup") v_ViewerGroup.push(x.leafText());
    else if (x.name === "LegalTags") v_LegalTags.push(x.leafText());
    else if (x.name === "Source") v_Source = x.leafText();
    else if (x.name === "CurationStatus") v_CurationStatus = x.leafText();
    else if (x.name === "SecurityClassification") v_SecurityClassification = x.leafText();
    else if (x.name === "IsDiscoverable") v_IsDiscoverable = rt.parseBoolean(x.leafText());
    else if (x.name === "Tags") v_Tags.push(x.leafText());
    else if (x.name === "StoreLastWrite") v_StoreLastWrite = x.leafText();
    else if (x.name === "LifecycleStage") v_LifecycleStage = rt.textEnum(x.leafText(), E_LifecycleStage, "LifecycleStage") as m.LifecycleStage;
    else if (x.name === "DataMaturity") v_DataMaturity = rt.textEnum(x.leafText(), E_DataMaturity, "DataMaturity") as m.DataMaturity;
    else if (x.name === "ValidFrom") v_ValidFrom = x.leafText();
    else if (x.name === "ValidTo") v_ValidTo = x.leafText();
    else if (x.name === "ChangeReason") v_ChangeReason = x.leafText();
    else if (x.name === "Supersedes") v_Supersedes.push(DataObjectReference_fromXml(x));
    else if (x.name === "SupersededBy") v_SupersededBy = DataObjectReference_fromXml(x);
    else if (x.name === "WasDerivedFrom") v_WasDerivedFrom.push(DataObjectReference_fromXml(x));
    else if (x.name === "WasGeneratedBy") v_WasGeneratedBy = DataObjectReference_fromXml(x);
    else if (x.name === "Iri") v_Iri = x.leafText();
    else throw new CodecError(`SystemEnvelope: unexpected element ${x.name}`);
  }
  return {
    $type: "SystemEnvelope",
    Field: v_Field,
    Country: v_Country,
    OwnerGroup: v_OwnerGroup,
    ViewerGroup: v_ViewerGroup,
    LegalTags: v_LegalTags,
    Source: v_Source,
    CurationStatus: v_CurationStatus,
    SecurityClassification: v_SecurityClassification,
    IsDiscoverable: v_IsDiscoverable,
    Tags: v_Tags,
    StoreLastWrite: v_StoreLastWrite,
    LifecycleStage: v_LifecycleStage,
    DataMaturity: v_DataMaturity,
    ValidFrom: v_ValidFrom,
    ValidTo: v_ValidTo,
    ChangeReason: v_ChangeReason,
    Supersedes: v_Supersedes,
    SupersededBy: v_SupersededBy,
    WasDerivedFrom: v_WasDerivedFrom,
    WasGeneratedBy: v_WasGeneratedBy,
    Iri: v_Iri,
  };
}

function BoundaryFeature_toJson(o: m.BoundaryFeature): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "BoundaryFeature.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "BoundaryFeature.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "BoundaryFeature.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  return j;
}

function BoundaryFeature_fromJson(j0: unknown): m.BoundaryFeature {
  const j = rt.jsonObject(j0, "BoundaryFeature");
  return {
    $type: "BoundaryFeature",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "BoundaryFeature")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "BoundaryFeature")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "BoundaryFeature")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
    Kind: rt.has(j.Kind) ? rt.jsonEnum(j.Kind, E_BoundaryKind, "BoundaryKind") as m.BoundaryKind : undefined,
  };
}

function BoundaryFeature_toXml(o: m.BoundaryFeature, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "BoundaryFeature.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "BoundaryFeature.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "BoundaryFeature.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.resqml, "Kind").text = x; }
}

function BoundaryFeature_fromXml(el: XmlElement): m.BoundaryFeature {
  const v_Uuid: string = rt.req(el.get("uuid"), "BoundaryFeature.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "BoundaryFeature.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  let v_Kind: m.BoundaryKind | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_BoundaryKind, "BoundaryKind") as m.BoundaryKind;
    else throw new CodecError(`BoundaryFeature: unexpected element ${x.name}`);
  }
  return {
    $type: "BoundaryFeature",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "BoundaryFeature.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
    Kind: v_Kind,
  };
}

function Wellbore_toJson(o: m.Wellbore): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "Wellbore.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "Wellbore.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "Wellbore.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  if (rt.has(o.WitsmlWellbore)) j.WitsmlWellbore = DataObjectReference_toJson(o.WitsmlWellbore);
  if (rt.has(o.WitsmlWell)) j.WitsmlWell = DataObjectReference_toJson(o.WitsmlWell);
  if (rt.has(o.UniqueIdentifier)) j.UniqueIdentifier = o.UniqueIdentifier;
  if (rt.has(o.Operator)) j.Operator = o.Operator;
  if (rt.has(o.SpudDate)) j.SpudDate = o.SpudDate;
  if (rt.has(o.Datum)) j.Datum = VerticalMeasurement_toJson(o.Datum);
  if (rt.has(o.Status)) j.Status = o.Status;
  if (rt.has(o.OpeningState)) j.OpeningState = o.OpeningState;
  if (rt.has(o.ActivityPhase)) j.ActivityPhase = o.ActivityPhase;
  if (rt.has(o.IsDrilled)) j.IsDrilled = o.IsDrilled;
  return j;
}

function Wellbore_fromJson(j0: unknown): m.Wellbore {
  const j = rt.jsonObject(j0, "Wellbore");
  return {
    $type: "Wellbore",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "Wellbore")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "Wellbore")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "Wellbore")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
    WitsmlWellbore: rt.has(j.WitsmlWellbore) ? DataObjectReference_fromJson(j.WitsmlWellbore) : undefined,
    WitsmlWell: rt.has(j.WitsmlWell) ? DataObjectReference_fromJson(j.WitsmlWell) : undefined,
    UniqueIdentifier: rt.has(j.UniqueIdentifier) ? rt.jsonText(j.UniqueIdentifier) : undefined,
    Operator: rt.has(j.Operator) ? rt.jsonText(j.Operator) : undefined,
    SpudDate: rt.has(j.SpudDate) ? rt.jsonText(j.SpudDate) : undefined,
    Datum: rt.has(j.Datum) ? VerticalMeasurement_fromJson(j.Datum) : undefined,
    Status: rt.has(j.Status) ? rt.jsonEnum(j.Status, E_WellStatus, "WellStatus") as m.WellStatus : undefined,
    OpeningState: rt.has(j.OpeningState) ? rt.jsonEnum(j.OpeningState, E_WellboreOpeningState, "WellboreOpeningState") as m.WellboreOpeningState : undefined,
    ActivityPhase: rt.has(j.ActivityPhase) ? rt.jsonEnum(j.ActivityPhase, E_WellActivityPhase, "WellActivityPhase") as m.WellActivityPhase : undefined,
    IsDrilled: rt.has(j.IsDrilled) ? rt.jsonBoolean(j.IsDrilled) : undefined,
  };
}

function Wellbore_toXml(o: m.Wellbore, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "Wellbore.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "Wellbore.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "Wellbore.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
  if (rt.has(o.WitsmlWellbore)) { const x = o.WitsmlWellbore; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlWellbore")); }
  if (rt.has(o.WitsmlWell)) { const x = o.WitsmlWell; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlWell")); }
  if (rt.has(o.UniqueIdentifier)) { const x = o.UniqueIdentifier; el.child(NAMESPACES.resqml, "UniqueIdentifier").text = x; }
  if (rt.has(o.Operator)) { const x = o.Operator; el.child(NAMESPACES.resqml, "Operator").text = x; }
  if (rt.has(o.SpudDate)) { const x = o.SpudDate; el.child(NAMESPACES.resqml, "SpudDate").text = x; }
  if (rt.has(o.Datum)) { const x = o.Datum; VerticalMeasurement_toXml(x, el.child(NAMESPACES.resqml, "Datum")); }
  if (rt.has(o.Status)) { const x = o.Status; el.child(NAMESPACES.resqml, "Status").text = x; }
  if (rt.has(o.OpeningState)) { const x = o.OpeningState; el.child(NAMESPACES.resqml, "OpeningState").text = x; }
  if (rt.has(o.ActivityPhase)) { const x = o.ActivityPhase; el.child(NAMESPACES.resqml, "ActivityPhase").text = x; }
  if (rt.has(o.IsDrilled)) { const x = o.IsDrilled; el.child(NAMESPACES.resqml, "IsDrilled").text = rt.formatBoolean(x); }
}

function Wellbore_fromXml(el: XmlElement): m.Wellbore {
  const v_Uuid: string = rt.req(el.get("uuid"), "Wellbore.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "Wellbore.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  let v_WitsmlWellbore: m.DataObjectReference | undefined;
  let v_WitsmlWell: m.DataObjectReference | undefined;
  let v_UniqueIdentifier: string | undefined;
  let v_Operator: string | undefined;
  let v_SpudDate: string | undefined;
  let v_Datum: m.VerticalMeasurement | undefined;
  let v_Status: m.WellStatus | undefined;
  let v_OpeningState: m.WellboreOpeningState | undefined;
  let v_ActivityPhase: m.WellActivityPhase | undefined;
  let v_IsDrilled: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else if (x.name === "WitsmlWellbore") v_WitsmlWellbore = DataObjectReference_fromXml(x);
    else if (x.name === "WitsmlWell") v_WitsmlWell = DataObjectReference_fromXml(x);
    else if (x.name === "UniqueIdentifier") v_UniqueIdentifier = x.leafText();
    else if (x.name === "Operator") v_Operator = x.leafText();
    else if (x.name === "SpudDate") v_SpudDate = x.leafText();
    else if (x.name === "Datum") v_Datum = VerticalMeasurement_fromXml(x);
    else if (x.name === "Status") v_Status = rt.textEnum(x.leafText(), E_WellStatus, "WellStatus") as m.WellStatus;
    else if (x.name === "OpeningState") v_OpeningState = rt.textEnum(x.leafText(), E_WellboreOpeningState, "WellboreOpeningState") as m.WellboreOpeningState;
    else if (x.name === "ActivityPhase") v_ActivityPhase = rt.textEnum(x.leafText(), E_WellActivityPhase, "WellActivityPhase") as m.WellActivityPhase;
    else if (x.name === "IsDrilled") v_IsDrilled = rt.parseBoolean(x.leafText());
    else throw new CodecError(`Wellbore: unexpected element ${x.name}`);
  }
  return {
    $type: "Wellbore",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "Wellbore.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
    WitsmlWellbore: v_WitsmlWellbore,
    WitsmlWell: v_WitsmlWell,
    UniqueIdentifier: v_UniqueIdentifier,
    Operator: v_Operator,
    SpudDate: v_SpudDate,
    Datum: v_Datum,
    Status: v_Status,
    OpeningState: v_OpeningState,
    ActivityPhase: v_ActivityPhase,
    IsDrilled: v_IsDrilled,
  };
}

function SeismicLatticeFeature_toJson(o: m.SeismicLatticeFeature): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "SeismicLatticeFeature.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "SeismicLatticeFeature.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "SeismicLatticeFeature.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  if (rt.has(o.FirstInlineIndex)) j.FirstInlineIndex = o.FirstInlineIndex;
  if (rt.has(o.InlineIndexIncrement)) j.InlineIndexIncrement = o.InlineIndexIncrement;
  if (rt.has(o.InlineCount)) j.InlineCount = o.InlineCount;
  if (rt.has(o.FirstCrosslineIndex)) j.FirstCrosslineIndex = o.FirstCrosslineIndex;
  if (rt.has(o.CrosslineIndexIncrement)) j.CrosslineIndexIncrement = o.CrosslineIndexIncrement;
  if (rt.has(o.CrosslineCount)) j.CrosslineCount = o.CrosslineCount;
  if (rt.has(o.InlineLabels)) j.InlineLabels = DataArrayPart_toJson(o.InlineLabels);
  if (rt.has(o.CrosslineLabels)) j.CrosslineLabels = DataArrayPart_toJson(o.CrosslineLabels);
  if (rt.has(o.IsPartOf)) j.IsPartOf = DataObjectReference_toJson(o.IsPartOf);
  if (rt.has(o.AcquisitionMethod)) j.AcquisitionMethod = o.AcquisitionMethod;
  if (rt.has(o.CoveragePercent)) j.CoveragePercent = o.CoveragePercent;
  if (rt.has(o.SurveyReference)) j.SurveyReference = DataObjectReference_toJson(o.SurveyReference);
  if (rt.has(o.AcquisitionDate)) j.AcquisitionDate = o.AcquisitionDate;
  return j;
}

function SeismicLatticeFeature_fromJson(j0: unknown): m.SeismicLatticeFeature {
  const j = rt.jsonObject(j0, "SeismicLatticeFeature");
  return {
    $type: "SeismicLatticeFeature",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "SeismicLatticeFeature")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "SeismicLatticeFeature")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "SeismicLatticeFeature")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
    FirstInlineIndex: rt.has(j.FirstInlineIndex) ? rt.jsonInteger(j.FirstInlineIndex) : undefined,
    InlineIndexIncrement: rt.has(j.InlineIndexIncrement) ? rt.jsonInteger(j.InlineIndexIncrement) : undefined,
    InlineCount: rt.has(j.InlineCount) ? rt.jsonInteger(j.InlineCount) : undefined,
    FirstCrosslineIndex: rt.has(j.FirstCrosslineIndex) ? rt.jsonInteger(j.FirstCrosslineIndex) : undefined,
    CrosslineIndexIncrement: rt.has(j.CrosslineIndexIncrement) ? rt.jsonInteger(j.CrosslineIndexIncrement) : undefined,
    CrosslineCount: rt.has(j.CrosslineCount) ? rt.jsonInteger(j.CrosslineCount) : undefined,
    InlineLabels: rt.has(j.InlineLabels) ? DataArrayPart_fromJson(j.InlineLabels) : undefined,
    CrosslineLabels: rt.has(j.CrosslineLabels) ? DataArrayPart_fromJson(j.CrosslineLabels) : undefined,
    IsPartOf: rt.has(j.IsPartOf) ? DataObjectReference_fromJson(j.IsPartOf) : undefined,
    AcquisitionMethod: rt.has(j.AcquisitionMethod) ? rt.jsonEnum(j.AcquisitionMethod, E_SeismicAcquisitionMethod, "SeismicAcquisitionMethod") as m.SeismicAcquisitionMethod : undefined,
    CoveragePercent: rt.has(j.CoveragePercent) ? rt.jsonDouble(j.CoveragePercent) : undefined,
    SurveyReference: rt.has(j.SurveyReference) ? DataObjectReference_fromJson(j.SurveyReference) : undefined,
    AcquisitionDate: rt.has(j.AcquisitionDate) ? rt.jsonText(j.AcquisitionDate) : undefined,
  };
}

function SeismicLatticeFeature_toXml(o: m.SeismicLatticeFeature, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "SeismicLatticeFeature.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "SeismicLatticeFeature.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "SeismicLatticeFeature.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
  if (rt.has(o.FirstInlineIndex)) { const x = o.FirstInlineIndex; el.child(NAMESPACES.resqml, "FirstInlineIndex").text = rt.formatInteger(x); }
  if (rt.has(o.InlineIndexIncrement)) { const x = o.InlineIndexIncrement; el.child(NAMESPACES.resqml, "InlineIndexIncrement").text = rt.formatInteger(x); }
  if (rt.has(o.InlineCount)) { const x = o.InlineCount; el.child(NAMESPACES.resqml, "InlineCount").text = rt.formatInteger(x); }
  if (rt.has(o.FirstCrosslineIndex)) { const x = o.FirstCrosslineIndex; el.child(NAMESPACES.resqml, "FirstCrosslineIndex").text = rt.formatInteger(x); }
  if (rt.has(o.CrosslineIndexIncrement)) { const x = o.CrosslineIndexIncrement; el.child(NAMESPACES.resqml, "CrosslineIndexIncrement").text = rt.formatInteger(x); }
  if (rt.has(o.CrosslineCount)) { const x = o.CrosslineCount; el.child(NAMESPACES.resqml, "CrosslineCount").text = rt.formatInteger(x); }
  if (rt.has(o.InlineLabels)) { const x = o.InlineLabels; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "InlineLabels")); }
  if (rt.has(o.CrosslineLabels)) { const x = o.CrosslineLabels; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "CrosslineLabels")); }
  if (rt.has(o.IsPartOf)) { const x = o.IsPartOf; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "IsPartOf")); }
  if (rt.has(o.AcquisitionMethod)) { const x = o.AcquisitionMethod; el.child(NAMESPACES.resqml, "AcquisitionMethod").text = x; }
  if (rt.has(o.CoveragePercent)) { const x = o.CoveragePercent; el.child(NAMESPACES.resqml, "CoveragePercent").text = rt.formatDouble(x); }
  if (rt.has(o.SurveyReference)) { const x = o.SurveyReference; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SurveyReference")); }
  if (rt.has(o.AcquisitionDate)) { const x = o.AcquisitionDate; el.child(NAMESPACES.resqml, "AcquisitionDate").text = x; }
}

function SeismicLatticeFeature_fromXml(el: XmlElement): m.SeismicLatticeFeature {
  const v_Uuid: string = rt.req(el.get("uuid"), "SeismicLatticeFeature.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "SeismicLatticeFeature.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  let v_FirstInlineIndex: number | undefined;
  let v_InlineIndexIncrement: number | undefined;
  let v_InlineCount: number | undefined;
  let v_FirstCrosslineIndex: number | undefined;
  let v_CrosslineIndexIncrement: number | undefined;
  let v_CrosslineCount: number | undefined;
  let v_InlineLabels: m.DataArrayPart | undefined;
  let v_CrosslineLabels: m.DataArrayPart | undefined;
  let v_IsPartOf: m.DataObjectReference | undefined;
  let v_AcquisitionMethod: m.SeismicAcquisitionMethod | undefined;
  let v_CoveragePercent: number | undefined;
  let v_SurveyReference: m.DataObjectReference | undefined;
  let v_AcquisitionDate: string | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else if (x.name === "FirstInlineIndex") v_FirstInlineIndex = rt.parseInteger(x.leafText());
    else if (x.name === "InlineIndexIncrement") v_InlineIndexIncrement = rt.parseInteger(x.leafText());
    else if (x.name === "InlineCount") v_InlineCount = rt.parseInteger(x.leafText());
    else if (x.name === "FirstCrosslineIndex") v_FirstCrosslineIndex = rt.parseInteger(x.leafText());
    else if (x.name === "CrosslineIndexIncrement") v_CrosslineIndexIncrement = rt.parseInteger(x.leafText());
    else if (x.name === "CrosslineCount") v_CrosslineCount = rt.parseInteger(x.leafText());
    else if (x.name === "InlineLabels") v_InlineLabels = DataArrayPart_fromXml(x);
    else if (x.name === "CrosslineLabels") v_CrosslineLabels = DataArrayPart_fromXml(x);
    else if (x.name === "IsPartOf") v_IsPartOf = DataObjectReference_fromXml(x);
    else if (x.name === "AcquisitionMethod") v_AcquisitionMethod = rt.textEnum(x.leafText(), E_SeismicAcquisitionMethod, "SeismicAcquisitionMethod") as m.SeismicAcquisitionMethod;
    else if (x.name === "CoveragePercent") v_CoveragePercent = rt.parseDouble(x.leafText());
    else if (x.name === "SurveyReference") v_SurveyReference = DataObjectReference_fromXml(x);
    else if (x.name === "AcquisitionDate") v_AcquisitionDate = x.leafText();
    else throw new CodecError(`SeismicLatticeFeature: unexpected element ${x.name}`);
  }
  return {
    $type: "SeismicLatticeFeature",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "SeismicLatticeFeature.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
    FirstInlineIndex: v_FirstInlineIndex,
    InlineIndexIncrement: v_InlineIndexIncrement,
    InlineCount: v_InlineCount,
    FirstCrosslineIndex: v_FirstCrosslineIndex,
    CrosslineIndexIncrement: v_CrosslineIndexIncrement,
    CrosslineCount: v_CrosslineCount,
    InlineLabels: v_InlineLabels,
    CrosslineLabels: v_CrosslineLabels,
    IsPartOf: v_IsPartOf,
    AcquisitionMethod: v_AcquisitionMethod,
    CoveragePercent: v_CoveragePercent,
    SurveyReference: v_SurveyReference,
    AcquisitionDate: v_AcquisitionDate,
  };
}

function ModelInterpretation_toJson(o: m.ModelInterpretation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ModelInterpretation.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ModelInterpretation.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ModelInterpretation.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  j.Kind = rt.req(o.Kind, "ModelInterpretation.Kind");
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Domain)) j.Domain = o.Domain;
  if (rt.has(o.Case)) j.Case = o.Case;
  if (rt.has(o.RealizationIndex)) j.RealizationIndex = o.RealizationIndex;
  if (rt.has(o.OrderingCriteria)) j.OrderingCriteria = o.OrderingCriteria;
  if (rt.has(o.TectonicSetting)) j.TectonicSetting = o.TectonicSetting;
  if (o.Fault && o.Fault.length) j.Fault = o.Fault.map((x) => FaultReading_toJson(x));
  if (o.Boundary && o.Boundary.length) j.Boundary = o.Boundary.map((x) => BoundaryReading_toJson(x));
  if (o.Unit && o.Unit.length) j.Unit = o.Unit.map((x) => UnitReading_toJson(x));
  if (o.Rank && o.Rank.length) j.Rank = o.Rank.map((x) => StratigraphicRank_toJson(x));
  if (o.Member && o.Member.length) j.Member = o.Member.map((x) => FeatureReading_toJson(x));
  if (o.Contact && o.Contact.length) j.Contact = o.Contact.map((x) => BinaryContact_toJson(x));
  if (o.TopFrontier && o.TopFrontier.length) j.TopFrontier = o.TopFrontier.map((x) => DataObjectReference_toJson(x));
  if (o.BottomFrontier && o.BottomFrontier.length) j.BottomFrontier = o.BottomFrontier.map((x) => DataObjectReference_toJson(x));
  if (o.SideFrontier && o.SideFrontier.length) j.SideFrontier = o.SideFrontier.map((x) => DataObjectReference_toJson(x));
  if (o.SubInterpretation && o.SubInterpretation.length) j.SubInterpretation = o.SubInterpretation.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.OccurrenceOf)) j.OccurrenceOf = ElementReference_toJson(o.OccurrenceOf);
  return j;
}

function ModelInterpretation_fromJson(j0: unknown): m.ModelInterpretation {
  const j = rt.jsonObject(j0, "ModelInterpretation");
  return {
    $type: "ModelInterpretation",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ModelInterpretation")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ModelInterpretation")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ModelInterpretation")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Kind: rt.jsonEnum(rt.get(j, "Kind", "ModelInterpretation"), E_ModelKind, "ModelKind") as m.ModelKind,
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Domain: rt.has(j.Domain) ? rt.jsonEnum(j.Domain, E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain : undefined,
    Case: rt.has(j.Case) ? rt.jsonEnum(j.Case, E_CaseKind, "CaseKind") as m.CaseKind : undefined,
    RealizationIndex: rt.has(j.RealizationIndex) ? rt.jsonInteger(j.RealizationIndex) : undefined,
    OrderingCriteria: rt.has(j.OrderingCriteria) ? rt.jsonEnum(j.OrderingCriteria, E_OrderingCriteria, "OrderingCriteria") as m.OrderingCriteria : undefined,
    TectonicSetting: rt.has(j.TectonicSetting) ? rt.jsonText(j.TectonicSetting) : undefined,
    Fault: rt.has(j.Fault) ? rt.jsonList(j.Fault).map((x) => FaultReading_fromJson(x)) : [],
    Boundary: rt.has(j.Boundary) ? rt.jsonList(j.Boundary).map((x) => BoundaryReading_fromJson(x)) : [],
    Unit: rt.has(j.Unit) ? rt.jsonList(j.Unit).map((x) => UnitReading_fromJson(x)) : [],
    Rank: rt.has(j.Rank) ? rt.jsonList(j.Rank).map((x) => StratigraphicRank_fromJson(x)) : [],
    Member: rt.has(j.Member) ? rt.jsonList(j.Member).map((x) => FeatureReading_fromJson(x)) : [],
    Contact: rt.has(j.Contact) ? rt.jsonList(j.Contact).map((x) => BinaryContact_fromJson(x)) : [],
    TopFrontier: rt.has(j.TopFrontier) ? rt.jsonList(j.TopFrontier).map((x) => DataObjectReference_fromJson(x)) : [],
    BottomFrontier: rt.has(j.BottomFrontier) ? rt.jsonList(j.BottomFrontier).map((x) => DataObjectReference_fromJson(x)) : [],
    SideFrontier: rt.has(j.SideFrontier) ? rt.jsonList(j.SideFrontier).map((x) => DataObjectReference_fromJson(x)) : [],
    SubInterpretation: rt.has(j.SubInterpretation) ? rt.jsonList(j.SubInterpretation).map((x) => DataObjectReference_fromJson(x)) : [],
    OccurrenceOf: rt.has(j.OccurrenceOf) ? ElementReference_fromJson(j.OccurrenceOf) : undefined,
  };
}

function ModelInterpretation_toXml(o: m.ModelInterpretation, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ModelInterpretation.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ModelInterpretation.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ModelInterpretation.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  { const x = rt.req(o.Kind, "ModelInterpretation.Kind"); el.child(NAMESPACES.resqml, "Kind").text = x; }
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Domain)) { const x = o.Domain; el.child(NAMESPACES.resqml, "Domain").text = x; }
  if (rt.has(o.Case)) { const x = o.Case; el.child(NAMESPACES.resqml, "Case").text = x; }
  if (rt.has(o.RealizationIndex)) { const x = o.RealizationIndex; el.child(NAMESPACES.resqml, "RealizationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.OrderingCriteria)) { const x = o.OrderingCriteria; el.child(NAMESPACES.resqml, "OrderingCriteria").text = x; }
  if (rt.has(o.TectonicSetting)) { const x = o.TectonicSetting; el.child(NAMESPACES.resqml, "TectonicSetting").text = x; }
  for (const x of o.Fault ?? []) FaultReading_toXml(x, el.child(NAMESPACES.resqml, "Fault"));
  for (const x of o.Boundary ?? []) BoundaryReading_toXml(x, el.child(NAMESPACES.resqml, "Boundary"));
  for (const x of o.Unit ?? []) UnitReading_toXml(x, el.child(NAMESPACES.resqml, "Unit"));
  for (const x of o.Rank ?? []) StratigraphicRank_toXml(x, el.child(NAMESPACES.resqml, "Rank"));
  for (const x of o.Member ?? []) FeatureReading_toXml(x, el.child(NAMESPACES.resqml, "Member"));
  for (const x of o.Contact ?? []) BinaryContact_toXml(x, el.child(NAMESPACES.resqml, "Contact"));
  for (const x of o.TopFrontier ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TopFrontier"));
  for (const x of o.BottomFrontier ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "BottomFrontier"));
  for (const x of o.SideFrontier ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SideFrontier"));
  for (const x of o.SubInterpretation ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SubInterpretation"));
  if (rt.has(o.OccurrenceOf)) { const x = o.OccurrenceOf; ElementReference_toXml(x, el.child(NAMESPACES.resqml, "OccurrenceOf")); }
}

function ModelInterpretation_fromXml(el: XmlElement): m.ModelInterpretation {
  const v_Uuid: string = rt.req(el.get("uuid"), "ModelInterpretation.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ModelInterpretation.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_Kind: m.ModelKind | undefined;
  let v_Feature: m.DataObjectReference | undefined;
  let v_Domain: m.InterpretationDomain | undefined;
  let v_Case: m.CaseKind | undefined;
  let v_RealizationIndex: number | undefined;
  let v_OrderingCriteria: m.OrderingCriteria | undefined;
  let v_TectonicSetting: string | undefined;
  const v_Fault: m.FaultReading[] = [];
  const v_Boundary: m.BoundaryReading[] = [];
  const v_Unit: m.UnitReading[] = [];
  const v_Rank: m.StratigraphicRank[] = [];
  const v_Member: m.FeatureReading[] = [];
  const v_Contact: m.BinaryContact[] = [];
  const v_TopFrontier: m.DataObjectReference[] = [];
  const v_BottomFrontier: m.DataObjectReference[] = [];
  const v_SideFrontier: m.DataObjectReference[] = [];
  const v_SubInterpretation: m.DataObjectReference[] = [];
  let v_OccurrenceOf: m.ElementReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_ModelKind, "ModelKind") as m.ModelKind;
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain;
    else if (x.name === "Case") v_Case = rt.textEnum(x.leafText(), E_CaseKind, "CaseKind") as m.CaseKind;
    else if (x.name === "RealizationIndex") v_RealizationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "OrderingCriteria") v_OrderingCriteria = rt.textEnum(x.leafText(), E_OrderingCriteria, "OrderingCriteria") as m.OrderingCriteria;
    else if (x.name === "TectonicSetting") v_TectonicSetting = x.leafText();
    else if (x.name === "Fault") v_Fault.push(FaultReading_fromXml(x));
    else if (x.name === "Boundary") v_Boundary.push(BoundaryReading_fromXml(x));
    else if (x.name === "Unit") v_Unit.push(UnitReading_fromXml(x));
    else if (x.name === "Rank") v_Rank.push(StratigraphicRank_fromXml(x));
    else if (x.name === "Member") v_Member.push(FeatureReading_fromXml(x));
    else if (x.name === "Contact") v_Contact.push(BinaryContact_fromXml(x));
    else if (x.name === "TopFrontier") v_TopFrontier.push(DataObjectReference_fromXml(x));
    else if (x.name === "BottomFrontier") v_BottomFrontier.push(DataObjectReference_fromXml(x));
    else if (x.name === "SideFrontier") v_SideFrontier.push(DataObjectReference_fromXml(x));
    else if (x.name === "SubInterpretation") v_SubInterpretation.push(DataObjectReference_fromXml(x));
    else if (x.name === "OccurrenceOf") v_OccurrenceOf = ElementReference_fromXml(x);
    else throw new CodecError(`ModelInterpretation: unexpected element ${x.name}`);
  }
  return {
    $type: "ModelInterpretation",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ModelInterpretation.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Kind: rt.req(v_Kind, "ModelInterpretation.Kind"),
    Feature: v_Feature,
    Domain: v_Domain,
    Case: v_Case,
    RealizationIndex: v_RealizationIndex,
    OrderingCriteria: v_OrderingCriteria,
    TectonicSetting: v_TectonicSetting,
    Fault: v_Fault,
    Boundary: v_Boundary,
    Unit: v_Unit,
    Rank: v_Rank,
    Member: v_Member,
    Contact: v_Contact,
    TopFrontier: v_TopFrontier,
    BottomFrontier: v_BottomFrontier,
    SideFrontier: v_SideFrontier,
    SubInterpretation: v_SubInterpretation,
    OccurrenceOf: v_OccurrenceOf,
  };
}

function FaultReading_toJson(o: m.FaultReading): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Domain)) j.Domain = o.Domain;
  if (rt.has(o.OlderPossibleAge)) j.OlderPossibleAge = measureToJson(o.OlderPossibleAge);
  if (rt.has(o.YoungerPossibleAge)) j.YoungerPossibleAge = measureToJson(o.YoungerPossibleAge);
  if (rt.has(o.MeanPossibleAge)) j.MeanPossibleAge = measureToJson(o.MeanPossibleAge);
  if (rt.has(o.ChronoTop)) j.ChronoTop = DataObjectReference_toJson(o.ChronoTop);
  if (rt.has(o.ChronoBottom)) j.ChronoBottom = DataObjectReference_toJson(o.ChronoBottom);
  j.Uuid = rt.req(o.Uuid, "FaultReading.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.Citation)) j.Citation = Citation_toJson(o.Citation);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  j.Feature = DataObjectReference_toJson(rt.req(o.Feature, "FaultReading.Feature"));
  if (rt.has(o.IsListric)) j.IsListric = o.IsListric;
  if (rt.has(o.IsSealed)) j.IsSealed = o.IsSealed;
  if (rt.has(o.SealState)) j.SealState = o.SealState;
  if (rt.has(o.TransmissibilityMultiplier)) j.TransmissibilityMultiplier = o.TransmissibilityMultiplier;
  if (rt.has(o.SealMechanism)) j.SealMechanism = o.SealMechanism;
  if (o.ThrowKind && o.ThrowKind.length) j.ThrowKind = o.ThrowKind.map((x) => x);
  if (rt.has(o.MaximumThrow)) j.MaximumThrow = measureToJson(o.MaximumThrow);
  if (rt.has(o.MaximumStrikeSlip)) j.MaximumStrikeSlip = measureToJson(o.MaximumStrikeSlip);
  if (rt.has(o.FaultLength)) j.FaultLength = measureToJson(o.FaultLength);
  if (rt.has(o.SurfaceArea)) j.SurfaceArea = measureToJson(o.SurfaceArea);
  if (rt.has(o.RepresentativeDipAngle)) j.RepresentativeDipAngle = measureToJson(o.RepresentativeDipAngle);
  if (rt.has(o.RepresentativeDipDirection)) j.RepresentativeDipDirection = measureToJson(o.RepresentativeDipDirection);
  if (rt.has(o.DipDirectionNorthReference)) j.DipDirectionNorthReference = o.DipDirectionNorthReference;
  return j;
}

function FaultReading_fromJson(j0: unknown): m.FaultReading {
  const j = rt.jsonObject(j0, "FaultReading");
  return {
    $type: "FaultReading",
    Domain: rt.has(j.Domain) ? rt.jsonEnum(j.Domain, E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain : undefined,
    OlderPossibleAge: rt.has(j.OlderPossibleAge) ? measureFromJson(j.OlderPossibleAge) : undefined,
    YoungerPossibleAge: rt.has(j.YoungerPossibleAge) ? measureFromJson(j.YoungerPossibleAge) : undefined,
    MeanPossibleAge: rt.has(j.MeanPossibleAge) ? measureFromJson(j.MeanPossibleAge) : undefined,
    ChronoTop: rt.has(j.ChronoTop) ? DataObjectReference_fromJson(j.ChronoTop) : undefined,
    ChronoBottom: rt.has(j.ChronoBottom) ? DataObjectReference_fromJson(j.ChronoBottom) : undefined,
    Uuid: rt.jsonText(rt.get(j, "Uuid", "FaultReading")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: rt.has(j.Citation) ? Citation_fromJson(j.Citation) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    Feature: DataObjectReference_fromJson(rt.get(j, "Feature", "FaultReading")),
    IsListric: rt.has(j.IsListric) ? rt.jsonBoolean(j.IsListric) : undefined,
    IsSealed: rt.has(j.IsSealed) ? rt.jsonBoolean(j.IsSealed) : undefined,
    SealState: rt.has(j.SealState) ? rt.jsonEnum(j.SealState, E_SealState, "SealState") as m.SealState : undefined,
    TransmissibilityMultiplier: rt.has(j.TransmissibilityMultiplier) ? rt.jsonDouble(j.TransmissibilityMultiplier) : undefined,
    SealMechanism: rt.has(j.SealMechanism) ? rt.jsonText(j.SealMechanism) : undefined,
    ThrowKind: rt.has(j.ThrowKind) ? rt.jsonList(j.ThrowKind).map((x) => rt.jsonEnum(x, E_ThrowKind, "ThrowKind") as m.ThrowKind) : [],
    MaximumThrow: rt.has(j.MaximumThrow) ? measureFromJson(j.MaximumThrow) : undefined,
    MaximumStrikeSlip: rt.has(j.MaximumStrikeSlip) ? measureFromJson(j.MaximumStrikeSlip) : undefined,
    FaultLength: rt.has(j.FaultLength) ? measureFromJson(j.FaultLength) : undefined,
    SurfaceArea: rt.has(j.SurfaceArea) ? measureFromJson(j.SurfaceArea) : undefined,
    RepresentativeDipAngle: rt.has(j.RepresentativeDipAngle) ? measureFromJson(j.RepresentativeDipAngle) : undefined,
    RepresentativeDipDirection: rt.has(j.RepresentativeDipDirection) ? measureFromJson(j.RepresentativeDipDirection) : undefined,
    DipDirectionNorthReference: rt.has(j.DipDirectionNorthReference) ? rt.jsonEnum(j.DipDirectionNorthReference, E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind : undefined,
  };
}

function FaultReading_toXml(o: m.FaultReading, el: XmlElement): void {
  if (rt.has(o.Domain)) { const x = o.Domain; el.child(NAMESPACES.resqml, "Domain").text = x; }
  if (rt.has(o.OlderPossibleAge)) { const x = o.OlderPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "OlderPossibleAge")); }
  if (rt.has(o.YoungerPossibleAge)) { const x = o.YoungerPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "YoungerPossibleAge")); }
  if (rt.has(o.MeanPossibleAge)) { const x = o.MeanPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "MeanPossibleAge")); }
  if (rt.has(o.ChronoTop)) { const x = o.ChronoTop; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoTop")); }
  if (rt.has(o.ChronoBottom)) { const x = o.ChronoBottom; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoBottom")); }
  { const x = rt.req(o.Uuid, "FaultReading.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.Citation)) { const x = o.Citation; Citation_toXml(x, el.child(NAMESPACES.resqml, "Citation")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.resqml, "ExtensionNameValue"));
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.resqml, "CustomData")); }
  { const x = rt.req(o.Feature, "FaultReading.Feature"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.IsListric)) { const x = o.IsListric; el.child(NAMESPACES.resqml, "IsListric").text = rt.formatBoolean(x); }
  if (rt.has(o.IsSealed)) { const x = o.IsSealed; el.child(NAMESPACES.resqml, "IsSealed").text = rt.formatBoolean(x); }
  if (rt.has(o.SealState)) { const x = o.SealState; el.child(NAMESPACES.resqml, "SealState").text = x; }
  if (rt.has(o.TransmissibilityMultiplier)) { const x = o.TransmissibilityMultiplier; el.child(NAMESPACES.resqml, "TransmissibilityMultiplier").text = rt.formatDouble(x); }
  if (rt.has(o.SealMechanism)) { const x = o.SealMechanism; el.child(NAMESPACES.resqml, "SealMechanism").text = x; }
  for (const x of o.ThrowKind ?? []) el.child(NAMESPACES.resqml, "ThrowKind").text = x;
  if (rt.has(o.MaximumThrow)) { const x = o.MaximumThrow; measureToXml(x, el.child(NAMESPACES.resqml, "MaximumThrow")); }
  if (rt.has(o.MaximumStrikeSlip)) { const x = o.MaximumStrikeSlip; measureToXml(x, el.child(NAMESPACES.resqml, "MaximumStrikeSlip")); }
  if (rt.has(o.FaultLength)) { const x = o.FaultLength; measureToXml(x, el.child(NAMESPACES.resqml, "FaultLength")); }
  if (rt.has(o.SurfaceArea)) { const x = o.SurfaceArea; measureToXml(x, el.child(NAMESPACES.resqml, "SurfaceArea")); }
  if (rt.has(o.RepresentativeDipAngle)) { const x = o.RepresentativeDipAngle; measureToXml(x, el.child(NAMESPACES.resqml, "RepresentativeDipAngle")); }
  if (rt.has(o.RepresentativeDipDirection)) { const x = o.RepresentativeDipDirection; measureToXml(x, el.child(NAMESPACES.resqml, "RepresentativeDipDirection")); }
  if (rt.has(o.DipDirectionNorthReference)) { const x = o.DipDirectionNorthReference; el.child(NAMESPACES.resqml, "DipDirectionNorthReference").text = x; }
}

function FaultReading_fromXml(el: XmlElement): m.FaultReading {
  let v_Domain: m.InterpretationDomain | undefined;
  let v_OlderPossibleAge: m.Measure | undefined;
  let v_YoungerPossibleAge: m.Measure | undefined;
  let v_MeanPossibleAge: m.Measure | undefined;
  let v_ChronoTop: m.DataObjectReference | undefined;
  let v_ChronoBottom: m.DataObjectReference | undefined;
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_CustomData: m.CustomData | undefined;
  let v_Feature: m.DataObjectReference | undefined;
  let v_IsListric: boolean | undefined;
  let v_IsSealed: boolean | undefined;
  let v_SealState: m.SealState | undefined;
  let v_TransmissibilityMultiplier: number | undefined;
  let v_SealMechanism: string | undefined;
  const v_ThrowKind: m.ThrowKind[] = [];
  let v_MaximumThrow: m.Measure | undefined;
  let v_MaximumStrikeSlip: m.Measure | undefined;
  let v_FaultLength: m.Measure | undefined;
  let v_SurfaceArea: m.Measure | undefined;
  let v_RepresentativeDipAngle: m.Measure | undefined;
  let v_RepresentativeDipDirection: m.Measure | undefined;
  let v_DipDirectionNorthReference: m.NorthReferenceKind | undefined;
  for (const x of el.children) {
    if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain;
    else if (x.name === "OlderPossibleAge") v_OlderPossibleAge = measureFromXml(x);
    else if (x.name === "YoungerPossibleAge") v_YoungerPossibleAge = measureFromXml(x);
    else if (x.name === "MeanPossibleAge") v_MeanPossibleAge = measureFromXml(x);
    else if (x.name === "ChronoTop") v_ChronoTop = DataObjectReference_fromXml(x);
    else if (x.name === "ChronoBottom") v_ChronoBottom = DataObjectReference_fromXml(x);
    else if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "IsListric") v_IsListric = rt.parseBoolean(x.leafText());
    else if (x.name === "IsSealed") v_IsSealed = rt.parseBoolean(x.leafText());
    else if (x.name === "SealState") v_SealState = rt.textEnum(x.leafText(), E_SealState, "SealState") as m.SealState;
    else if (x.name === "TransmissibilityMultiplier") v_TransmissibilityMultiplier = rt.parseDouble(x.leafText());
    else if (x.name === "SealMechanism") v_SealMechanism = x.leafText();
    else if (x.name === "ThrowKind") v_ThrowKind.push(rt.textEnum(x.leafText(), E_ThrowKind, "ThrowKind") as m.ThrowKind);
    else if (x.name === "MaximumThrow") v_MaximumThrow = measureFromXml(x);
    else if (x.name === "MaximumStrikeSlip") v_MaximumStrikeSlip = measureFromXml(x);
    else if (x.name === "FaultLength") v_FaultLength = measureFromXml(x);
    else if (x.name === "SurfaceArea") v_SurfaceArea = measureFromXml(x);
    else if (x.name === "RepresentativeDipAngle") v_RepresentativeDipAngle = measureFromXml(x);
    else if (x.name === "RepresentativeDipDirection") v_RepresentativeDipDirection = measureFromXml(x);
    else if (x.name === "DipDirectionNorthReference") v_DipDirectionNorthReference = rt.textEnum(x.leafText(), E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind;
    else throw new CodecError(`FaultReading: unexpected element ${x.name}`);
  }
  return {
    $type: "FaultReading",
    Domain: v_Domain,
    OlderPossibleAge: v_OlderPossibleAge,
    YoungerPossibleAge: v_YoungerPossibleAge,
    MeanPossibleAge: v_MeanPossibleAge,
    ChronoTop: v_ChronoTop,
    ChronoBottom: v_ChronoBottom,
    Uuid: rt.req(v_Uuid, "FaultReading.Uuid"),
    Aliases: v_Aliases,
    Citation: v_Citation,
    ExtensionNameValue: v_ExtensionNameValue,
    CustomData: v_CustomData,
    Feature: rt.req(v_Feature, "FaultReading.Feature"),
    IsListric: v_IsListric,
    IsSealed: v_IsSealed,
    SealState: v_SealState,
    TransmissibilityMultiplier: v_TransmissibilityMultiplier,
    SealMechanism: v_SealMechanism,
    ThrowKind: v_ThrowKind,
    MaximumThrow: v_MaximumThrow,
    MaximumStrikeSlip: v_MaximumStrikeSlip,
    FaultLength: v_FaultLength,
    SurfaceArea: v_SurfaceArea,
    RepresentativeDipAngle: v_RepresentativeDipAngle,
    RepresentativeDipDirection: v_RepresentativeDipDirection,
    DipDirectionNorthReference: v_DipDirectionNorthReference,
  };
}

function BoundaryReading_toJson(o: m.BoundaryReading): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Domain)) j.Domain = o.Domain;
  if (rt.has(o.OlderPossibleAge)) j.OlderPossibleAge = measureToJson(o.OlderPossibleAge);
  if (rt.has(o.YoungerPossibleAge)) j.YoungerPossibleAge = measureToJson(o.YoungerPossibleAge);
  if (rt.has(o.MeanPossibleAge)) j.MeanPossibleAge = measureToJson(o.MeanPossibleAge);
  if (rt.has(o.ChronoTop)) j.ChronoTop = DataObjectReference_toJson(o.ChronoTop);
  if (rt.has(o.ChronoBottom)) j.ChronoBottom = DataObjectReference_toJson(o.ChronoBottom);
  j.Uuid = rt.req(o.Uuid, "BoundaryReading.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.Citation)) j.Citation = Citation_toJson(o.Citation);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  j.Feature = DataObjectReference_toJson(rt.req(o.Feature, "BoundaryReading.Feature"));
  if (rt.has(o.RankIndex)) j.RankIndex = o.RankIndex;
  if (rt.has(o.RelationAbove)) j.RelationAbove = o.RelationAbove;
  if (rt.has(o.RelationBelow)) j.RelationBelow = o.RelationBelow;
  if (rt.has(o.SequenceSurface)) j.SequenceSurface = o.SequenceSurface;
  if (o.StratigraphicRole && o.StratigraphicRole.length) j.StratigraphicRole = o.StratigraphicRole.map((x) => x);
  if (rt.has(o.SurfaceArea)) j.SurfaceArea = measureToJson(o.SurfaceArea);
  return j;
}

function BoundaryReading_fromJson(j0: unknown): m.BoundaryReading {
  const j = rt.jsonObject(j0, "BoundaryReading");
  return {
    $type: "BoundaryReading",
    Domain: rt.has(j.Domain) ? rt.jsonEnum(j.Domain, E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain : undefined,
    OlderPossibleAge: rt.has(j.OlderPossibleAge) ? measureFromJson(j.OlderPossibleAge) : undefined,
    YoungerPossibleAge: rt.has(j.YoungerPossibleAge) ? measureFromJson(j.YoungerPossibleAge) : undefined,
    MeanPossibleAge: rt.has(j.MeanPossibleAge) ? measureFromJson(j.MeanPossibleAge) : undefined,
    ChronoTop: rt.has(j.ChronoTop) ? DataObjectReference_fromJson(j.ChronoTop) : undefined,
    ChronoBottom: rt.has(j.ChronoBottom) ? DataObjectReference_fromJson(j.ChronoBottom) : undefined,
    Uuid: rt.jsonText(rt.get(j, "Uuid", "BoundaryReading")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: rt.has(j.Citation) ? Citation_fromJson(j.Citation) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    Feature: DataObjectReference_fromJson(rt.get(j, "Feature", "BoundaryReading")),
    RankIndex: rt.has(j.RankIndex) ? rt.jsonInteger(j.RankIndex) : undefined,
    RelationAbove: rt.has(j.RelationAbove) ? rt.jsonEnum(j.RelationAbove, E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation : undefined,
    RelationBelow: rt.has(j.RelationBelow) ? rt.jsonEnum(j.RelationBelow, E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation : undefined,
    SequenceSurface: rt.has(j.SequenceSurface) ? rt.jsonEnum(j.SequenceSurface, E_SequenceSurfaceKind, "SequenceSurfaceKind") as m.SequenceSurfaceKind : undefined,
    StratigraphicRole: rt.has(j.StratigraphicRole) ? rt.jsonList(j.StratigraphicRole).map((x) => rt.jsonEnum(x, E_StratigraphicRole, "StratigraphicRole") as m.StratigraphicRole) : [],
    SurfaceArea: rt.has(j.SurfaceArea) ? measureFromJson(j.SurfaceArea) : undefined,
  };
}

function BoundaryReading_toXml(o: m.BoundaryReading, el: XmlElement): void {
  if (rt.has(o.Domain)) { const x = o.Domain; el.child(NAMESPACES.resqml, "Domain").text = x; }
  if (rt.has(o.OlderPossibleAge)) { const x = o.OlderPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "OlderPossibleAge")); }
  if (rt.has(o.YoungerPossibleAge)) { const x = o.YoungerPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "YoungerPossibleAge")); }
  if (rt.has(o.MeanPossibleAge)) { const x = o.MeanPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "MeanPossibleAge")); }
  if (rt.has(o.ChronoTop)) { const x = o.ChronoTop; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoTop")); }
  if (rt.has(o.ChronoBottom)) { const x = o.ChronoBottom; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoBottom")); }
  { const x = rt.req(o.Uuid, "BoundaryReading.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.Citation)) { const x = o.Citation; Citation_toXml(x, el.child(NAMESPACES.resqml, "Citation")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.resqml, "ExtensionNameValue"));
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.resqml, "CustomData")); }
  { const x = rt.req(o.Feature, "BoundaryReading.Feature"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.RankIndex)) { const x = o.RankIndex; el.child(NAMESPACES.resqml, "RankIndex").text = rt.formatInteger(x); }
  if (rt.has(o.RelationAbove)) { const x = o.RelationAbove; el.child(NAMESPACES.resqml, "RelationAbove").text = x; }
  if (rt.has(o.RelationBelow)) { const x = o.RelationBelow; el.child(NAMESPACES.resqml, "RelationBelow").text = x; }
  if (rt.has(o.SequenceSurface)) { const x = o.SequenceSurface; el.child(NAMESPACES.resqml, "SequenceSurface").text = x; }
  for (const x of o.StratigraphicRole ?? []) el.child(NAMESPACES.resqml, "StratigraphicRole").text = x;
  if (rt.has(o.SurfaceArea)) { const x = o.SurfaceArea; measureToXml(x, el.child(NAMESPACES.resqml, "SurfaceArea")); }
}

function BoundaryReading_fromXml(el: XmlElement): m.BoundaryReading {
  let v_Domain: m.InterpretationDomain | undefined;
  let v_OlderPossibleAge: m.Measure | undefined;
  let v_YoungerPossibleAge: m.Measure | undefined;
  let v_MeanPossibleAge: m.Measure | undefined;
  let v_ChronoTop: m.DataObjectReference | undefined;
  let v_ChronoBottom: m.DataObjectReference | undefined;
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_CustomData: m.CustomData | undefined;
  let v_Feature: m.DataObjectReference | undefined;
  let v_RankIndex: number | undefined;
  let v_RelationAbove: m.BoundaryRelation | undefined;
  let v_RelationBelow: m.BoundaryRelation | undefined;
  let v_SequenceSurface: m.SequenceSurfaceKind | undefined;
  const v_StratigraphicRole: m.StratigraphicRole[] = [];
  let v_SurfaceArea: m.Measure | undefined;
  for (const x of el.children) {
    if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain;
    else if (x.name === "OlderPossibleAge") v_OlderPossibleAge = measureFromXml(x);
    else if (x.name === "YoungerPossibleAge") v_YoungerPossibleAge = measureFromXml(x);
    else if (x.name === "MeanPossibleAge") v_MeanPossibleAge = measureFromXml(x);
    else if (x.name === "ChronoTop") v_ChronoTop = DataObjectReference_fromXml(x);
    else if (x.name === "ChronoBottom") v_ChronoBottom = DataObjectReference_fromXml(x);
    else if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "RankIndex") v_RankIndex = rt.parseInteger(x.leafText());
    else if (x.name === "RelationAbove") v_RelationAbove = rt.textEnum(x.leafText(), E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation;
    else if (x.name === "RelationBelow") v_RelationBelow = rt.textEnum(x.leafText(), E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation;
    else if (x.name === "SequenceSurface") v_SequenceSurface = rt.textEnum(x.leafText(), E_SequenceSurfaceKind, "SequenceSurfaceKind") as m.SequenceSurfaceKind;
    else if (x.name === "StratigraphicRole") v_StratigraphicRole.push(rt.textEnum(x.leafText(), E_StratigraphicRole, "StratigraphicRole") as m.StratigraphicRole);
    else if (x.name === "SurfaceArea") v_SurfaceArea = measureFromXml(x);
    else throw new CodecError(`BoundaryReading: unexpected element ${x.name}`);
  }
  return {
    $type: "BoundaryReading",
    Domain: v_Domain,
    OlderPossibleAge: v_OlderPossibleAge,
    YoungerPossibleAge: v_YoungerPossibleAge,
    MeanPossibleAge: v_MeanPossibleAge,
    ChronoTop: v_ChronoTop,
    ChronoBottom: v_ChronoBottom,
    Uuid: rt.req(v_Uuid, "BoundaryReading.Uuid"),
    Aliases: v_Aliases,
    Citation: v_Citation,
    ExtensionNameValue: v_ExtensionNameValue,
    CustomData: v_CustomData,
    Feature: rt.req(v_Feature, "BoundaryReading.Feature"),
    RankIndex: v_RankIndex,
    RelationAbove: v_RelationAbove,
    RelationBelow: v_RelationBelow,
    SequenceSurface: v_SequenceSurface,
    StratigraphicRole: v_StratigraphicRole,
    SurfaceArea: v_SurfaceArea,
  };
}

function UnitReading_toJson(o: m.UnitReading): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Domain)) j.Domain = o.Domain;
  if (rt.has(o.OlderPossibleAge)) j.OlderPossibleAge = measureToJson(o.OlderPossibleAge);
  if (rt.has(o.YoungerPossibleAge)) j.YoungerPossibleAge = measureToJson(o.YoungerPossibleAge);
  if (rt.has(o.MeanPossibleAge)) j.MeanPossibleAge = measureToJson(o.MeanPossibleAge);
  if (rt.has(o.ChronoTop)) j.ChronoTop = DataObjectReference_toJson(o.ChronoTop);
  if (rt.has(o.ChronoBottom)) j.ChronoBottom = DataObjectReference_toJson(o.ChronoBottom);
  if (rt.has(o.DepositionalEnvironment)) j.DepositionalEnvironment = o.DepositionalEnvironment;
  if (rt.has(o.DepositionalSubEnvironment)) j.DepositionalSubEnvironment = o.DepositionalSubEnvironment;
  if (rt.has(o.DepositionalSystemType)) j.DepositionalSystemType = o.DepositionalSystemType;
  j.Uuid = rt.req(o.Uuid, "UnitReading.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.Citation)) j.Citation = Citation_toJson(o.Citation);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  j.Feature = DataObjectReference_toJson(rt.req(o.Feature, "UnitReading.Feature"));
  if (rt.has(o.RankIndex)) j.RankIndex = o.RankIndex;
  if (rt.has(o.MinimumThickness)) j.MinimumThickness = measureToJson(o.MinimumThickness);
  if (rt.has(o.MaximumThickness)) j.MaximumThickness = measureToJson(o.MaximumThickness);
  if (rt.has(o.DepositionMode)) j.DepositionMode = o.DepositionMode;
  if (rt.has(o.DepositionModeSource)) j.DepositionModeSource = DataObjectReference_toJson(o.DepositionModeSource);
  if (rt.has(o.DepositionGeometry)) j.DepositionGeometry = o.DepositionGeometry;
  if (rt.has(o.DepositionalFacies)) j.DepositionalFacies = o.DepositionalFacies;
  if (rt.has(o.MaterialEmplacement)) j.MaterialEmplacement = o.MaterialEmplacement;
  if (rt.has(o.Lithology)) j.Lithology = LithologyDescription_toJson(o.Lithology);
  if (o.StratigraphicRole && o.StratigraphicRole.length) j.StratigraphicRole = o.StratigraphicRole.map((x) => x);
  if (rt.has(o.TopBoundary)) j.TopBoundary = DataObjectReference_toJson(o.TopBoundary);
  if (rt.has(o.BaseBoundary)) j.BaseBoundary = DataObjectReference_toJson(o.BaseBoundary);
  return j;
}

function UnitReading_fromJson(j0: unknown): m.UnitReading {
  const j = rt.jsonObject(j0, "UnitReading");
  return {
    $type: "UnitReading",
    Domain: rt.has(j.Domain) ? rt.jsonEnum(j.Domain, E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain : undefined,
    OlderPossibleAge: rt.has(j.OlderPossibleAge) ? measureFromJson(j.OlderPossibleAge) : undefined,
    YoungerPossibleAge: rt.has(j.YoungerPossibleAge) ? measureFromJson(j.YoungerPossibleAge) : undefined,
    MeanPossibleAge: rt.has(j.MeanPossibleAge) ? measureFromJson(j.MeanPossibleAge) : undefined,
    ChronoTop: rt.has(j.ChronoTop) ? DataObjectReference_fromJson(j.ChronoTop) : undefined,
    ChronoBottom: rt.has(j.ChronoBottom) ? DataObjectReference_fromJson(j.ChronoBottom) : undefined,
    DepositionalEnvironment: rt.has(j.DepositionalEnvironment) ? rt.jsonEnum(j.DepositionalEnvironment, E_DepositionalEnvironment, "DepositionalEnvironment") as m.DepositionalEnvironment : undefined,
    DepositionalSubEnvironment: rt.has(j.DepositionalSubEnvironment) ? rt.jsonEnum(j.DepositionalSubEnvironment, E_DepositionalSubEnvironment, "DepositionalSubEnvironment") as m.DepositionalSubEnvironment : undefined,
    DepositionalSystemType: rt.has(j.DepositionalSystemType) ? rt.jsonEnum(j.DepositionalSystemType, E_DepositionalSystemType, "DepositionalSystemType") as m.DepositionalSystemType : undefined,
    Uuid: rt.jsonText(rt.get(j, "Uuid", "UnitReading")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: rt.has(j.Citation) ? Citation_fromJson(j.Citation) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    Feature: DataObjectReference_fromJson(rt.get(j, "Feature", "UnitReading")),
    RankIndex: rt.has(j.RankIndex) ? rt.jsonInteger(j.RankIndex) : undefined,
    MinimumThickness: rt.has(j.MinimumThickness) ? measureFromJson(j.MinimumThickness) : undefined,
    MaximumThickness: rt.has(j.MaximumThickness) ? measureFromJson(j.MaximumThickness) : undefined,
    DepositionMode: rt.has(j.DepositionMode) ? rt.jsonEnum(j.DepositionMode, E_DepositionMode, "DepositionMode") as m.DepositionMode : undefined,
    DepositionModeSource: rt.has(j.DepositionModeSource) ? DataObjectReference_fromJson(j.DepositionModeSource) : undefined,
    DepositionGeometry: rt.has(j.DepositionGeometry) ? rt.jsonEnum(j.DepositionGeometry, E_Shape3d, "Shape3d") as m.Shape3d : undefined,
    DepositionalFacies: rt.has(j.DepositionalFacies) ? rt.jsonText(j.DepositionalFacies) : undefined,
    MaterialEmplacement: rt.has(j.MaterialEmplacement) ? rt.jsonEnum(j.MaterialEmplacement, E_MaterialEmplacement, "MaterialEmplacement") as m.MaterialEmplacement : undefined,
    Lithology: rt.has(j.Lithology) ? LithologyDescription_fromJson(j.Lithology) : undefined,
    StratigraphicRole: rt.has(j.StratigraphicRole) ? rt.jsonList(j.StratigraphicRole).map((x) => rt.jsonEnum(x, E_StratigraphicRole, "StratigraphicRole") as m.StratigraphicRole) : [],
    TopBoundary: rt.has(j.TopBoundary) ? DataObjectReference_fromJson(j.TopBoundary) : undefined,
    BaseBoundary: rt.has(j.BaseBoundary) ? DataObjectReference_fromJson(j.BaseBoundary) : undefined,
  };
}

function UnitReading_toXml(o: m.UnitReading, el: XmlElement): void {
  if (rt.has(o.Domain)) { const x = o.Domain; el.child(NAMESPACES.resqml, "Domain").text = x; }
  if (rt.has(o.OlderPossibleAge)) { const x = o.OlderPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "OlderPossibleAge")); }
  if (rt.has(o.YoungerPossibleAge)) { const x = o.YoungerPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "YoungerPossibleAge")); }
  if (rt.has(o.MeanPossibleAge)) { const x = o.MeanPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "MeanPossibleAge")); }
  if (rt.has(o.ChronoTop)) { const x = o.ChronoTop; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoTop")); }
  if (rt.has(o.ChronoBottom)) { const x = o.ChronoBottom; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoBottom")); }
  if (rt.has(o.DepositionalEnvironment)) { const x = o.DepositionalEnvironment; el.child(NAMESPACES.resqml, "DepositionalEnvironment").text = x; }
  if (rt.has(o.DepositionalSubEnvironment)) { const x = o.DepositionalSubEnvironment; el.child(NAMESPACES.resqml, "DepositionalSubEnvironment").text = x; }
  if (rt.has(o.DepositionalSystemType)) { const x = o.DepositionalSystemType; el.child(NAMESPACES.resqml, "DepositionalSystemType").text = x; }
  { const x = rt.req(o.Uuid, "UnitReading.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.Citation)) { const x = o.Citation; Citation_toXml(x, el.child(NAMESPACES.resqml, "Citation")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.resqml, "ExtensionNameValue"));
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.resqml, "CustomData")); }
  { const x = rt.req(o.Feature, "UnitReading.Feature"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.RankIndex)) { const x = o.RankIndex; el.child(NAMESPACES.resqml, "RankIndex").text = rt.formatInteger(x); }
  if (rt.has(o.MinimumThickness)) { const x = o.MinimumThickness; measureToXml(x, el.child(NAMESPACES.resqml, "MinimumThickness")); }
  if (rt.has(o.MaximumThickness)) { const x = o.MaximumThickness; measureToXml(x, el.child(NAMESPACES.resqml, "MaximumThickness")); }
  if (rt.has(o.DepositionMode)) { const x = o.DepositionMode; el.child(NAMESPACES.resqml, "DepositionMode").text = x; }
  if (rt.has(o.DepositionModeSource)) { const x = o.DepositionModeSource; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DepositionModeSource")); }
  if (rt.has(o.DepositionGeometry)) { const x = o.DepositionGeometry; el.child(NAMESPACES.resqml, "DepositionGeometry").text = x; }
  if (rt.has(o.DepositionalFacies)) { const x = o.DepositionalFacies; el.child(NAMESPACES.resqml, "DepositionalFacies").text = x; }
  if (rt.has(o.MaterialEmplacement)) { const x = o.MaterialEmplacement; el.child(NAMESPACES.resqml, "MaterialEmplacement").text = x; }
  if (rt.has(o.Lithology)) { const x = o.Lithology; LithologyDescription_toXml(x, el.child(NAMESPACES.resqml, "Lithology")); }
  for (const x of o.StratigraphicRole ?? []) el.child(NAMESPACES.resqml, "StratigraphicRole").text = x;
  if (rt.has(o.TopBoundary)) { const x = o.TopBoundary; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TopBoundary")); }
  if (rt.has(o.BaseBoundary)) { const x = o.BaseBoundary; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "BaseBoundary")); }
}

function UnitReading_fromXml(el: XmlElement): m.UnitReading {
  let v_Domain: m.InterpretationDomain | undefined;
  let v_OlderPossibleAge: m.Measure | undefined;
  let v_YoungerPossibleAge: m.Measure | undefined;
  let v_MeanPossibleAge: m.Measure | undefined;
  let v_ChronoTop: m.DataObjectReference | undefined;
  let v_ChronoBottom: m.DataObjectReference | undefined;
  let v_DepositionalEnvironment: m.DepositionalEnvironment | undefined;
  let v_DepositionalSubEnvironment: m.DepositionalSubEnvironment | undefined;
  let v_DepositionalSystemType: m.DepositionalSystemType | undefined;
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_CustomData: m.CustomData | undefined;
  let v_Feature: m.DataObjectReference | undefined;
  let v_RankIndex: number | undefined;
  let v_MinimumThickness: m.Measure | undefined;
  let v_MaximumThickness: m.Measure | undefined;
  let v_DepositionMode: m.DepositionMode | undefined;
  let v_DepositionModeSource: m.DataObjectReference | undefined;
  let v_DepositionGeometry: m.Shape3d | undefined;
  let v_DepositionalFacies: string | undefined;
  let v_MaterialEmplacement: m.MaterialEmplacement | undefined;
  let v_Lithology: m.LithologyDescription | undefined;
  const v_StratigraphicRole: m.StratigraphicRole[] = [];
  let v_TopBoundary: m.DataObjectReference | undefined;
  let v_BaseBoundary: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain;
    else if (x.name === "OlderPossibleAge") v_OlderPossibleAge = measureFromXml(x);
    else if (x.name === "YoungerPossibleAge") v_YoungerPossibleAge = measureFromXml(x);
    else if (x.name === "MeanPossibleAge") v_MeanPossibleAge = measureFromXml(x);
    else if (x.name === "ChronoTop") v_ChronoTop = DataObjectReference_fromXml(x);
    else if (x.name === "ChronoBottom") v_ChronoBottom = DataObjectReference_fromXml(x);
    else if (x.name === "DepositionalEnvironment") v_DepositionalEnvironment = rt.textEnum(x.leafText(), E_DepositionalEnvironment, "DepositionalEnvironment") as m.DepositionalEnvironment;
    else if (x.name === "DepositionalSubEnvironment") v_DepositionalSubEnvironment = rt.textEnum(x.leafText(), E_DepositionalSubEnvironment, "DepositionalSubEnvironment") as m.DepositionalSubEnvironment;
    else if (x.name === "DepositionalSystemType") v_DepositionalSystemType = rt.textEnum(x.leafText(), E_DepositionalSystemType, "DepositionalSystemType") as m.DepositionalSystemType;
    else if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "RankIndex") v_RankIndex = rt.parseInteger(x.leafText());
    else if (x.name === "MinimumThickness") v_MinimumThickness = measureFromXml(x);
    else if (x.name === "MaximumThickness") v_MaximumThickness = measureFromXml(x);
    else if (x.name === "DepositionMode") v_DepositionMode = rt.textEnum(x.leafText(), E_DepositionMode, "DepositionMode") as m.DepositionMode;
    else if (x.name === "DepositionModeSource") v_DepositionModeSource = DataObjectReference_fromXml(x);
    else if (x.name === "DepositionGeometry") v_DepositionGeometry = rt.textEnum(x.leafText(), E_Shape3d, "Shape3d") as m.Shape3d;
    else if (x.name === "DepositionalFacies") v_DepositionalFacies = x.leafText();
    else if (x.name === "MaterialEmplacement") v_MaterialEmplacement = rt.textEnum(x.leafText(), E_MaterialEmplacement, "MaterialEmplacement") as m.MaterialEmplacement;
    else if (x.name === "Lithology") v_Lithology = LithologyDescription_fromXml(x);
    else if (x.name === "StratigraphicRole") v_StratigraphicRole.push(rt.textEnum(x.leafText(), E_StratigraphicRole, "StratigraphicRole") as m.StratigraphicRole);
    else if (x.name === "TopBoundary") v_TopBoundary = DataObjectReference_fromXml(x);
    else if (x.name === "BaseBoundary") v_BaseBoundary = DataObjectReference_fromXml(x);
    else throw new CodecError(`UnitReading: unexpected element ${x.name}`);
  }
  return {
    $type: "UnitReading",
    Domain: v_Domain,
    OlderPossibleAge: v_OlderPossibleAge,
    YoungerPossibleAge: v_YoungerPossibleAge,
    MeanPossibleAge: v_MeanPossibleAge,
    ChronoTop: v_ChronoTop,
    ChronoBottom: v_ChronoBottom,
    DepositionalEnvironment: v_DepositionalEnvironment,
    DepositionalSubEnvironment: v_DepositionalSubEnvironment,
    DepositionalSystemType: v_DepositionalSystemType,
    Uuid: rt.req(v_Uuid, "UnitReading.Uuid"),
    Aliases: v_Aliases,
    Citation: v_Citation,
    ExtensionNameValue: v_ExtensionNameValue,
    CustomData: v_CustomData,
    Feature: rt.req(v_Feature, "UnitReading.Feature"),
    RankIndex: v_RankIndex,
    MinimumThickness: v_MinimumThickness,
    MaximumThickness: v_MaximumThickness,
    DepositionMode: v_DepositionMode,
    DepositionModeSource: v_DepositionModeSource,
    DepositionGeometry: v_DepositionGeometry,
    DepositionalFacies: v_DepositionalFacies,
    MaterialEmplacement: v_MaterialEmplacement,
    Lithology: v_Lithology,
    StratigraphicRole: v_StratigraphicRole,
    TopBoundary: v_TopBoundary,
    BaseBoundary: v_BaseBoundary,
  };
}

function FeatureReading_toJson(o: m.FeatureReading): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Domain)) j.Domain = o.Domain;
  if (rt.has(o.OlderPossibleAge)) j.OlderPossibleAge = measureToJson(o.OlderPossibleAge);
  if (rt.has(o.YoungerPossibleAge)) j.YoungerPossibleAge = measureToJson(o.YoungerPossibleAge);
  if (rt.has(o.MeanPossibleAge)) j.MeanPossibleAge = measureToJson(o.MeanPossibleAge);
  if (rt.has(o.ChronoTop)) j.ChronoTop = DataObjectReference_toJson(o.ChronoTop);
  if (rt.has(o.ChronoBottom)) j.ChronoBottom = DataObjectReference_toJson(o.ChronoBottom);
  j.Uuid = rt.req(o.Uuid, "FeatureReading.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.Citation)) j.Citation = Citation_toJson(o.Citation);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  j.Feature = DataObjectReference_toJson(rt.req(o.Feature, "FeatureReading.Feature"));
  return j;
}

function FeatureReading_fromJson(j0: unknown): m.FeatureReading {
  const j = rt.jsonObject(j0, "FeatureReading");
  return {
    $type: "FeatureReading",
    Domain: rt.has(j.Domain) ? rt.jsonEnum(j.Domain, E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain : undefined,
    OlderPossibleAge: rt.has(j.OlderPossibleAge) ? measureFromJson(j.OlderPossibleAge) : undefined,
    YoungerPossibleAge: rt.has(j.YoungerPossibleAge) ? measureFromJson(j.YoungerPossibleAge) : undefined,
    MeanPossibleAge: rt.has(j.MeanPossibleAge) ? measureFromJson(j.MeanPossibleAge) : undefined,
    ChronoTop: rt.has(j.ChronoTop) ? DataObjectReference_fromJson(j.ChronoTop) : undefined,
    ChronoBottom: rt.has(j.ChronoBottom) ? DataObjectReference_fromJson(j.ChronoBottom) : undefined,
    Uuid: rt.jsonText(rt.get(j, "Uuid", "FeatureReading")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: rt.has(j.Citation) ? Citation_fromJson(j.Citation) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    Feature: DataObjectReference_fromJson(rt.get(j, "Feature", "FeatureReading")),
  };
}

function FeatureReading_toXml(o: m.FeatureReading, el: XmlElement): void {
  if (rt.has(o.Domain)) { const x = o.Domain; el.child(NAMESPACES.resqml, "Domain").text = x; }
  if (rt.has(o.OlderPossibleAge)) { const x = o.OlderPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "OlderPossibleAge")); }
  if (rt.has(o.YoungerPossibleAge)) { const x = o.YoungerPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "YoungerPossibleAge")); }
  if (rt.has(o.MeanPossibleAge)) { const x = o.MeanPossibleAge; measureToXml(x, el.child(NAMESPACES.resqml, "MeanPossibleAge")); }
  if (rt.has(o.ChronoTop)) { const x = o.ChronoTop; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoTop")); }
  if (rt.has(o.ChronoBottom)) { const x = o.ChronoBottom; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ChronoBottom")); }
  { const x = rt.req(o.Uuid, "FeatureReading.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.Citation)) { const x = o.Citation; Citation_toXml(x, el.child(NAMESPACES.resqml, "Citation")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.resqml, "ExtensionNameValue"));
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.resqml, "CustomData")); }
  { const x = rt.req(o.Feature, "FeatureReading.Feature"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
}

function FeatureReading_fromXml(el: XmlElement): m.FeatureReading {
  let v_Domain: m.InterpretationDomain | undefined;
  let v_OlderPossibleAge: m.Measure | undefined;
  let v_YoungerPossibleAge: m.Measure | undefined;
  let v_MeanPossibleAge: m.Measure | undefined;
  let v_ChronoTop: m.DataObjectReference | undefined;
  let v_ChronoBottom: m.DataObjectReference | undefined;
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_CustomData: m.CustomData | undefined;
  let v_Feature: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Domain") v_Domain = rt.textEnum(x.leafText(), E_InterpretationDomain, "InterpretationDomain") as m.InterpretationDomain;
    else if (x.name === "OlderPossibleAge") v_OlderPossibleAge = measureFromXml(x);
    else if (x.name === "YoungerPossibleAge") v_YoungerPossibleAge = measureFromXml(x);
    else if (x.name === "MeanPossibleAge") v_MeanPossibleAge = measureFromXml(x);
    else if (x.name === "ChronoTop") v_ChronoTop = DataObjectReference_fromXml(x);
    else if (x.name === "ChronoBottom") v_ChronoBottom = DataObjectReference_fromXml(x);
    else if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else throw new CodecError(`FeatureReading: unexpected element ${x.name}`);
  }
  return {
    $type: "FeatureReading",
    Domain: v_Domain,
    OlderPossibleAge: v_OlderPossibleAge,
    YoungerPossibleAge: v_YoungerPossibleAge,
    MeanPossibleAge: v_MeanPossibleAge,
    ChronoTop: v_ChronoTop,
    ChronoBottom: v_ChronoBottom,
    Uuid: rt.req(v_Uuid, "FeatureReading.Uuid"),
    Aliases: v_Aliases,
    Citation: v_Citation,
    ExtensionNameValue: v_ExtensionNameValue,
    CustomData: v_CustomData,
    Feature: rt.req(v_Feature, "FeatureReading.Feature"),
  };
}

function ContactElement_toJson(o: m.ContactElement): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Feature = DataObjectReference_toJson(rt.req(o.Feature, "ContactElement.Feature"));
  if (rt.has(o.Qualifier)) j.Qualifier = o.Qualifier;
  if (rt.has(o.SecondaryQualifier)) j.SecondaryQualifier = o.SecondaryQualifier;
  return j;
}

function ContactElement_fromJson(j0: unknown): m.ContactElement {
  const j = rt.jsonObject(j0, "ContactElement");
  return {
    $type: "ContactElement",
    Feature: DataObjectReference_fromJson(rt.get(j, "Feature", "ContactElement")),
    Qualifier: rt.has(j.Qualifier) ? rt.jsonEnum(j.Qualifier, E_ContactSide, "ContactSide") as m.ContactSide : undefined,
    SecondaryQualifier: rt.has(j.SecondaryQualifier) ? rt.jsonEnum(j.SecondaryQualifier, E_ContactMode, "ContactMode") as m.ContactMode : undefined,
  };
}

function ContactElement_toXml(o: m.ContactElement, el: XmlElement): void {
  { const x = rt.req(o.Feature, "ContactElement.Feature"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Qualifier)) { const x = o.Qualifier; el.child(NAMESPACES.resqml, "Qualifier").text = x; }
  if (rt.has(o.SecondaryQualifier)) { const x = o.SecondaryQualifier; el.child(NAMESPACES.resqml, "SecondaryQualifier").text = x; }
}

function ContactElement_fromXml(el: XmlElement): m.ContactElement {
  let v_Feature: m.DataObjectReference | undefined;
  let v_Qualifier: m.ContactSide | undefined;
  let v_SecondaryQualifier: m.ContactMode | undefined;
  for (const x of el.children) {
    if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Qualifier") v_Qualifier = rt.textEnum(x.leafText(), E_ContactSide, "ContactSide") as m.ContactSide;
    else if (x.name === "SecondaryQualifier") v_SecondaryQualifier = rt.textEnum(x.leafText(), E_ContactMode, "ContactMode") as m.ContactMode;
    else throw new CodecError(`ContactElement: unexpected element ${x.name}`);
  }
  return {
    $type: "ContactElement",
    Feature: rt.req(v_Feature, "ContactElement.Feature"),
    Qualifier: v_Qualifier,
    SecondaryQualifier: v_SecondaryQualifier,
  };
}

function BinaryContact_toJson(o: m.BinaryContact): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Index)) j.Index = o.Index;
  j.Subject = ContactElement_toJson(rt.req(o.Subject, "BinaryContact.Subject"));
  j.Verb = rt.req(o.Verb, "BinaryContact.Verb");
  j.DirectObject = ContactElement_toJson(rt.req(o.DirectObject, "BinaryContact.DirectObject"));
  if (rt.has(o.PartOf)) j.PartOf = DataObjectReference_toJson(o.PartOf);
  return j;
}

function BinaryContact_fromJson(j0: unknown): m.BinaryContact {
  const j = rt.jsonObject(j0, "BinaryContact");
  return {
    $type: "BinaryContact",
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Subject: ContactElement_fromJson(rt.get(j, "Subject", "BinaryContact")),
    Verb: rt.jsonEnum(rt.get(j, "Verb", "BinaryContact"), E_ContactVerb, "ContactVerb") as m.ContactVerb,
    DirectObject: ContactElement_fromJson(rt.get(j, "DirectObject", "BinaryContact")),
    PartOf: rt.has(j.PartOf) ? DataObjectReference_fromJson(j.PartOf) : undefined,
  };
}

function BinaryContact_toXml(o: m.BinaryContact, el: XmlElement): void {
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.resqml, "Index").text = rt.formatInteger(x); }
  { const x = rt.req(o.Subject, "BinaryContact.Subject"); ContactElement_toXml(x, el.child(NAMESPACES.resqml, "Subject")); }
  { const x = rt.req(o.Verb, "BinaryContact.Verb"); el.child(NAMESPACES.resqml, "Verb").text = x; }
  { const x = rt.req(o.DirectObject, "BinaryContact.DirectObject"); ContactElement_toXml(x, el.child(NAMESPACES.resqml, "DirectObject")); }
  if (rt.has(o.PartOf)) { const x = o.PartOf; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PartOf")); }
}

function BinaryContact_fromXml(el: XmlElement): m.BinaryContact {
  let v_Index: number | undefined;
  let v_Subject: m.ContactElement | undefined;
  let v_Verb: m.ContactVerb | undefined;
  let v_DirectObject: m.ContactElement | undefined;
  let v_PartOf: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Subject") v_Subject = ContactElement_fromXml(x);
    else if (x.name === "Verb") v_Verb = rt.textEnum(x.leafText(), E_ContactVerb, "ContactVerb") as m.ContactVerb;
    else if (x.name === "DirectObject") v_DirectObject = ContactElement_fromXml(x);
    else if (x.name === "PartOf") v_PartOf = DataObjectReference_fromXml(x);
    else throw new CodecError(`BinaryContact: unexpected element ${x.name}`);
  }
  return {
    $type: "BinaryContact",
    Index: v_Index,
    Subject: rt.req(v_Subject, "BinaryContact.Subject"),
    Verb: rt.req(v_Verb, "BinaryContact.Verb"),
    DirectObject: rt.req(v_DirectObject, "BinaryContact.DirectObject"),
    PartOf: v_PartOf,
  };
}

function TriangulatedSet_toJson(o: m.TriangulatedSet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "TriangulatedSet.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "TriangulatedSet.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "TriangulatedSet.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.SurfaceRole)) j.SurfaceRole = o.SurfaceRole;
  j.PatchCount = rt.req(o.PatchCount, "TriangulatedSet.PatchCount");
  if (o.Boundaries && o.Boundaries.length) j.Boundaries = o.Boundaries.map((x) => PatchBoundary_toJson(x));
  return j;
}

function TriangulatedSet_fromJson(j0: unknown): m.TriangulatedSet {
  const j = rt.jsonObject(j0, "TriangulatedSet");
  return {
    $type: "TriangulatedSet",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "TriangulatedSet")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "TriangulatedSet")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "TriangulatedSet")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    SurfaceRole: rt.has(j.SurfaceRole) ? rt.jsonEnum(j.SurfaceRole, E_SurfaceRole, "SurfaceRole") as m.SurfaceRole : undefined,
    PatchCount: rt.jsonInteger(rt.get(j, "PatchCount", "TriangulatedSet")),
    Boundaries: rt.has(j.Boundaries) ? rt.jsonList(j.Boundaries).map((x) => PatchBoundary_fromJson(x)) : [],
  };
}

function TriangulatedSet_toXml(o: m.TriangulatedSet, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "TriangulatedSet.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "TriangulatedSet.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "TriangulatedSet.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.SurfaceRole)) { const x = o.SurfaceRole; el.child(NAMESPACES.resqml, "SurfaceRole").text = x; }
  { const x = rt.req(o.PatchCount, "TriangulatedSet.PatchCount"); el.child(NAMESPACES.resqml, "PatchCount").text = rt.formatInteger(x); }
  for (const x of o.Boundaries ?? []) PatchBoundary_toXml(x, el.child(NAMESPACES.resqml, "Boundaries"));
}

function TriangulatedSet_fromXml(el: XmlElement): m.TriangulatedSet {
  const v_Uuid: string = rt.req(el.get("uuid"), "TriangulatedSet.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "TriangulatedSet.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_SurfaceRole: m.SurfaceRole | undefined;
  let v_PatchCount: number | undefined;
  const v_Boundaries: m.PatchBoundary[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "SurfaceRole") v_SurfaceRole = rt.textEnum(x.leafText(), E_SurfaceRole, "SurfaceRole") as m.SurfaceRole;
    else if (x.name === "PatchCount") v_PatchCount = rt.parseInteger(x.leafText());
    else if (x.name === "Boundaries") v_Boundaries.push(PatchBoundary_fromXml(x));
    else throw new CodecError(`TriangulatedSet: unexpected element ${x.name}`);
  }
  return {
    $type: "TriangulatedSet",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "TriangulatedSet.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    SurfaceRole: v_SurfaceRole,
    PatchCount: rt.req(v_PatchCount, "TriangulatedSet.PatchCount"),
    Boundaries: v_Boundaries,
  };
}

function WellboreFrame_toJson(o: m.WellboreFrame): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "WellboreFrame.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "WellboreFrame.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "WellboreFrame.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.VerticalReference)) j.VerticalReference = VerticalMeasurement_toJson(o.VerticalReference);
  if (rt.has(o.Trajectory)) j.Trajectory = DataObjectReference_toJson(o.Trajectory);
  if (rt.has(o.StratigraphicInterpretation)) j.StratigraphicInterpretation = DataObjectReference_toJson(o.StratigraphicInterpretation);
  if (rt.has(o.RockFluidInterpretation)) j.RockFluidInterpretation = DataObjectReference_toJson(o.RockFluidInterpretation);
  if (rt.has(o.WitsmlLog)) j.WitsmlLog = DataObjectReference_toJson(o.WitsmlLog);
  if (rt.has(o.TvdDatum)) j.TvdDatum = o.TvdDatum;
  if (rt.has(o.TvdReference)) j.TvdReference = DataObjectReference_toJson(o.TvdReference);
  if (rt.has(o.TvdCrs)) j.TvdCrs = DataObjectReference_toJson(o.TvdCrs);
  j.NodeCount = rt.req(o.NodeCount, "WellboreFrame.NodeCount");
  if (rt.has(o.MinMd)) j.MinMd = measureToJson(o.MinMd);
  if (rt.has(o.MaxMd)) j.MaxMd = measureToJson(o.MaxMd);
  if (rt.has(o.SamplingInterval)) j.SamplingInterval = measureToJson(o.SamplingInterval);
  if (rt.has(o.IndexKind)) j.IndexKind = o.IndexKind;
  if (rt.has(o.ReferenceChannel)) j.ReferenceChannel = DataObjectReference_toJson(o.ReferenceChannel);
  if (rt.has(o.GrowingObject)) j.GrowingObject = GrowingObject_toJson(o.GrowingObject);
  if (rt.has(o.TimeCrs)) j.TimeCrs = DataObjectReference_toJson(o.TimeCrs);
  if (rt.has(o.SeismicReferenceDatum)) j.SeismicReferenceDatum = o.SeismicReferenceDatum;
  if (rt.has(o.WeatheringVelocity)) j.WeatheringVelocity = o.WeatheringVelocity;
  if (rt.has(o.CorrectionAverageVelocity)) j.CorrectionAverageVelocity = o.CorrectionAverageVelocity;
  if (rt.has(o.CorrectionTimeShift)) j.CorrectionTimeShift = o.CorrectionTimeShift;
  if (o.SecondaryIndexChannel && o.SecondaryIndexChannel.length) j.SecondaryIndexChannel = o.SecondaryIndexChannel.map((x) => DataObjectReference_toJson(x));
  return j;
}

function WellboreFrame_fromJson(j0: unknown): m.WellboreFrame {
  const j = rt.jsonObject(j0, "WellboreFrame");
  return {
    $type: "WellboreFrame",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "WellboreFrame")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "WellboreFrame")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "WellboreFrame")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    VerticalReference: rt.has(j.VerticalReference) ? VerticalMeasurement_fromJson(j.VerticalReference) : undefined,
    Trajectory: rt.has(j.Trajectory) ? DataObjectReference_fromJson(j.Trajectory) : undefined,
    StratigraphicInterpretation: rt.has(j.StratigraphicInterpretation) ? DataObjectReference_fromJson(j.StratigraphicInterpretation) : undefined,
    RockFluidInterpretation: rt.has(j.RockFluidInterpretation) ? DataObjectReference_fromJson(j.RockFluidInterpretation) : undefined,
    WitsmlLog: rt.has(j.WitsmlLog) ? DataObjectReference_fromJson(j.WitsmlLog) : undefined,
    TvdDatum: rt.has(j.TvdDatum) ? rt.jsonDouble(j.TvdDatum) : undefined,
    TvdReference: rt.has(j.TvdReference) ? DataObjectReference_fromJson(j.TvdReference) : undefined,
    TvdCrs: rt.has(j.TvdCrs) ? DataObjectReference_fromJson(j.TvdCrs) : undefined,
    NodeCount: rt.jsonInteger(rt.get(j, "NodeCount", "WellboreFrame")),
    MinMd: rt.has(j.MinMd) ? measureFromJson(j.MinMd) : undefined,
    MaxMd: rt.has(j.MaxMd) ? measureFromJson(j.MaxMd) : undefined,
    SamplingInterval: rt.has(j.SamplingInterval) ? measureFromJson(j.SamplingInterval) : undefined,
    IndexKind: rt.has(j.IndexKind) ? rt.jsonEnum(j.IndexKind, E_ChannelIndexKind, "ChannelIndexKind") as m.ChannelIndexKind : undefined,
    ReferenceChannel: rt.has(j.ReferenceChannel) ? DataObjectReference_fromJson(j.ReferenceChannel) : undefined,
    GrowingObject: rt.has(j.GrowingObject) ? GrowingObject_fromJson(j.GrowingObject) : undefined,
    TimeCrs: rt.has(j.TimeCrs) ? DataObjectReference_fromJson(j.TimeCrs) : undefined,
    SeismicReferenceDatum: rt.has(j.SeismicReferenceDatum) ? rt.jsonDouble(j.SeismicReferenceDatum) : undefined,
    WeatheringVelocity: rt.has(j.WeatheringVelocity) ? rt.jsonDouble(j.WeatheringVelocity) : undefined,
    CorrectionAverageVelocity: rt.has(j.CorrectionAverageVelocity) ? rt.jsonDouble(j.CorrectionAverageVelocity) : undefined,
    CorrectionTimeShift: rt.has(j.CorrectionTimeShift) ? rt.jsonDouble(j.CorrectionTimeShift) : undefined,
    SecondaryIndexChannel: rt.has(j.SecondaryIndexChannel) ? rt.jsonList(j.SecondaryIndexChannel).map((x) => DataObjectReference_fromJson(x)) : [],
  };
}

function WellboreFrame_toXml(o: m.WellboreFrame, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "WellboreFrame.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "WellboreFrame.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "WellboreFrame.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.VerticalReference)) { const x = o.VerticalReference; VerticalMeasurement_toXml(x, el.child(NAMESPACES.resqml, "VerticalReference")); }
  if (rt.has(o.Trajectory)) { const x = o.Trajectory; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Trajectory")); }
  if (rt.has(o.StratigraphicInterpretation)) { const x = o.StratigraphicInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "StratigraphicInterpretation")); }
  if (rt.has(o.RockFluidInterpretation)) { const x = o.RockFluidInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "RockFluidInterpretation")); }
  if (rt.has(o.WitsmlLog)) { const x = o.WitsmlLog; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlLog")); }
  if (rt.has(o.TvdDatum)) { const x = o.TvdDatum; el.child(NAMESPACES.resqml, "TvdDatum").text = rt.formatDouble(x); }
  if (rt.has(o.TvdReference)) { const x = o.TvdReference; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TvdReference")); }
  if (rt.has(o.TvdCrs)) { const x = o.TvdCrs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TvdCrs")); }
  { const x = rt.req(o.NodeCount, "WellboreFrame.NodeCount"); el.child(NAMESPACES.resqml, "NodeCount").text = rt.formatInteger(x); }
  if (rt.has(o.MinMd)) { const x = o.MinMd; measureToXml(x, el.child(NAMESPACES.resqml, "MinMd")); }
  if (rt.has(o.MaxMd)) { const x = o.MaxMd; measureToXml(x, el.child(NAMESPACES.resqml, "MaxMd")); }
  if (rt.has(o.SamplingInterval)) { const x = o.SamplingInterval; measureToXml(x, el.child(NAMESPACES.resqml, "SamplingInterval")); }
  if (rt.has(o.IndexKind)) { const x = o.IndexKind; el.child(NAMESPACES.resqml, "IndexKind").text = x; }
  if (rt.has(o.ReferenceChannel)) { const x = o.ReferenceChannel; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ReferenceChannel")); }
  if (rt.has(o.GrowingObject)) { const x = o.GrowingObject; GrowingObject_toXml(x, el.child(NAMESPACES.resqml, "GrowingObject")); }
  if (rt.has(o.TimeCrs)) { const x = o.TimeCrs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TimeCrs")); }
  if (rt.has(o.SeismicReferenceDatum)) { const x = o.SeismicReferenceDatum; el.child(NAMESPACES.resqml, "SeismicReferenceDatum").text = rt.formatDouble(x); }
  if (rt.has(o.WeatheringVelocity)) { const x = o.WeatheringVelocity; el.child(NAMESPACES.resqml, "WeatheringVelocity").text = rt.formatDouble(x); }
  if (rt.has(o.CorrectionAverageVelocity)) { const x = o.CorrectionAverageVelocity; el.child(NAMESPACES.resqml, "CorrectionAverageVelocity").text = rt.formatDouble(x); }
  if (rt.has(o.CorrectionTimeShift)) { const x = o.CorrectionTimeShift; el.child(NAMESPACES.resqml, "CorrectionTimeShift").text = rt.formatDouble(x); }
  for (const x of o.SecondaryIndexChannel ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SecondaryIndexChannel"));
}

function WellboreFrame_fromXml(el: XmlElement): m.WellboreFrame {
  const v_Uuid: string = rt.req(el.get("uuid"), "WellboreFrame.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "WellboreFrame.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_VerticalReference: m.VerticalMeasurement | undefined;
  let v_Trajectory: m.DataObjectReference | undefined;
  let v_StratigraphicInterpretation: m.DataObjectReference | undefined;
  let v_RockFluidInterpretation: m.DataObjectReference | undefined;
  let v_WitsmlLog: m.DataObjectReference | undefined;
  let v_TvdDatum: number | undefined;
  let v_TvdReference: m.DataObjectReference | undefined;
  let v_TvdCrs: m.DataObjectReference | undefined;
  let v_NodeCount: number | undefined;
  let v_MinMd: m.Measure | undefined;
  let v_MaxMd: m.Measure | undefined;
  let v_SamplingInterval: m.Measure | undefined;
  let v_IndexKind: m.ChannelIndexKind | undefined;
  let v_ReferenceChannel: m.DataObjectReference | undefined;
  let v_GrowingObject: m.GrowingObject | undefined;
  let v_TimeCrs: m.DataObjectReference | undefined;
  let v_SeismicReferenceDatum: number | undefined;
  let v_WeatheringVelocity: number | undefined;
  let v_CorrectionAverageVelocity: number | undefined;
  let v_CorrectionTimeShift: number | undefined;
  const v_SecondaryIndexChannel: m.DataObjectReference[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "VerticalReference") v_VerticalReference = VerticalMeasurement_fromXml(x);
    else if (x.name === "Trajectory") v_Trajectory = DataObjectReference_fromXml(x);
    else if (x.name === "StratigraphicInterpretation") v_StratigraphicInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "RockFluidInterpretation") v_RockFluidInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "WitsmlLog") v_WitsmlLog = DataObjectReference_fromXml(x);
    else if (x.name === "TvdDatum") v_TvdDatum = rt.parseDouble(x.leafText());
    else if (x.name === "TvdReference") v_TvdReference = DataObjectReference_fromXml(x);
    else if (x.name === "TvdCrs") v_TvdCrs = DataObjectReference_fromXml(x);
    else if (x.name === "NodeCount") v_NodeCount = rt.parseInteger(x.leafText());
    else if (x.name === "MinMd") v_MinMd = measureFromXml(x);
    else if (x.name === "MaxMd") v_MaxMd = measureFromXml(x);
    else if (x.name === "SamplingInterval") v_SamplingInterval = measureFromXml(x);
    else if (x.name === "IndexKind") v_IndexKind = rt.textEnum(x.leafText(), E_ChannelIndexKind, "ChannelIndexKind") as m.ChannelIndexKind;
    else if (x.name === "ReferenceChannel") v_ReferenceChannel = DataObjectReference_fromXml(x);
    else if (x.name === "GrowingObject") v_GrowingObject = GrowingObject_fromXml(x);
    else if (x.name === "TimeCrs") v_TimeCrs = DataObjectReference_fromXml(x);
    else if (x.name === "SeismicReferenceDatum") v_SeismicReferenceDatum = rt.parseDouble(x.leafText());
    else if (x.name === "WeatheringVelocity") v_WeatheringVelocity = rt.parseDouble(x.leafText());
    else if (x.name === "CorrectionAverageVelocity") v_CorrectionAverageVelocity = rt.parseDouble(x.leafText());
    else if (x.name === "CorrectionTimeShift") v_CorrectionTimeShift = rt.parseDouble(x.leafText());
    else if (x.name === "SecondaryIndexChannel") v_SecondaryIndexChannel.push(DataObjectReference_fromXml(x));
    else throw new CodecError(`WellboreFrame: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreFrame",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "WellboreFrame.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    VerticalReference: v_VerticalReference,
    Trajectory: v_Trajectory,
    StratigraphicInterpretation: v_StratigraphicInterpretation,
    RockFluidInterpretation: v_RockFluidInterpretation,
    WitsmlLog: v_WitsmlLog,
    TvdDatum: v_TvdDatum,
    TvdReference: v_TvdReference,
    TvdCrs: v_TvdCrs,
    NodeCount: rt.req(v_NodeCount, "WellboreFrame.NodeCount"),
    MinMd: v_MinMd,
    MaxMd: v_MaxMd,
    SamplingInterval: v_SamplingInterval,
    IndexKind: v_IndexKind,
    ReferenceChannel: v_ReferenceChannel,
    GrowingObject: v_GrowingObject,
    TimeCrs: v_TimeCrs,
    SeismicReferenceDatum: v_SeismicReferenceDatum,
    WeatheringVelocity: v_WeatheringVelocity,
    CorrectionAverageVelocity: v_CorrectionAverageVelocity,
    CorrectionTimeShift: v_CorrectionTimeShift,
    SecondaryIndexChannel: v_SecondaryIndexChannel,
  };
}

function WellboreTrajectory_toJson(o: m.WellboreTrajectory): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "WellboreTrajectory.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "WellboreTrajectory.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "WellboreTrajectory.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.VerticalReference)) j.VerticalReference = VerticalMeasurement_toJson(o.VerticalReference);
  if (rt.has(o.MdDatum)) j.MdDatum = DataObjectReference_toJson(o.MdDatum);
  if (rt.has(o.StartMd)) j.StartMd = measureToJson(o.StartMd);
  if (rt.has(o.FinishMd)) j.FinishMd = measureToJson(o.FinishMd);
  if (rt.has(o.WitsmlTrajectory)) j.WitsmlTrajectory = DataObjectReference_toJson(o.WitsmlTrajectory);
  if (rt.has(o.MdDomain)) j.MdDomain = o.MdDomain;
  if (rt.has(o.AzimuthReference)) j.AzimuthReference = o.AzimuthReference;
  if (rt.has(o.SurveyType)) j.SurveyType = o.SurveyType;
  if (rt.has(o.TrajectoryType)) j.TrajectoryType = o.TrajectoryType;
  if (rt.has(o.KnotCount)) j.KnotCount = o.KnotCount;
  if (rt.has(o.DeviationSurvey)) j.DeviationSurvey = DataObjectReference_toJson(o.DeviationSurvey);
  if (rt.has(o.MdIntervalComment)) j.MdIntervalComment = o.MdIntervalComment;
  if (rt.has(o.LineKindIndex)) j.LineKindIndex = o.LineKindIndex;
  if (rt.has(o.ParentTrajectory)) j.ParentTrajectory = DataObjectReference_toJson(o.ParentTrajectory);
  if (rt.has(o.KickoffMd)) j.KickoffMd = measureToJson(o.KickoffMd);
  if (rt.has(o.ParentMd)) j.ParentMd = measureToJson(o.ParentMd);
  return j;
}

function WellboreTrajectory_fromJson(j0: unknown): m.WellboreTrajectory {
  const j = rt.jsonObject(j0, "WellboreTrajectory");
  return {
    $type: "WellboreTrajectory",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "WellboreTrajectory")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "WellboreTrajectory")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "WellboreTrajectory")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    VerticalReference: rt.has(j.VerticalReference) ? VerticalMeasurement_fromJson(j.VerticalReference) : undefined,
    MdDatum: rt.has(j.MdDatum) ? DataObjectReference_fromJson(j.MdDatum) : undefined,
    StartMd: rt.has(j.StartMd) ? measureFromJson(j.StartMd) : undefined,
    FinishMd: rt.has(j.FinishMd) ? measureFromJson(j.FinishMd) : undefined,
    WitsmlTrajectory: rt.has(j.WitsmlTrajectory) ? DataObjectReference_fromJson(j.WitsmlTrajectory) : undefined,
    MdDomain: rt.has(j.MdDomain) ? rt.jsonEnum(j.MdDomain, E_MdDomain, "MdDomain") as m.MdDomain : undefined,
    AzimuthReference: rt.has(j.AzimuthReference) ? rt.jsonEnum(j.AzimuthReference, E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind : undefined,
    SurveyType: rt.has(j.SurveyType) ? rt.jsonText(j.SurveyType) : undefined,
    TrajectoryType: rt.has(j.TrajectoryType) ? rt.jsonEnum(j.TrajectoryType, E_WellboreTrajectoryType, "WellboreTrajectoryType") as m.WellboreTrajectoryType : undefined,
    KnotCount: rt.has(j.KnotCount) ? rt.jsonInteger(j.KnotCount) : undefined,
    DeviationSurvey: rt.has(j.DeviationSurvey) ? DataObjectReference_fromJson(j.DeviationSurvey) : undefined,
    MdIntervalComment: rt.has(j.MdIntervalComment) ? rt.jsonText(j.MdIntervalComment) : undefined,
    LineKindIndex: rt.has(j.LineKindIndex) ? rt.jsonInteger(j.LineKindIndex) : undefined,
    ParentTrajectory: rt.has(j.ParentTrajectory) ? DataObjectReference_fromJson(j.ParentTrajectory) : undefined,
    KickoffMd: rt.has(j.KickoffMd) ? measureFromJson(j.KickoffMd) : undefined,
    ParentMd: rt.has(j.ParentMd) ? measureFromJson(j.ParentMd) : undefined,
  };
}

function WellboreTrajectory_toXml(o: m.WellboreTrajectory, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "WellboreTrajectory.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "WellboreTrajectory.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "WellboreTrajectory.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.VerticalReference)) { const x = o.VerticalReference; VerticalMeasurement_toXml(x, el.child(NAMESPACES.resqml, "VerticalReference")); }
  if (rt.has(o.MdDatum)) { const x = o.MdDatum; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MdDatum")); }
  if (rt.has(o.StartMd)) { const x = o.StartMd; measureToXml(x, el.child(NAMESPACES.resqml, "StartMd")); }
  if (rt.has(o.FinishMd)) { const x = o.FinishMd; measureToXml(x, el.child(NAMESPACES.resqml, "FinishMd")); }
  if (rt.has(o.WitsmlTrajectory)) { const x = o.WitsmlTrajectory; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlTrajectory")); }
  if (rt.has(o.MdDomain)) { const x = o.MdDomain; el.child(NAMESPACES.resqml, "MdDomain").text = x; }
  if (rt.has(o.AzimuthReference)) { const x = o.AzimuthReference; el.child(NAMESPACES.resqml, "AzimuthReference").text = x; }
  if (rt.has(o.SurveyType)) { const x = o.SurveyType; el.child(NAMESPACES.resqml, "SurveyType").text = x; }
  if (rt.has(o.TrajectoryType)) { const x = o.TrajectoryType; el.child(NAMESPACES.resqml, "TrajectoryType").text = x; }
  if (rt.has(o.KnotCount)) { const x = o.KnotCount; el.child(NAMESPACES.resqml, "KnotCount").text = rt.formatInteger(x); }
  if (rt.has(o.DeviationSurvey)) { const x = o.DeviationSurvey; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DeviationSurvey")); }
  if (rt.has(o.MdIntervalComment)) { const x = o.MdIntervalComment; el.child(NAMESPACES.resqml, "MdIntervalComment").text = x; }
  if (rt.has(o.LineKindIndex)) { const x = o.LineKindIndex; el.child(NAMESPACES.resqml, "LineKindIndex").text = rt.formatInteger(x); }
  if (rt.has(o.ParentTrajectory)) { const x = o.ParentTrajectory; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ParentTrajectory")); }
  if (rt.has(o.KickoffMd)) { const x = o.KickoffMd; measureToXml(x, el.child(NAMESPACES.resqml, "KickoffMd")); }
  if (rt.has(o.ParentMd)) { const x = o.ParentMd; measureToXml(x, el.child(NAMESPACES.resqml, "ParentMd")); }
}

function WellboreTrajectory_fromXml(el: XmlElement): m.WellboreTrajectory {
  const v_Uuid: string = rt.req(el.get("uuid"), "WellboreTrajectory.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "WellboreTrajectory.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_VerticalReference: m.VerticalMeasurement | undefined;
  let v_MdDatum: m.DataObjectReference | undefined;
  let v_StartMd: m.Measure | undefined;
  let v_FinishMd: m.Measure | undefined;
  let v_WitsmlTrajectory: m.DataObjectReference | undefined;
  let v_MdDomain: m.MdDomain | undefined;
  let v_AzimuthReference: m.NorthReferenceKind | undefined;
  let v_SurveyType: string | undefined;
  let v_TrajectoryType: m.WellboreTrajectoryType | undefined;
  let v_KnotCount: number | undefined;
  let v_DeviationSurvey: m.DataObjectReference | undefined;
  let v_MdIntervalComment: string | undefined;
  let v_LineKindIndex: number | undefined;
  let v_ParentTrajectory: m.DataObjectReference | undefined;
  let v_KickoffMd: m.Measure | undefined;
  let v_ParentMd: m.Measure | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "VerticalReference") v_VerticalReference = VerticalMeasurement_fromXml(x);
    else if (x.name === "MdDatum") v_MdDatum = DataObjectReference_fromXml(x);
    else if (x.name === "StartMd") v_StartMd = measureFromXml(x);
    else if (x.name === "FinishMd") v_FinishMd = measureFromXml(x);
    else if (x.name === "WitsmlTrajectory") v_WitsmlTrajectory = DataObjectReference_fromXml(x);
    else if (x.name === "MdDomain") v_MdDomain = rt.textEnum(x.leafText(), E_MdDomain, "MdDomain") as m.MdDomain;
    else if (x.name === "AzimuthReference") v_AzimuthReference = rt.textEnum(x.leafText(), E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind;
    else if (x.name === "SurveyType") v_SurveyType = x.leafText();
    else if (x.name === "TrajectoryType") v_TrajectoryType = rt.textEnum(x.leafText(), E_WellboreTrajectoryType, "WellboreTrajectoryType") as m.WellboreTrajectoryType;
    else if (x.name === "KnotCount") v_KnotCount = rt.parseInteger(x.leafText());
    else if (x.name === "DeviationSurvey") v_DeviationSurvey = DataObjectReference_fromXml(x);
    else if (x.name === "MdIntervalComment") v_MdIntervalComment = x.leafText();
    else if (x.name === "LineKindIndex") v_LineKindIndex = rt.parseInteger(x.leafText());
    else if (x.name === "ParentTrajectory") v_ParentTrajectory = DataObjectReference_fromXml(x);
    else if (x.name === "KickoffMd") v_KickoffMd = measureFromXml(x);
    else if (x.name === "ParentMd") v_ParentMd = measureFromXml(x);
    else throw new CodecError(`WellboreTrajectory: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreTrajectory",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "WellboreTrajectory.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    VerticalReference: v_VerticalReference,
    MdDatum: v_MdDatum,
    StartMd: v_StartMd,
    FinishMd: v_FinishMd,
    WitsmlTrajectory: v_WitsmlTrajectory,
    MdDomain: v_MdDomain,
    AzimuthReference: v_AzimuthReference,
    SurveyType: v_SurveyType,
    TrajectoryType: v_TrajectoryType,
    KnotCount: v_KnotCount,
    DeviationSurvey: v_DeviationSurvey,
    MdIntervalComment: v_MdIntervalComment,
    LineKindIndex: v_LineKindIndex,
    ParentTrajectory: v_ParentTrajectory,
    KickoffMd: v_KickoffMd,
    ParentMd: v_ParentMd,
  };
}

function ContinuousProperty_toJson(o: m.ContinuousProperty): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ContinuousProperty.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ContinuousProperty.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ContinuousProperty.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  j.Count = rt.req(o.Count, "ContinuousProperty.Count");
  j.IndexableElement = rt.req(o.IndexableElement, "ContinuousProperty.IndexableElement");
  j.SupportingRepresentation = DataObjectReference_toJson(rt.req(o.SupportingRepresentation, "ContinuousProperty.SupportingRepresentation"));
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.PatchIndex)) j.PatchIndex = o.PatchIndex;
  if (o.Facet && o.Facet.length) j.Facet = o.Facet.map((x) => PropertyFacet_toJson(x));
  if (o.LabelPerComponent && o.LabelPerComponent.length) j.LabelPerComponent = o.LabelPerComponent.map((x) => x);
  if (o.ArrayParts && o.ArrayParts.length) j.ArrayParts = o.ArrayParts.map((x) => DataArrayPart_toJson(x));
  if (rt.has(o.Log)) j.Log = LogCurveMetadata_toJson(o.Log);
  if (rt.has(o.Time)) j.Time = TimeAttachment_toJson(o.Time);
  if (rt.has(o.RealizationIndex)) j.RealizationIndex = o.RealizationIndex;
  if (rt.has(o.Reference)) j.Reference = ReferenceSupport_toJson(o.Reference);
  if (rt.has(o.ArrayRole)) j.ArrayRole = o.ArrayRole;
  if (o.AxisDefinition && o.AxisDefinition.length) j.AxisDefinition = o.AxisDefinition.map((x) => AxisDefinition_toJson(x));
  j.Uom = rt.req(o.Uom, "ContinuousProperty.Uom");
  if (rt.has(o.Statistics)) j.Statistics = FloatingPointArrayStatistics_toJson(o.Statistics);
  return j;
}

function ContinuousProperty_fromJson(j0: unknown): m.ContinuousProperty {
  const j = rt.jsonObject(j0, "ContinuousProperty");
  return {
    $type: "ContinuousProperty",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ContinuousProperty")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ContinuousProperty")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ContinuousProperty")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Count: rt.jsonInteger(rt.get(j, "Count", "ContinuousProperty")),
    IndexableElement: rt.jsonEnum(rt.get(j, "IndexableElement", "ContinuousProperty"), E_IndexableElement, "IndexableElement") as m.IndexableElement,
    SupportingRepresentation: DataObjectReference_fromJson(rt.get(j, "SupportingRepresentation", "ContinuousProperty")),
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    PatchIndex: rt.has(j.PatchIndex) ? rt.jsonInteger(j.PatchIndex) : undefined,
    Facet: rt.has(j.Facet) ? rt.jsonList(j.Facet).map((x) => PropertyFacet_fromJson(x)) : [],
    LabelPerComponent: rt.has(j.LabelPerComponent) ? rt.jsonList(j.LabelPerComponent).map((x) => rt.jsonText(x)) : [],
    ArrayParts: rt.has(j.ArrayParts) ? rt.jsonList(j.ArrayParts).map((x) => DataArrayPart_fromJson(x)) : [],
    Log: rt.has(j.Log) ? LogCurveMetadata_fromJson(j.Log) : undefined,
    Time: rt.has(j.Time) ? TimeAttachment_fromJson(j.Time) : undefined,
    RealizationIndex: rt.has(j.RealizationIndex) ? rt.jsonInteger(j.RealizationIndex) : undefined,
    Reference: rt.has(j.Reference) ? ReferenceSupport_fromJson(j.Reference) : undefined,
    ArrayRole: rt.has(j.ArrayRole) ? rt.jsonText(j.ArrayRole) : undefined,
    AxisDefinition: rt.has(j.AxisDefinition) ? rt.jsonList(j.AxisDefinition).map((x) => AxisDefinition_fromJson(x)) : [],
    Uom: rt.jsonText(rt.get(j, "Uom", "ContinuousProperty")),
    Statistics: rt.has(j.Statistics) ? FloatingPointArrayStatistics_fromJson(j.Statistics) : undefined,
  };
}

function ContinuousProperty_toXml(o: m.ContinuousProperty, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ContinuousProperty.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ContinuousProperty.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ContinuousProperty.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  { const x = rt.req(o.Count, "ContinuousProperty.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  { const x = rt.req(o.IndexableElement, "ContinuousProperty.IndexableElement"); el.child(NAMESPACES.resqml, "IndexableElement").text = x; }
  { const x = rt.req(o.SupportingRepresentation, "ContinuousProperty.SupportingRepresentation"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentation")); }
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.PatchIndex)) { const x = o.PatchIndex; el.child(NAMESPACES.resqml, "PatchIndex").text = rt.formatInteger(x); }
  for (const x of o.Facet ?? []) PropertyFacet_toXml(x, el.child(NAMESPACES.resqml, "Facet"));
  for (const x of o.LabelPerComponent ?? []) el.child(NAMESPACES.resqml, "LabelPerComponent").text = x;
  for (const x of o.ArrayParts ?? []) DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ArrayParts"));
  if (rt.has(o.Log)) { const x = o.Log; LogCurveMetadata_toXml(x, el.child(NAMESPACES.resqml, "Log")); }
  if (rt.has(o.Time)) { const x = o.Time; TimeAttachment_toXml(x, el.child(NAMESPACES.resqml, "Time")); }
  if (rt.has(o.RealizationIndex)) { const x = o.RealizationIndex; el.child(NAMESPACES.resqml, "RealizationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.Reference)) { const x = o.Reference; ReferenceSupport_toXml(x, el.child(NAMESPACES.resqml, "Reference")); }
  if (rt.has(o.ArrayRole)) { const x = o.ArrayRole; el.child(NAMESPACES.resqml, "ArrayRole").text = x; }
  for (const x of o.AxisDefinition ?? []) AxisDefinition_toXml(x, el.child(NAMESPACES.resqml, "AxisDefinition"));
  { const x = rt.req(o.Uom, "ContinuousProperty.Uom"); el.child(NAMESPACES.resqml, "Uom").text = x; }
  if (rt.has(o.Statistics)) { const x = o.Statistics; FloatingPointArrayStatistics_toXml(x, el.child(NAMESPACES.resqml, "Statistics")); }
}

function ContinuousProperty_fromXml(el: XmlElement): m.ContinuousProperty {
  const v_Uuid: string = rt.req(el.get("uuid"), "ContinuousProperty.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ContinuousProperty.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Count: number | undefined;
  let v_IndexableElement: m.IndexableElement | undefined;
  let v_SupportingRepresentation: m.DataObjectReference | undefined;
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_PatchIndex: number | undefined;
  const v_Facet: m.PropertyFacet[] = [];
  const v_LabelPerComponent: string[] = [];
  const v_ArrayParts: m.DataArrayPart[] = [];
  let v_Log: m.LogCurveMetadata | undefined;
  let v_Time: m.TimeAttachment | undefined;
  let v_RealizationIndex: number | undefined;
  let v_Reference: m.ReferenceSupport | undefined;
  let v_ArrayRole: string | undefined;
  const v_AxisDefinition: m.AxisDefinition[] = [];
  let v_Uom: string | undefined;
  let v_Statistics: m.FloatingPointArrayStatistics | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "IndexableElement") v_IndexableElement = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "SupportingRepresentation") v_SupportingRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "PatchIndex") v_PatchIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Facet") v_Facet.push(PropertyFacet_fromXml(x));
    else if (x.name === "LabelPerComponent") v_LabelPerComponent.push(x.leafText());
    else if (x.name === "ArrayParts") v_ArrayParts.push(DataArrayPart_fromXml(x));
    else if (x.name === "Log") v_Log = LogCurveMetadata_fromXml(x);
    else if (x.name === "Time") v_Time = TimeAttachment_fromXml(x);
    else if (x.name === "RealizationIndex") v_RealizationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Reference") v_Reference = ReferenceSupport_fromXml(x);
    else if (x.name === "ArrayRole") v_ArrayRole = x.leafText();
    else if (x.name === "AxisDefinition") v_AxisDefinition.push(AxisDefinition_fromXml(x));
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "Statistics") v_Statistics = FloatingPointArrayStatistics_fromXml(x);
    else throw new CodecError(`ContinuousProperty: unexpected element ${x.name}`);
  }
  return {
    $type: "ContinuousProperty",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ContinuousProperty.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Count: rt.req(v_Count, "ContinuousProperty.Count"),
    IndexableElement: rt.req(v_IndexableElement, "ContinuousProperty.IndexableElement"),
    SupportingRepresentation: rt.req(v_SupportingRepresentation, "ContinuousProperty.SupportingRepresentation"),
    PropertyKind: v_PropertyKind,
    PatchIndex: v_PatchIndex,
    Facet: v_Facet,
    LabelPerComponent: v_LabelPerComponent,
    ArrayParts: v_ArrayParts,
    Log: v_Log,
    Time: v_Time,
    RealizationIndex: v_RealizationIndex,
    Reference: v_Reference,
    ArrayRole: v_ArrayRole,
    AxisDefinition: v_AxisDefinition,
    Uom: rt.req(v_Uom, "ContinuousProperty.Uom"),
    Statistics: v_Statistics,
  };
}

function SaturationFunction_toJson(o: m.SaturationFunction): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.FunctionKind = rt.req(o.FunctionKind, "SaturationFunction.FunctionKind");
  if (rt.has(o.Process)) j.Process = o.Process;
  j.WettingPhase = rt.req(o.WettingPhase, "SaturationFunction.WettingPhase");
  j.NonWettingPhase = rt.req(o.NonWettingPhase, "SaturationFunction.NonWettingPhase");
  return j;
}

function SaturationFunction_fromJson(j0: unknown): m.SaturationFunction {
  const j = rt.jsonObject(j0, "SaturationFunction");
  return {
    $type: "SaturationFunction",
    FunctionKind: rt.jsonEnum(rt.get(j, "FunctionKind", "SaturationFunction"), E_SaturationFunctionKind, "SaturationFunctionKind") as m.SaturationFunctionKind,
    Process: rt.has(j.Process) ? rt.jsonEnum(j.Process, E_SaturationProcess, "SaturationProcess") as m.SaturationProcess : undefined,
    WettingPhase: rt.jsonEnum(rt.get(j, "WettingPhase", "SaturationFunction"), E_FluidPhase, "FluidPhase") as m.FluidPhase,
    NonWettingPhase: rt.jsonEnum(rt.get(j, "NonWettingPhase", "SaturationFunction"), E_FluidPhase, "FluidPhase") as m.FluidPhase,
  };
}

function SaturationFunction_toXml(o: m.SaturationFunction, el: XmlElement): void {
  { const x = rt.req(o.FunctionKind, "SaturationFunction.FunctionKind"); el.child(NAMESPACES.resqml, "FunctionKind").text = x; }
  if (rt.has(o.Process)) { const x = o.Process; el.child(NAMESPACES.resqml, "Process").text = x; }
  { const x = rt.req(o.WettingPhase, "SaturationFunction.WettingPhase"); el.child(NAMESPACES.resqml, "WettingPhase").text = x; }
  { const x = rt.req(o.NonWettingPhase, "SaturationFunction.NonWettingPhase"); el.child(NAMESPACES.resqml, "NonWettingPhase").text = x; }
}

function SaturationFunction_fromXml(el: XmlElement): m.SaturationFunction {
  let v_FunctionKind: m.SaturationFunctionKind | undefined;
  let v_Process: m.SaturationProcess | undefined;
  let v_WettingPhase: m.FluidPhase | undefined;
  let v_NonWettingPhase: m.FluidPhase | undefined;
  for (const x of el.children) {
    if (x.name === "FunctionKind") v_FunctionKind = rt.textEnum(x.leafText(), E_SaturationFunctionKind, "SaturationFunctionKind") as m.SaturationFunctionKind;
    else if (x.name === "Process") v_Process = rt.textEnum(x.leafText(), E_SaturationProcess, "SaturationProcess") as m.SaturationProcess;
    else if (x.name === "WettingPhase") v_WettingPhase = rt.textEnum(x.leafText(), E_FluidPhase, "FluidPhase") as m.FluidPhase;
    else if (x.name === "NonWettingPhase") v_NonWettingPhase = rt.textEnum(x.leafText(), E_FluidPhase, "FluidPhase") as m.FluidPhase;
    else throw new CodecError(`SaturationFunction: unexpected element ${x.name}`);
  }
  return {
    $type: "SaturationFunction",
    FunctionKind: rt.req(v_FunctionKind, "SaturationFunction.FunctionKind"),
    Process: v_Process,
    WettingPhase: rt.req(v_WettingPhase, "SaturationFunction.WettingPhase"),
    NonWettingPhase: rt.req(v_NonWettingPhase, "SaturationFunction.NonWettingPhase"),
  };
}

function UncertainQuantityParameter_toJson(o: m.UncertainQuantityParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "UncertainQuantityParameter.Title");
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Selection)) j.Selection = o.Selection;
  j.IsUncertain = rt.req(o.IsUncertain, "UncertainQuantityParameter.IsUncertain");
  if (o.Key && o.Key.length) j.Key = o.Key.map((x) => AbstractParameterKey_toJson(x));
  j.Distribution = Distribution_toJson(rt.req(o.Distribution, "UncertainQuantityParameter.Distribution"));
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  return j;
}

function UncertainQuantityParameter_fromJson(j0: unknown): m.UncertainQuantityParameter {
  const j = rt.jsonObject(j0, "UncertainQuantityParameter");
  return {
    $type: "UncertainQuantityParameter",
    Title: rt.jsonText(rt.get(j, "Title", "UncertainQuantityParameter")),
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Selection: rt.has(j.Selection) ? rt.jsonText(j.Selection) : undefined,
    IsUncertain: rt.jsonBoolean(rt.get(j, "IsUncertain", "UncertainQuantityParameter")),
    Key: rt.has(j.Key) ? rt.jsonList(j.Key).map((x) => AbstractParameterKey_fromJson(x)) : [],
    Distribution: Distribution_fromJson(rt.get(j, "Distribution", "UncertainQuantityParameter")),
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
  };
}

function UncertainQuantityParameter_toXml(o: m.UncertainQuantityParameter, el: XmlElement): void {
  { const x = rt.req(o.Title, "UncertainQuantityParameter.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Selection)) { const x = o.Selection; el.child(NAMESPACES.eml, "Selection").text = x; }
  { const x = rt.req(o.IsUncertain, "UncertainQuantityParameter.IsUncertain"); el.child(NAMESPACES.eml, "IsUncertain").text = rt.formatBoolean(x); }
  for (const x of o.Key ?? []) AbstractParameterKey_toXml(x, el.child(NAMESPACES.eml, "Key"));
  { const x = rt.req(o.Distribution, "UncertainQuantityParameter.Distribution"); Distribution_toXml(x, el.child(NAMESPACES.resqml, "Distribution")); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
}

function UncertainQuantityParameter_fromXml(el: XmlElement): m.UncertainQuantityParameter {
  let v_Title: string | undefined;
  let v_Index: number | undefined;
  let v_Selection: string | undefined;
  let v_IsUncertain: boolean | undefined;
  const v_Key: m.AbstractParameterKey[] = [];
  let v_Distribution: m.Distribution | undefined;
  let v_Uom: string | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Selection") v_Selection = x.leafText();
    else if (x.name === "IsUncertain") v_IsUncertain = rt.parseBoolean(x.leafText());
    else if (x.name === "Key") v_Key.push(AbstractParameterKey_fromXml(x));
    else if (x.name === "Distribution") v_Distribution = Distribution_fromXml(x);
    else if (x.name === "Uom") v_Uom = x.leafText();
    else throw new CodecError(`UncertainQuantityParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "UncertainQuantityParameter",
    Title: rt.req(v_Title, "UncertainQuantityParameter.Title"),
    Index: v_Index,
    Selection: v_Selection,
    IsUncertain: rt.req(v_IsUncertain, "UncertainQuantityParameter.IsUncertain"),
    Key: v_Key,
    Distribution: rt.req(v_Distribution, "UncertainQuantityParameter.Distribution"),
    Uom: v_Uom,
  };
}

function ProvenanceActivity_toJson(o: m.ProvenanceActivity): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ProvenanceActivity.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ProvenanceActivity.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ProvenanceActivity.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.Parent)) j.Parent = DataObjectReference_toJson(o.Parent);
  j.ActivityDescriptor = DataObjectReference_toJson(rt.req(o.ActivityDescriptor, "ProvenanceActivity.ActivityDescriptor"));
  if (o.Parameter && o.Parameter.length) j.Parameter = o.Parameter.map((x) => AbstractActivityParameter_toJson(x));
  if (rt.has(o.StartTime)) j.StartTime = o.StartTime;
  if (rt.has(o.EndTime)) j.EndTime = o.EndTime;
  if (o.WasAssociatedWith && o.WasAssociatedWith.length) j.WasAssociatedWith = o.WasAssociatedWith.map((x) => x);
  if (o.Used && o.Used.length) j.Used = o.Used.map((x) => DataObjectReference_toJson(x));
  if (o.Generated && o.Generated.length) j.Generated = o.Generated.map((x) => DataObjectReference_toJson(x));
  if (o.Correlation && o.Correlation.length) j.Correlation = o.Correlation.map((x) => ParameterCorrelation_toJson(x));
  return j;
}

function ProvenanceActivity_fromJson(j0: unknown): m.ProvenanceActivity {
  const j = rt.jsonObject(j0, "ProvenanceActivity");
  return {
    $type: "ProvenanceActivity",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ProvenanceActivity")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ProvenanceActivity")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ProvenanceActivity")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Parent: rt.has(j.Parent) ? DataObjectReference_fromJson(j.Parent) : undefined,
    ActivityDescriptor: DataObjectReference_fromJson(rt.get(j, "ActivityDescriptor", "ProvenanceActivity")),
    Parameter: rt.has(j.Parameter) ? rt.jsonList(j.Parameter).map((x) => AbstractActivityParameter_fromJson(x)) : [],
    StartTime: rt.has(j.StartTime) ? rt.jsonText(j.StartTime) : undefined,
    EndTime: rt.has(j.EndTime) ? rt.jsonText(j.EndTime) : undefined,
    WasAssociatedWith: rt.has(j.WasAssociatedWith) ? rt.jsonList(j.WasAssociatedWith).map((x) => rt.jsonText(x)) : [],
    Used: rt.has(j.Used) ? rt.jsonList(j.Used).map((x) => DataObjectReference_fromJson(x)) : [],
    Generated: rt.has(j.Generated) ? rt.jsonList(j.Generated).map((x) => DataObjectReference_fromJson(x)) : [],
    Correlation: rt.has(j.Correlation) ? rt.jsonList(j.Correlation).map((x) => ParameterCorrelation_fromJson(x)) : [],
  };
}

function ProvenanceActivity_toXml(o: m.ProvenanceActivity, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ProvenanceActivity.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ProvenanceActivity.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ProvenanceActivity.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.Parent)) { const x = o.Parent; DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "Parent")); }
  { const x = rt.req(o.ActivityDescriptor, "ProvenanceActivity.ActivityDescriptor"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "ActivityDescriptor")); }
  for (const x of o.Parameter ?? []) AbstractActivityParameter_toXml(x, el.child(NAMESPACES.eml, "Parameter"));
  if (rt.has(o.StartTime)) { const x = o.StartTime; el.child(NAMESPACES.resqml, "StartTime").text = x; }
  if (rt.has(o.EndTime)) { const x = o.EndTime; el.child(NAMESPACES.resqml, "EndTime").text = x; }
  for (const x of o.WasAssociatedWith ?? []) el.child(NAMESPACES.resqml, "WasAssociatedWith").text = x;
  for (const x of o.Used ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Used"));
  for (const x of o.Generated ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Generated"));
  for (const x of o.Correlation ?? []) ParameterCorrelation_toXml(x, el.child(NAMESPACES.resqml, "Correlation"));
}

function ProvenanceActivity_fromXml(el: XmlElement): m.ProvenanceActivity {
  const v_Uuid: string = rt.req(el.get("uuid"), "ProvenanceActivity.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ProvenanceActivity.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_Parent: m.DataObjectReference | undefined;
  let v_ActivityDescriptor: m.DataObjectReference | undefined;
  const v_Parameter: m.AbstractActivityParameter[] = [];
  let v_StartTime: string | undefined;
  let v_EndTime: string | undefined;
  const v_WasAssociatedWith: string[] = [];
  const v_Used: m.DataObjectReference[] = [];
  const v_Generated: m.DataObjectReference[] = [];
  const v_Correlation: m.ParameterCorrelation[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Parent") v_Parent = DataObjectReference_fromXml(x);
    else if (x.name === "ActivityDescriptor") v_ActivityDescriptor = DataObjectReference_fromXml(x);
    else if (x.name === "Parameter") v_Parameter.push(AbstractActivityParameter_fromXml(x));
    else if (x.name === "StartTime") v_StartTime = x.leafText();
    else if (x.name === "EndTime") v_EndTime = x.leafText();
    else if (x.name === "WasAssociatedWith") v_WasAssociatedWith.push(x.leafText());
    else if (x.name === "Used") v_Used.push(DataObjectReference_fromXml(x));
    else if (x.name === "Generated") v_Generated.push(DataObjectReference_fromXml(x));
    else if (x.name === "Correlation") v_Correlation.push(ParameterCorrelation_fromXml(x));
    else throw new CodecError(`ProvenanceActivity: unexpected element ${x.name}`);
  }
  return {
    $type: "ProvenanceActivity",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ProvenanceActivity.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Parent: v_Parent,
    ActivityDescriptor: rt.req(v_ActivityDescriptor, "ProvenanceActivity.ActivityDescriptor"),
    Parameter: v_Parameter,
    StartTime: v_StartTime,
    EndTime: v_EndTime,
    WasAssociatedWith: v_WasAssociatedWith,
    Used: v_Used,
    Generated: v_Generated,
    Correlation: v_Correlation,
  };
}

function SeismicLineFeature_toJson(o: m.SeismicLineFeature): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "SeismicLineFeature.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "SeismicLineFeature.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "SeismicLineFeature.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  if (rt.has(o.AcquisitionMethod)) j.AcquisitionMethod = o.AcquisitionMethod;
  if (rt.has(o.TraceCount)) j.TraceCount = o.TraceCount;
  if (rt.has(o.IsPartOf)) j.IsPartOf = DataObjectReference_toJson(o.IsPartOf);
  if (rt.has(o.ShotPointLine)) j.ShotPointLine = DataObjectReference_toJson(o.ShotPointLine);
  if (rt.has(o.TraceLabels)) j.TraceLabels = DataArrayPart_toJson(o.TraceLabels);
  if (rt.has(o.NearestShotPointIndices)) j.NearestShotPointIndices = DataArrayPart_toJson(o.NearestShotPointIndices);
  return j;
}

function SeismicLineFeature_fromJson(j0: unknown): m.SeismicLineFeature {
  const j = rt.jsonObject(j0, "SeismicLineFeature");
  return {
    $type: "SeismicLineFeature",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "SeismicLineFeature")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "SeismicLineFeature")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "SeismicLineFeature")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
    AcquisitionMethod: rt.has(j.AcquisitionMethod) ? rt.jsonEnum(j.AcquisitionMethod, E_SeismicAcquisitionMethod, "SeismicAcquisitionMethod") as m.SeismicAcquisitionMethod : undefined,
    TraceCount: rt.has(j.TraceCount) ? rt.jsonInteger(j.TraceCount) : undefined,
    IsPartOf: rt.has(j.IsPartOf) ? DataObjectReference_fromJson(j.IsPartOf) : undefined,
    ShotPointLine: rt.has(j.ShotPointLine) ? DataObjectReference_fromJson(j.ShotPointLine) : undefined,
    TraceLabels: rt.has(j.TraceLabels) ? DataArrayPart_fromJson(j.TraceLabels) : undefined,
    NearestShotPointIndices: rt.has(j.NearestShotPointIndices) ? DataArrayPart_fromJson(j.NearestShotPointIndices) : undefined,
  };
}

function SeismicLineFeature_toXml(o: m.SeismicLineFeature, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "SeismicLineFeature.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "SeismicLineFeature.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "SeismicLineFeature.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
  if (rt.has(o.AcquisitionMethod)) { const x = o.AcquisitionMethod; el.child(NAMESPACES.resqml, "AcquisitionMethod").text = x; }
  if (rt.has(o.TraceCount)) { const x = o.TraceCount; el.child(NAMESPACES.resqml, "TraceCount").text = rt.formatInteger(x); }
  if (rt.has(o.IsPartOf)) { const x = o.IsPartOf; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "IsPartOf")); }
  if (rt.has(o.ShotPointLine)) { const x = o.ShotPointLine; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ShotPointLine")); }
  if (rt.has(o.TraceLabels)) { const x = o.TraceLabels; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "TraceLabels")); }
  if (rt.has(o.NearestShotPointIndices)) { const x = o.NearestShotPointIndices; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "NearestShotPointIndices")); }
}

function SeismicLineFeature_fromXml(el: XmlElement): m.SeismicLineFeature {
  const v_Uuid: string = rt.req(el.get("uuid"), "SeismicLineFeature.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "SeismicLineFeature.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  let v_AcquisitionMethod: m.SeismicAcquisitionMethod | undefined;
  let v_TraceCount: number | undefined;
  let v_IsPartOf: m.DataObjectReference | undefined;
  let v_ShotPointLine: m.DataObjectReference | undefined;
  let v_TraceLabels: m.DataArrayPart | undefined;
  let v_NearestShotPointIndices: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else if (x.name === "AcquisitionMethod") v_AcquisitionMethod = rt.textEnum(x.leafText(), E_SeismicAcquisitionMethod, "SeismicAcquisitionMethod") as m.SeismicAcquisitionMethod;
    else if (x.name === "TraceCount") v_TraceCount = rt.parseInteger(x.leafText());
    else if (x.name === "IsPartOf") v_IsPartOf = DataObjectReference_fromXml(x);
    else if (x.name === "ShotPointLine") v_ShotPointLine = DataObjectReference_fromXml(x);
    else if (x.name === "TraceLabels") v_TraceLabels = DataArrayPart_fromXml(x);
    else if (x.name === "NearestShotPointIndices") v_NearestShotPointIndices = DataArrayPart_fromXml(x);
    else throw new CodecError(`SeismicLineFeature: unexpected element ${x.name}`);
  }
  return {
    $type: "SeismicLineFeature",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "SeismicLineFeature.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
    AcquisitionMethod: v_AcquisitionMethod,
    TraceCount: v_TraceCount,
    IsPartOf: v_IsPartOf,
    ShotPointLine: v_ShotPointLine,
    TraceLabels: v_TraceLabels,
    NearestShotPointIndices: v_NearestShotPointIndices,
  };
}

function Grid3d_toJson(o: m.Grid3d): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "Grid3d.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "Grid3d.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "Grid3d.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  j.CellCount = rt.req(o.CellCount, "Grid3d.CellCount");
  j.NodeCount = rt.req(o.NodeCount, "Grid3d.NodeCount");
  j.FaceCount = rt.req(o.FaceCount, "Grid3d.FaceCount");
  if (rt.has(o.Ijk)) j.Ijk = IjkOption_toJson(o.Ijk);
  if (rt.has(o.CellShape)) j.CellShape = o.CellShape;
  if (rt.has(o.ParentGrid)) j.ParentGrid = DataObjectReference_toJson(o.ParentGrid);
  if (rt.has(o.ParentWindow)) j.ParentWindow = ParentWindow_toJson(o.ParentWindow);
  if (rt.has(o.ChildGridActivation)) j.ChildGridActivation = Activation_toJson(o.ChildGridActivation);
  if (rt.has(o.StratigraphicInterpretation)) j.StratigraphicInterpretation = DataObjectReference_toJson(o.StratigraphicInterpretation);
  if (rt.has(o.RockFluidInterpretation)) j.RockFluidInterpretation = DataObjectReference_toJson(o.RockFluidInterpretation);
  if (o.OriginalGrid && o.OriginalGrid.length) j.OriginalGrid = o.OriginalGrid.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.TruncationCellCount)) j.TruncationCellCount = o.TruncationCellCount;
  if (rt.has(o.TruncationFaceCount)) j.TruncationFaceCount = o.TruncationFaceCount;
  if (rt.has(o.TruncationNodeCount)) j.TruncationNodeCount = o.TruncationNodeCount;
  if (rt.has(o.WellboreAlignment)) j.WellboreAlignment = WellboreAlignment_toJson(o.WellboreAlignment);
  return j;
}

function Grid3d_fromJson(j0: unknown): m.Grid3d {
  const j = rt.jsonObject(j0, "Grid3d");
  return {
    $type: "Grid3d",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "Grid3d")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "Grid3d")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "Grid3d")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    CellCount: rt.jsonInteger(rt.get(j, "CellCount", "Grid3d")),
    NodeCount: rt.jsonInteger(rt.get(j, "NodeCount", "Grid3d")),
    FaceCount: rt.jsonInteger(rt.get(j, "FaceCount", "Grid3d")),
    Ijk: rt.has(j.Ijk) ? IjkOption_fromJson(j.Ijk) : undefined,
    CellShape: rt.has(j.CellShape) ? rt.jsonEnum(j.CellShape, E_CellShape, "CellShape") as m.CellShape : undefined,
    ParentGrid: rt.has(j.ParentGrid) ? DataObjectReference_fromJson(j.ParentGrid) : undefined,
    ParentWindow: rt.has(j.ParentWindow) ? ParentWindow_fromJson(j.ParentWindow) : undefined,
    ChildGridActivation: rt.has(j.ChildGridActivation) ? Activation_fromJson(j.ChildGridActivation) : undefined,
    StratigraphicInterpretation: rt.has(j.StratigraphicInterpretation) ? DataObjectReference_fromJson(j.StratigraphicInterpretation) : undefined,
    RockFluidInterpretation: rt.has(j.RockFluidInterpretation) ? DataObjectReference_fromJson(j.RockFluidInterpretation) : undefined,
    OriginalGrid: rt.has(j.OriginalGrid) ? rt.jsonList(j.OriginalGrid).map((x) => DataObjectReference_fromJson(x)) : [],
    TruncationCellCount: rt.has(j.TruncationCellCount) ? rt.jsonInteger(j.TruncationCellCount) : undefined,
    TruncationFaceCount: rt.has(j.TruncationFaceCount) ? rt.jsonInteger(j.TruncationFaceCount) : undefined,
    TruncationNodeCount: rt.has(j.TruncationNodeCount) ? rt.jsonInteger(j.TruncationNodeCount) : undefined,
    WellboreAlignment: rt.has(j.WellboreAlignment) ? WellboreAlignment_fromJson(j.WellboreAlignment) : undefined,
  };
}

function Grid3d_toXml(o: m.Grid3d, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "Grid3d.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "Grid3d.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "Grid3d.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  { const x = rt.req(o.CellCount, "Grid3d.CellCount"); el.child(NAMESPACES.resqml, "CellCount").text = rt.formatInteger(x); }
  { const x = rt.req(o.NodeCount, "Grid3d.NodeCount"); el.child(NAMESPACES.resqml, "NodeCount").text = rt.formatInteger(x); }
  { const x = rt.req(o.FaceCount, "Grid3d.FaceCount"); el.child(NAMESPACES.resqml, "FaceCount").text = rt.formatInteger(x); }
  if (rt.has(o.Ijk)) { const x = o.Ijk; IjkOption_toXml(x, el.child(NAMESPACES.resqml, "Ijk")); }
  if (rt.has(o.CellShape)) { const x = o.CellShape; el.child(NAMESPACES.resqml, "CellShape").text = x; }
  if (rt.has(o.ParentGrid)) { const x = o.ParentGrid; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ParentGrid")); }
  if (rt.has(o.ParentWindow)) { const x = o.ParentWindow; ParentWindow_toXml(x, el.child(NAMESPACES.resqml, "ParentWindow")); }
  if (rt.has(o.ChildGridActivation)) { const x = o.ChildGridActivation; Activation_toXml(x, el.child(NAMESPACES.resqml, "ChildGridActivation")); }
  if (rt.has(o.StratigraphicInterpretation)) { const x = o.StratigraphicInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "StratigraphicInterpretation")); }
  if (rt.has(o.RockFluidInterpretation)) { const x = o.RockFluidInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "RockFluidInterpretation")); }
  for (const x of o.OriginalGrid ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "OriginalGrid"));
  if (rt.has(o.TruncationCellCount)) { const x = o.TruncationCellCount; el.child(NAMESPACES.resqml, "TruncationCellCount").text = rt.formatInteger(x); }
  if (rt.has(o.TruncationFaceCount)) { const x = o.TruncationFaceCount; el.child(NAMESPACES.resqml, "TruncationFaceCount").text = rt.formatInteger(x); }
  if (rt.has(o.TruncationNodeCount)) { const x = o.TruncationNodeCount; el.child(NAMESPACES.resqml, "TruncationNodeCount").text = rt.formatInteger(x); }
  if (rt.has(o.WellboreAlignment)) { const x = o.WellboreAlignment; WellboreAlignment_toXml(x, el.child(NAMESPACES.resqml, "WellboreAlignment")); }
}

function Grid3d_fromXml(el: XmlElement): m.Grid3d {
  const v_Uuid: string = rt.req(el.get("uuid"), "Grid3d.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "Grid3d.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_CellCount: number | undefined;
  let v_NodeCount: number | undefined;
  let v_FaceCount: number | undefined;
  let v_Ijk: m.IjkOption | undefined;
  let v_CellShape: m.CellShape | undefined;
  let v_ParentGrid: m.DataObjectReference | undefined;
  let v_ParentWindow: m.ParentWindow | undefined;
  let v_ChildGridActivation: m.Activation | undefined;
  let v_StratigraphicInterpretation: m.DataObjectReference | undefined;
  let v_RockFluidInterpretation: m.DataObjectReference | undefined;
  const v_OriginalGrid: m.DataObjectReference[] = [];
  let v_TruncationCellCount: number | undefined;
  let v_TruncationFaceCount: number | undefined;
  let v_TruncationNodeCount: number | undefined;
  let v_WellboreAlignment: m.WellboreAlignment | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "CellCount") v_CellCount = rt.parseInteger(x.leafText());
    else if (x.name === "NodeCount") v_NodeCount = rt.parseInteger(x.leafText());
    else if (x.name === "FaceCount") v_FaceCount = rt.parseInteger(x.leafText());
    else if (x.name === "Ijk") v_Ijk = IjkOption_fromXml(x);
    else if (x.name === "CellShape") v_CellShape = rt.textEnum(x.leafText(), E_CellShape, "CellShape") as m.CellShape;
    else if (x.name === "ParentGrid") v_ParentGrid = DataObjectReference_fromXml(x);
    else if (x.name === "ParentWindow") v_ParentWindow = ParentWindow_fromXml(x);
    else if (x.name === "ChildGridActivation") v_ChildGridActivation = Activation_fromXml(x);
    else if (x.name === "StratigraphicInterpretation") v_StratigraphicInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "RockFluidInterpretation") v_RockFluidInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "OriginalGrid") v_OriginalGrid.push(DataObjectReference_fromXml(x));
    else if (x.name === "TruncationCellCount") v_TruncationCellCount = rt.parseInteger(x.leafText());
    else if (x.name === "TruncationFaceCount") v_TruncationFaceCount = rt.parseInteger(x.leafText());
    else if (x.name === "TruncationNodeCount") v_TruncationNodeCount = rt.parseInteger(x.leafText());
    else if (x.name === "WellboreAlignment") v_WellboreAlignment = WellboreAlignment_fromXml(x);
    else throw new CodecError(`Grid3d: unexpected element ${x.name}`);
  }
  return {
    $type: "Grid3d",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "Grid3d.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    CellCount: rt.req(v_CellCount, "Grid3d.CellCount"),
    NodeCount: rt.req(v_NodeCount, "Grid3d.NodeCount"),
    FaceCount: rt.req(v_FaceCount, "Grid3d.FaceCount"),
    Ijk: v_Ijk,
    CellShape: v_CellShape,
    ParentGrid: v_ParentGrid,
    ParentWindow: v_ParentWindow,
    ChildGridActivation: v_ChildGridActivation,
    StratigraphicInterpretation: v_StratigraphicInterpretation,
    RockFluidInterpretation: v_RockFluidInterpretation,
    OriginalGrid: v_OriginalGrid,
    TruncationCellCount: v_TruncationCellCount,
    TruncationFaceCount: v_TruncationFaceCount,
    TruncationNodeCount: v_TruncationNodeCount,
    WellboreAlignment: v_WellboreAlignment,
  };
}

function Regrid_toJson(o: m.Regrid): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.InitialIndexOnParentGrid = rt.req(o.InitialIndexOnParentGrid, "Regrid.InitialIndexOnParentGrid");
  if (rt.has(o.IntervalCount)) j.IntervalCount = o.IntervalCount;
  if (rt.has(o.ParentCountPerInterval)) j.ParentCountPerInterval = DataArrayPart_toJson(o.ParentCountPerInterval);
  if (rt.has(o.ChildCountPerInterval)) j.ChildCountPerInterval = DataArrayPart_toJson(o.ChildCountPerInterval);
  if (rt.has(o.ChildCellWeights)) j.ChildCellWeights = DataArrayPart_toJson(o.ChildCellWeights);
  return j;
}

function Regrid_fromJson(j0: unknown): m.Regrid {
  const j = rt.jsonObject(j0, "Regrid");
  return {
    $type: "Regrid",
    InitialIndexOnParentGrid: rt.jsonInteger(rt.get(j, "InitialIndexOnParentGrid", "Regrid")),
    IntervalCount: rt.has(j.IntervalCount) ? rt.jsonInteger(j.IntervalCount) : undefined,
    ParentCountPerInterval: rt.has(j.ParentCountPerInterval) ? DataArrayPart_fromJson(j.ParentCountPerInterval) : undefined,
    ChildCountPerInterval: rt.has(j.ChildCountPerInterval) ? DataArrayPart_fromJson(j.ChildCountPerInterval) : undefined,
    ChildCellWeights: rt.has(j.ChildCellWeights) ? DataArrayPart_fromJson(j.ChildCellWeights) : undefined,
  };
}

function Regrid_toXml(o: m.Regrid, el: XmlElement): void {
  { const x = rt.req(o.InitialIndexOnParentGrid, "Regrid.InitialIndexOnParentGrid"); el.child(NAMESPACES.resqml, "InitialIndexOnParentGrid").text = rt.formatInteger(x); }
  if (rt.has(o.IntervalCount)) { const x = o.IntervalCount; el.child(NAMESPACES.resqml, "IntervalCount").text = rt.formatInteger(x); }
  if (rt.has(o.ParentCountPerInterval)) { const x = o.ParentCountPerInterval; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ParentCountPerInterval")); }
  if (rt.has(o.ChildCountPerInterval)) { const x = o.ChildCountPerInterval; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ChildCountPerInterval")); }
  if (rt.has(o.ChildCellWeights)) { const x = o.ChildCellWeights; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ChildCellWeights")); }
}

function Regrid_fromXml(el: XmlElement): m.Regrid {
  let v_InitialIndexOnParentGrid: number | undefined;
  let v_IntervalCount: number | undefined;
  let v_ParentCountPerInterval: m.DataArrayPart | undefined;
  let v_ChildCountPerInterval: m.DataArrayPart | undefined;
  let v_ChildCellWeights: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "InitialIndexOnParentGrid") v_InitialIndexOnParentGrid = rt.parseInteger(x.leafText());
    else if (x.name === "IntervalCount") v_IntervalCount = rt.parseInteger(x.leafText());
    else if (x.name === "ParentCountPerInterval") v_ParentCountPerInterval = DataArrayPart_fromXml(x);
    else if (x.name === "ChildCountPerInterval") v_ChildCountPerInterval = DataArrayPart_fromXml(x);
    else if (x.name === "ChildCellWeights") v_ChildCellWeights = DataArrayPart_fromXml(x);
    else throw new CodecError(`Regrid: unexpected element ${x.name}`);
  }
  return {
    $type: "Regrid",
    InitialIndexOnParentGrid: rt.req(v_InitialIndexOnParentGrid, "Regrid.InitialIndexOnParentGrid"),
    IntervalCount: v_IntervalCount,
    ParentCountPerInterval: v_ParentCountPerInterval,
    ChildCountPerInterval: v_ChildCountPerInterval,
    ChildCellWeights: v_ChildCellWeights,
  };
}

function ParentWindow_toJson(o: m.ParentWindow): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.IRegrid)) j.IRegrid = Regrid_toJson(o.IRegrid);
  if (rt.has(o.JRegrid)) j.JRegrid = Regrid_toJson(o.JRegrid);
  if (rt.has(o.KRegrid)) j.KRegrid = Regrid_toJson(o.KRegrid);
  if (rt.has(o.CellOverlapCount)) j.CellOverlapCount = o.CellOverlapCount;
  if (rt.has(o.OverlapVolumeUom)) j.OverlapVolumeUom = o.OverlapVolumeUom;
  return j;
}

function ParentWindow_fromJson(j0: unknown): m.ParentWindow {
  const j = rt.jsonObject(j0, "ParentWindow");
  return {
    $type: "ParentWindow",
    IRegrid: rt.has(j.IRegrid) ? Regrid_fromJson(j.IRegrid) : undefined,
    JRegrid: rt.has(j.JRegrid) ? Regrid_fromJson(j.JRegrid) : undefined,
    KRegrid: rt.has(j.KRegrid) ? Regrid_fromJson(j.KRegrid) : undefined,
    CellOverlapCount: rt.has(j.CellOverlapCount) ? rt.jsonInteger(j.CellOverlapCount) : undefined,
    OverlapVolumeUom: rt.has(j.OverlapVolumeUom) ? rt.jsonText(j.OverlapVolumeUom) : undefined,
  };
}

function ParentWindow_toXml(o: m.ParentWindow, el: XmlElement): void {
  if (rt.has(o.IRegrid)) { const x = o.IRegrid; Regrid_toXml(x, el.child(NAMESPACES.resqml, "IRegrid")); }
  if (rt.has(o.JRegrid)) { const x = o.JRegrid; Regrid_toXml(x, el.child(NAMESPACES.resqml, "JRegrid")); }
  if (rt.has(o.KRegrid)) { const x = o.KRegrid; Regrid_toXml(x, el.child(NAMESPACES.resqml, "KRegrid")); }
  if (rt.has(o.CellOverlapCount)) { const x = o.CellOverlapCount; el.child(NAMESPACES.resqml, "CellOverlapCount").text = rt.formatInteger(x); }
  if (rt.has(o.OverlapVolumeUom)) { const x = o.OverlapVolumeUom; el.child(NAMESPACES.resqml, "OverlapVolumeUom").text = x; }
}

function ParentWindow_fromXml(el: XmlElement): m.ParentWindow {
  let v_IRegrid: m.Regrid | undefined;
  let v_JRegrid: m.Regrid | undefined;
  let v_KRegrid: m.Regrid | undefined;
  let v_CellOverlapCount: number | undefined;
  let v_OverlapVolumeUom: string | undefined;
  for (const x of el.children) {
    if (x.name === "IRegrid") v_IRegrid = Regrid_fromXml(x);
    else if (x.name === "JRegrid") v_JRegrid = Regrid_fromXml(x);
    else if (x.name === "KRegrid") v_KRegrid = Regrid_fromXml(x);
    else if (x.name === "CellOverlapCount") v_CellOverlapCount = rt.parseInteger(x.leafText());
    else if (x.name === "OverlapVolumeUom") v_OverlapVolumeUom = x.leafText();
    else throw new CodecError(`ParentWindow: unexpected element ${x.name}`);
  }
  return {
    $type: "ParentWindow",
    IRegrid: v_IRegrid,
    JRegrid: v_JRegrid,
    KRegrid: v_KRegrid,
    CellOverlapCount: v_CellOverlapCount,
    OverlapVolumeUom: v_OverlapVolumeUom,
  };
}

function PatchBoundary_toJson(o: m.PatchBoundary): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.ReferencedPatch = rt.req(o.ReferencedPatch, "PatchBoundary.ReferencedPatch");
  if (rt.has(o.OuterRing)) j.OuterRing = DataObjectReference_toJson(o.OuterRing);
  if (o.InnerRing && o.InnerRing.length) j.InnerRing = o.InnerRing.map((x) => DataObjectReference_toJson(x));
  return j;
}

function PatchBoundary_fromJson(j0: unknown): m.PatchBoundary {
  const j = rt.jsonObject(j0, "PatchBoundary");
  return {
    $type: "PatchBoundary",
    ReferencedPatch: rt.jsonInteger(rt.get(j, "ReferencedPatch", "PatchBoundary")),
    OuterRing: rt.has(j.OuterRing) ? DataObjectReference_fromJson(j.OuterRing) : undefined,
    InnerRing: rt.has(j.InnerRing) ? rt.jsonList(j.InnerRing).map((x) => DataObjectReference_fromJson(x)) : [],
  };
}

function PatchBoundary_toXml(o: m.PatchBoundary, el: XmlElement): void {
  { const x = rt.req(o.ReferencedPatch, "PatchBoundary.ReferencedPatch"); el.child(NAMESPACES.resqml, "ReferencedPatch").text = rt.formatInteger(x); }
  if (rt.has(o.OuterRing)) { const x = o.OuterRing; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "OuterRing")); }
  for (const x of o.InnerRing ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "InnerRing"));
}

function PatchBoundary_fromXml(el: XmlElement): m.PatchBoundary {
  let v_ReferencedPatch: number | undefined;
  let v_OuterRing: m.DataObjectReference | undefined;
  const v_InnerRing: m.DataObjectReference[] = [];
  for (const x of el.children) {
    if (x.name === "ReferencedPatch") v_ReferencedPatch = rt.parseInteger(x.leafText());
    else if (x.name === "OuterRing") v_OuterRing = DataObjectReference_fromXml(x);
    else if (x.name === "InnerRing") v_InnerRing.push(DataObjectReference_fromXml(x));
    else throw new CodecError(`PatchBoundary: unexpected element ${x.name}`);
  }
  return {
    $type: "PatchBoundary",
    ReferencedPatch: rt.req(v_ReferencedPatch, "PatchBoundary.ReferencedPatch"),
    OuterRing: v_OuterRing,
    InnerRing: v_InnerRing,
  };
}

function Grid2d_toJson(o: m.Grid2d): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "Grid2d.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "Grid2d.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "Grid2d.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.SurfaceRole)) j.SurfaceRole = o.SurfaceRole;
  j.FastAxisCount = rt.req(o.FastAxisCount, "Grid2d.FastAxisCount");
  j.SlowAxisCount = rt.req(o.SlowAxisCount, "Grid2d.SlowAxisCount");
  if (o.Boundaries && o.Boundaries.length) j.Boundaries = o.Boundaries.map((x) => PatchBoundary_toJson(x));
  if (rt.has(o.WellboreAlignment)) j.WellboreAlignment = WellboreAlignment_toJson(o.WellboreAlignment);
  return j;
}

function Grid2d_fromJson(j0: unknown): m.Grid2d {
  const j = rt.jsonObject(j0, "Grid2d");
  return {
    $type: "Grid2d",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "Grid2d")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "Grid2d")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "Grid2d")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    SurfaceRole: rt.has(j.SurfaceRole) ? rt.jsonEnum(j.SurfaceRole, E_SurfaceRole, "SurfaceRole") as m.SurfaceRole : undefined,
    FastAxisCount: rt.jsonInteger(rt.get(j, "FastAxisCount", "Grid2d")),
    SlowAxisCount: rt.jsonInteger(rt.get(j, "SlowAxisCount", "Grid2d")),
    Boundaries: rt.has(j.Boundaries) ? rt.jsonList(j.Boundaries).map((x) => PatchBoundary_fromJson(x)) : [],
    WellboreAlignment: rt.has(j.WellboreAlignment) ? WellboreAlignment_fromJson(j.WellboreAlignment) : undefined,
  };
}

function Grid2d_toXml(o: m.Grid2d, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "Grid2d.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "Grid2d.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "Grid2d.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.SurfaceRole)) { const x = o.SurfaceRole; el.child(NAMESPACES.resqml, "SurfaceRole").text = x; }
  { const x = rt.req(o.FastAxisCount, "Grid2d.FastAxisCount"); el.child(NAMESPACES.resqml, "FastAxisCount").text = rt.formatInteger(x); }
  { const x = rt.req(o.SlowAxisCount, "Grid2d.SlowAxisCount"); el.child(NAMESPACES.resqml, "SlowAxisCount").text = rt.formatInteger(x); }
  for (const x of o.Boundaries ?? []) PatchBoundary_toXml(x, el.child(NAMESPACES.resqml, "Boundaries"));
  if (rt.has(o.WellboreAlignment)) { const x = o.WellboreAlignment; WellboreAlignment_toXml(x, el.child(NAMESPACES.resqml, "WellboreAlignment")); }
}

function Grid2d_fromXml(el: XmlElement): m.Grid2d {
  const v_Uuid: string = rt.req(el.get("uuid"), "Grid2d.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "Grid2d.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_SurfaceRole: m.SurfaceRole | undefined;
  let v_FastAxisCount: number | undefined;
  let v_SlowAxisCount: number | undefined;
  const v_Boundaries: m.PatchBoundary[] = [];
  let v_WellboreAlignment: m.WellboreAlignment | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "SurfaceRole") v_SurfaceRole = rt.textEnum(x.leafText(), E_SurfaceRole, "SurfaceRole") as m.SurfaceRole;
    else if (x.name === "FastAxisCount") v_FastAxisCount = rt.parseInteger(x.leafText());
    else if (x.name === "SlowAxisCount") v_SlowAxisCount = rt.parseInteger(x.leafText());
    else if (x.name === "Boundaries") v_Boundaries.push(PatchBoundary_fromXml(x));
    else if (x.name === "WellboreAlignment") v_WellboreAlignment = WellboreAlignment_fromXml(x);
    else throw new CodecError(`Grid2d: unexpected element ${x.name}`);
  }
  return {
    $type: "Grid2d",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "Grid2d.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    SurfaceRole: v_SurfaceRole,
    FastAxisCount: rt.req(v_FastAxisCount, "Grid2d.FastAxisCount"),
    SlowAxisCount: rt.req(v_SlowAxisCount, "Grid2d.SlowAxisCount"),
    Boundaries: v_Boundaries,
    WellboreAlignment: v_WellboreAlignment,
  };
}

function PointSet_toJson(o: m.PointSet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "PointSet.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "PointSet.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "PointSet.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  j.NodeCount = rt.req(o.NodeCount, "PointSet.NodeCount");
  return j;
}

function PointSet_fromJson(j0: unknown): m.PointSet {
  const j = rt.jsonObject(j0, "PointSet");
  return {
    $type: "PointSet",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "PointSet")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "PointSet")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "PointSet")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    NodeCount: rt.jsonInteger(rt.get(j, "NodeCount", "PointSet")),
  };
}

function PointSet_toXml(o: m.PointSet, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "PointSet.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "PointSet.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "PointSet.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  { const x = rt.req(o.NodeCount, "PointSet.NodeCount"); el.child(NAMESPACES.resqml, "NodeCount").text = rt.formatInteger(x); }
}

function PointSet_fromXml(el: XmlElement): m.PointSet {
  const v_Uuid: string = rt.req(el.get("uuid"), "PointSet.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "PointSet.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_NodeCount: number | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "NodeCount") v_NodeCount = rt.parseInteger(x.leafText());
    else throw new CodecError(`PointSet: unexpected element ${x.name}`);
  }
  return {
    $type: "PointSet",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "PointSet.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    NodeCount: rt.req(v_NodeCount, "PointSet.NodeCount"),
  };
}

function PolylineSet_toJson(o: m.PolylineSet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "PolylineSet.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "PolylineSet.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "PolylineSet.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  j.PatchCount = rt.req(o.PatchCount, "PolylineSet.PatchCount");
  if (rt.has(o.ClosedPolylines)) j.ClosedPolylines = o.ClosedPolylines;
  if (rt.has(o.LineRole)) j.LineRole = o.LineRole;
  if (rt.has(o.LineCount)) j.LineCount = o.LineCount;
  if (rt.has(o.StreamlineFlux)) j.StreamlineFlux = o.StreamlineFlux;
  if (rt.has(o.StreamlineTimeStep)) j.StreamlineTimeStep = TimeIndex_toJson(o.StreamlineTimeStep);
  if (o.StreamlineWellbore && o.StreamlineWellbore.length) j.StreamlineWellbore = o.StreamlineWellbore.map((x) => DataObjectReference_toJson(x));
  if (o.Grid && o.Grid.length) j.Grid = o.Grid.map((x) => DataObjectReference_toJson(x));
  return j;
}

function PolylineSet_fromJson(j0: unknown): m.PolylineSet {
  const j = rt.jsonObject(j0, "PolylineSet");
  return {
    $type: "PolylineSet",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "PolylineSet")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "PolylineSet")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "PolylineSet")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    PatchCount: rt.jsonInteger(rt.get(j, "PatchCount", "PolylineSet")),
    ClosedPolylines: rt.has(j.ClosedPolylines) ? rt.jsonBoolean(j.ClosedPolylines) : undefined,
    LineRole: rt.has(j.LineRole) ? rt.jsonEnum(j.LineRole, E_LineRole, "LineRole") as m.LineRole : undefined,
    LineCount: rt.has(j.LineCount) ? rt.jsonInteger(j.LineCount) : undefined,
    StreamlineFlux: rt.has(j.StreamlineFlux) ? rt.jsonEnum(j.StreamlineFlux, E_StreamlineFlux, "StreamlineFlux") as m.StreamlineFlux : undefined,
    StreamlineTimeStep: rt.has(j.StreamlineTimeStep) ? TimeIndex_fromJson(j.StreamlineTimeStep) : undefined,
    StreamlineWellbore: rt.has(j.StreamlineWellbore) ? rt.jsonList(j.StreamlineWellbore).map((x) => DataObjectReference_fromJson(x)) : [],
    Grid: rt.has(j.Grid) ? rt.jsonList(j.Grid).map((x) => DataObjectReference_fromJson(x)) : [],
  };
}

function PolylineSet_toXml(o: m.PolylineSet, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "PolylineSet.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "PolylineSet.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "PolylineSet.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  { const x = rt.req(o.PatchCount, "PolylineSet.PatchCount"); el.child(NAMESPACES.resqml, "PatchCount").text = rt.formatInteger(x); }
  if (rt.has(o.ClosedPolylines)) { const x = o.ClosedPolylines; el.child(NAMESPACES.resqml, "ClosedPolylines").text = rt.formatBoolean(x); }
  if (rt.has(o.LineRole)) { const x = o.LineRole; el.child(NAMESPACES.resqml, "LineRole").text = x; }
  if (rt.has(o.LineCount)) { const x = o.LineCount; el.child(NAMESPACES.resqml, "LineCount").text = rt.formatInteger(x); }
  if (rt.has(o.StreamlineFlux)) { const x = o.StreamlineFlux; el.child(NAMESPACES.resqml, "StreamlineFlux").text = x; }
  if (rt.has(o.StreamlineTimeStep)) { const x = o.StreamlineTimeStep; TimeIndex_toXml(x, el.child(NAMESPACES.resqml, "StreamlineTimeStep")); }
  for (const x of o.StreamlineWellbore ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "StreamlineWellbore"));
  for (const x of o.Grid ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Grid"));
}

function PolylineSet_fromXml(el: XmlElement): m.PolylineSet {
  const v_Uuid: string = rt.req(el.get("uuid"), "PolylineSet.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "PolylineSet.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_PatchCount: number | undefined;
  let v_ClosedPolylines: boolean | undefined;
  let v_LineRole: m.LineRole | undefined;
  let v_LineCount: number | undefined;
  let v_StreamlineFlux: m.StreamlineFlux | undefined;
  let v_StreamlineTimeStep: m.TimeIndex | undefined;
  const v_StreamlineWellbore: m.DataObjectReference[] = [];
  const v_Grid: m.DataObjectReference[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "PatchCount") v_PatchCount = rt.parseInteger(x.leafText());
    else if (x.name === "ClosedPolylines") v_ClosedPolylines = rt.parseBoolean(x.leafText());
    else if (x.name === "LineRole") v_LineRole = rt.textEnum(x.leafText(), E_LineRole, "LineRole") as m.LineRole;
    else if (x.name === "LineCount") v_LineCount = rt.parseInteger(x.leafText());
    else if (x.name === "StreamlineFlux") v_StreamlineFlux = rt.textEnum(x.leafText(), E_StreamlineFlux, "StreamlineFlux") as m.StreamlineFlux;
    else if (x.name === "StreamlineTimeStep") v_StreamlineTimeStep = TimeIndex_fromXml(x);
    else if (x.name === "StreamlineWellbore") v_StreamlineWellbore.push(DataObjectReference_fromXml(x));
    else if (x.name === "Grid") v_Grid.push(DataObjectReference_fromXml(x));
    else throw new CodecError(`PolylineSet: unexpected element ${x.name}`);
  }
  return {
    $type: "PolylineSet",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "PolylineSet.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    PatchCount: rt.req(v_PatchCount, "PolylineSet.PatchCount"),
    ClosedPolylines: v_ClosedPolylines,
    LineRole: v_LineRole,
    LineCount: v_LineCount,
    StreamlineFlux: v_StreamlineFlux,
    StreamlineTimeStep: v_StreamlineTimeStep,
    StreamlineWellbore: v_StreamlineWellbore,
    Grid: v_Grid,
  };
}

function SubRepresentation_toJson(o: m.SubRepresentation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "SubRepresentation.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "SubRepresentation.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "SubRepresentation.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  j.ElementCount = rt.req(o.ElementCount, "SubRepresentation.ElementCount");
  j.SupportingRepresentation = DataObjectReference_toJson(rt.req(o.SupportingRepresentation, "SubRepresentation.SupportingRepresentation"));
  if (rt.has(o.IndexableElement)) j.IndexableElement = o.IndexableElement;
  return j;
}

function SubRepresentation_fromJson(j0: unknown): m.SubRepresentation {
  const j = rt.jsonObject(j0, "SubRepresentation");
  return {
    $type: "SubRepresentation",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "SubRepresentation")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "SubRepresentation")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "SubRepresentation")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    ElementCount: rt.jsonInteger(rt.get(j, "ElementCount", "SubRepresentation")),
    SupportingRepresentation: DataObjectReference_fromJson(rt.get(j, "SupportingRepresentation", "SubRepresentation")),
    IndexableElement: rt.has(j.IndexableElement) ? rt.jsonEnum(j.IndexableElement, E_IndexableElement, "IndexableElement") as m.IndexableElement : undefined,
  };
}

function SubRepresentation_toXml(o: m.SubRepresentation, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "SubRepresentation.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "SubRepresentation.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "SubRepresentation.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  { const x = rt.req(o.ElementCount, "SubRepresentation.ElementCount"); el.child(NAMESPACES.resqml, "ElementCount").text = rt.formatInteger(x); }
  { const x = rt.req(o.SupportingRepresentation, "SubRepresentation.SupportingRepresentation"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentation")); }
  if (rt.has(o.IndexableElement)) { const x = o.IndexableElement; el.child(NAMESPACES.resqml, "IndexableElement").text = x; }
}

function SubRepresentation_fromXml(el: XmlElement): m.SubRepresentation {
  const v_Uuid: string = rt.req(el.get("uuid"), "SubRepresentation.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "SubRepresentation.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_ElementCount: number | undefined;
  let v_SupportingRepresentation: m.DataObjectReference | undefined;
  let v_IndexableElement: m.IndexableElement | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "ElementCount") v_ElementCount = rt.parseInteger(x.leafText());
    else if (x.name === "SupportingRepresentation") v_SupportingRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IndexableElement") v_IndexableElement = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else throw new CodecError(`SubRepresentation: unexpected element ${x.name}`);
  }
  return {
    $type: "SubRepresentation",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "SubRepresentation.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    ElementCount: rt.req(v_ElementCount, "SubRepresentation.ElementCount"),
    SupportingRepresentation: rt.req(v_SupportingRepresentation, "SubRepresentation.SupportingRepresentation"),
    IndexableElement: v_IndexableElement,
  };
}

function GridConnectionSet_toJson(o: m.GridConnectionSet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "GridConnectionSet.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "GridConnectionSet.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "GridConnectionSet.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  j.ConnectionCount = rt.req(o.ConnectionCount, "GridConnectionSet.ConnectionCount");
  if (o.Grid && o.Grid.length) j.Grid = o.Grid.map((x) => DataObjectReference_toJson(x));
  if (o.ConnectionFeature && o.ConnectionFeature.length) j.ConnectionFeature = o.ConnectionFeature.map((x) => DataObjectReference_toJson(x));
  return j;
}

function GridConnectionSet_fromJson(j0: unknown): m.GridConnectionSet {
  const j = rt.jsonObject(j0, "GridConnectionSet");
  return {
    $type: "GridConnectionSet",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "GridConnectionSet")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "GridConnectionSet")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "GridConnectionSet")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    ConnectionCount: rt.jsonInteger(rt.get(j, "ConnectionCount", "GridConnectionSet")),
    Grid: rt.has(j.Grid) ? rt.jsonList(j.Grid).map((x) => DataObjectReference_fromJson(x)) : [],
    ConnectionFeature: rt.has(j.ConnectionFeature) ? rt.jsonList(j.ConnectionFeature).map((x) => DataObjectReference_fromJson(x)) : [],
  };
}

function GridConnectionSet_toXml(o: m.GridConnectionSet, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "GridConnectionSet.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "GridConnectionSet.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "GridConnectionSet.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  { const x = rt.req(o.ConnectionCount, "GridConnectionSet.ConnectionCount"); el.child(NAMESPACES.resqml, "ConnectionCount").text = rt.formatInteger(x); }
  for (const x of o.Grid ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Grid"));
  for (const x of o.ConnectionFeature ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ConnectionFeature"));
}

function GridConnectionSet_fromXml(el: XmlElement): m.GridConnectionSet {
  const v_Uuid: string = rt.req(el.get("uuid"), "GridConnectionSet.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "GridConnectionSet.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_ConnectionCount: number | undefined;
  const v_Grid: m.DataObjectReference[] = [];
  const v_ConnectionFeature: m.DataObjectReference[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "ConnectionCount") v_ConnectionCount = rt.parseInteger(x.leafText());
    else if (x.name === "Grid") v_Grid.push(DataObjectReference_fromXml(x));
    else if (x.name === "ConnectionFeature") v_ConnectionFeature.push(DataObjectReference_fromXml(x));
    else throw new CodecError(`GridConnectionSet: unexpected element ${x.name}`);
  }
  return {
    $type: "GridConnectionSet",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "GridConnectionSet.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    ConnectionCount: rt.req(v_ConnectionCount, "GridConnectionSet.ConnectionCount"),
    Grid: v_Grid,
    ConnectionFeature: v_ConnectionFeature,
  };
}

function WellboreMarkerFrame_toJson(o: m.WellboreMarkerFrame): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "WellboreMarkerFrame.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "WellboreMarkerFrame.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "WellboreMarkerFrame.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.VerticalReference)) j.VerticalReference = VerticalMeasurement_toJson(o.VerticalReference);
  if (rt.has(o.Trajectory)) j.Trajectory = DataObjectReference_toJson(o.Trajectory);
  if (rt.has(o.StratigraphicInterpretation)) j.StratigraphicInterpretation = DataObjectReference_toJson(o.StratigraphicInterpretation);
  if (rt.has(o.RockFluidInterpretation)) j.RockFluidInterpretation = DataObjectReference_toJson(o.RockFluidInterpretation);
  if (rt.has(o.WitsmlLog)) j.WitsmlLog = DataObjectReference_toJson(o.WitsmlLog);
  if (rt.has(o.TvdDatum)) j.TvdDatum = o.TvdDatum;
  if (rt.has(o.TvdReference)) j.TvdReference = DataObjectReference_toJson(o.TvdReference);
  if (rt.has(o.TvdCrs)) j.TvdCrs = DataObjectReference_toJson(o.TvdCrs);
  j.NodeCount = rt.req(o.NodeCount, "WellboreMarkerFrame.NodeCount");
  if (o.Marker && o.Marker.length) j.Marker = o.Marker.map((x) => DataObjectReference_toJson(x));
  if (o.MarkerEntry && o.MarkerEntry.length) j.MarkerEntry = o.MarkerEntry.map((x) => WellboreMarker_toJson(x));
  if (rt.has(o.TimeSeries)) j.TimeSeries = DataObjectReference_toJson(o.TimeSeries);
  return j;
}

function WellboreMarkerFrame_fromJson(j0: unknown): m.WellboreMarkerFrame {
  const j = rt.jsonObject(j0, "WellboreMarkerFrame");
  return {
    $type: "WellboreMarkerFrame",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "WellboreMarkerFrame")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "WellboreMarkerFrame")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "WellboreMarkerFrame")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    VerticalReference: rt.has(j.VerticalReference) ? VerticalMeasurement_fromJson(j.VerticalReference) : undefined,
    Trajectory: rt.has(j.Trajectory) ? DataObjectReference_fromJson(j.Trajectory) : undefined,
    StratigraphicInterpretation: rt.has(j.StratigraphicInterpretation) ? DataObjectReference_fromJson(j.StratigraphicInterpretation) : undefined,
    RockFluidInterpretation: rt.has(j.RockFluidInterpretation) ? DataObjectReference_fromJson(j.RockFluidInterpretation) : undefined,
    WitsmlLog: rt.has(j.WitsmlLog) ? DataObjectReference_fromJson(j.WitsmlLog) : undefined,
    TvdDatum: rt.has(j.TvdDatum) ? rt.jsonDouble(j.TvdDatum) : undefined,
    TvdReference: rt.has(j.TvdReference) ? DataObjectReference_fromJson(j.TvdReference) : undefined,
    TvdCrs: rt.has(j.TvdCrs) ? DataObjectReference_fromJson(j.TvdCrs) : undefined,
    NodeCount: rt.jsonInteger(rt.get(j, "NodeCount", "WellboreMarkerFrame")),
    Marker: rt.has(j.Marker) ? rt.jsonList(j.Marker).map((x) => DataObjectReference_fromJson(x)) : [],
    MarkerEntry: rt.has(j.MarkerEntry) ? rt.jsonList(j.MarkerEntry).map((x) => WellboreMarker_fromJson(x)) : [],
    TimeSeries: rt.has(j.TimeSeries) ? DataObjectReference_fromJson(j.TimeSeries) : undefined,
  };
}

function WellboreMarkerFrame_toXml(o: m.WellboreMarkerFrame, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "WellboreMarkerFrame.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "WellboreMarkerFrame.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "WellboreMarkerFrame.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.VerticalReference)) { const x = o.VerticalReference; VerticalMeasurement_toXml(x, el.child(NAMESPACES.resqml, "VerticalReference")); }
  if (rt.has(o.Trajectory)) { const x = o.Trajectory; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Trajectory")); }
  if (rt.has(o.StratigraphicInterpretation)) { const x = o.StratigraphicInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "StratigraphicInterpretation")); }
  if (rt.has(o.RockFluidInterpretation)) { const x = o.RockFluidInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "RockFluidInterpretation")); }
  if (rt.has(o.WitsmlLog)) { const x = o.WitsmlLog; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlLog")); }
  if (rt.has(o.TvdDatum)) { const x = o.TvdDatum; el.child(NAMESPACES.resqml, "TvdDatum").text = rt.formatDouble(x); }
  if (rt.has(o.TvdReference)) { const x = o.TvdReference; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TvdReference")); }
  if (rt.has(o.TvdCrs)) { const x = o.TvdCrs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TvdCrs")); }
  { const x = rt.req(o.NodeCount, "WellboreMarkerFrame.NodeCount"); el.child(NAMESPACES.resqml, "NodeCount").text = rt.formatInteger(x); }
  for (const x of o.Marker ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Marker"));
  for (const x of o.MarkerEntry ?? []) WellboreMarker_toXml(x, el.child(NAMESPACES.resqml, "MarkerEntry"));
  if (rt.has(o.TimeSeries)) { const x = o.TimeSeries; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TimeSeries")); }
}

function WellboreMarkerFrame_fromXml(el: XmlElement): m.WellboreMarkerFrame {
  const v_Uuid: string = rt.req(el.get("uuid"), "WellboreMarkerFrame.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "WellboreMarkerFrame.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_VerticalReference: m.VerticalMeasurement | undefined;
  let v_Trajectory: m.DataObjectReference | undefined;
  let v_StratigraphicInterpretation: m.DataObjectReference | undefined;
  let v_RockFluidInterpretation: m.DataObjectReference | undefined;
  let v_WitsmlLog: m.DataObjectReference | undefined;
  let v_TvdDatum: number | undefined;
  let v_TvdReference: m.DataObjectReference | undefined;
  let v_TvdCrs: m.DataObjectReference | undefined;
  let v_NodeCount: number | undefined;
  const v_Marker: m.DataObjectReference[] = [];
  const v_MarkerEntry: m.WellboreMarker[] = [];
  let v_TimeSeries: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "VerticalReference") v_VerticalReference = VerticalMeasurement_fromXml(x);
    else if (x.name === "Trajectory") v_Trajectory = DataObjectReference_fromXml(x);
    else if (x.name === "StratigraphicInterpretation") v_StratigraphicInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "RockFluidInterpretation") v_RockFluidInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "WitsmlLog") v_WitsmlLog = DataObjectReference_fromXml(x);
    else if (x.name === "TvdDatum") v_TvdDatum = rt.parseDouble(x.leafText());
    else if (x.name === "TvdReference") v_TvdReference = DataObjectReference_fromXml(x);
    else if (x.name === "TvdCrs") v_TvdCrs = DataObjectReference_fromXml(x);
    else if (x.name === "NodeCount") v_NodeCount = rt.parseInteger(x.leafText());
    else if (x.name === "Marker") v_Marker.push(DataObjectReference_fromXml(x));
    else if (x.name === "MarkerEntry") v_MarkerEntry.push(WellboreMarker_fromXml(x));
    else if (x.name === "TimeSeries") v_TimeSeries = DataObjectReference_fromXml(x);
    else throw new CodecError(`WellboreMarkerFrame: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreMarkerFrame",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "WellboreMarkerFrame.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    VerticalReference: v_VerticalReference,
    Trajectory: v_Trajectory,
    StratigraphicInterpretation: v_StratigraphicInterpretation,
    RockFluidInterpretation: v_RockFluidInterpretation,
    WitsmlLog: v_WitsmlLog,
    TvdDatum: v_TvdDatum,
    TvdReference: v_TvdReference,
    TvdCrs: v_TvdCrs,
    NodeCount: rt.req(v_NodeCount, "WellboreMarkerFrame.NodeCount"),
    Marker: v_Marker,
    MarkerEntry: v_MarkerEntry,
    TimeSeries: v_TimeSeries,
  };
}

function WellboreMarker_toJson(o: m.WellboreMarker): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "WellboreMarker.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.Citation)) j.Citation = Citation_toJson(o.Citation);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  j.Name = rt.req(o.Name, "WellboreMarker.Name");
  if (rt.has(o.MeasuredDepth)) j.MeasuredDepth = measureToJson(o.MeasuredDepth);
  if (rt.has(o.SubSeaVerticalDepth)) j.SubSeaVerticalDepth = measureToJson(o.SubSeaVerticalDepth);
  if (rt.has(o.Date)) j.Date = o.Date;
  if (rt.has(o.Interpreter)) j.Interpreter = o.Interpreter;
  if (rt.has(o.ObservationNumber)) j.ObservationNumber = o.ObservationNumber;
  if (rt.has(o.Missing)) j.Missing = o.Missing;
  if (rt.has(o.SurfaceDipAngle)) j.SurfaceDipAngle = measureToJson(o.SurfaceDipAngle);
  if (rt.has(o.SurfaceDipAzimuth)) j.SurfaceDipAzimuth = measureToJson(o.SurfaceDipAzimuth);
  if (rt.has(o.AzimuthReference)) j.AzimuthReference = o.AzimuthReference;
  if (rt.has(o.BoundaryFeature)) j.BoundaryFeature = DataObjectReference_toJson(o.BoundaryFeature);
  if (rt.has(o.GeologicUnit)) j.GeologicUnit = DataObjectReference_toJson(o.GeologicUnit);
  if (rt.has(o.WitsmlMarker)) j.WitsmlMarker = DataObjectReference_toJson(o.WitsmlMarker);
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  if (rt.has(o.FluidMarker)) j.FluidMarker = o.FluidMarker;
  if (rt.has(o.BiostratigraphicEvent)) j.BiostratigraphicEvent = o.BiostratigraphicEvent;
  if (rt.has(o.BiostratigraphicDiscipline)) j.BiostratigraphicDiscipline = o.BiostratigraphicDiscipline;
  if (rt.has(o.BoundaryKind)) j.BoundaryKind = o.BoundaryKind;
  if (rt.has(o.FluidContact)) j.FluidContact = o.FluidContact;
  if (rt.has(o.Qualifier)) j.Qualifier = o.Qualifier;
  if (o.PositionUncertainty && o.PositionUncertainty.length) j.PositionUncertainty = o.PositionUncertainty.map((x) => UncertaintyComponent_toJson(x));
  return j;
}

function WellboreMarker_fromJson(j0: unknown): m.WellboreMarker {
  const j = rt.jsonObject(j0, "WellboreMarker");
  return {
    $type: "WellboreMarker",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "WellboreMarker")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: rt.has(j.Citation) ? Citation_fromJson(j.Citation) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    Name: rt.jsonText(rt.get(j, "Name", "WellboreMarker")),
    MeasuredDepth: rt.has(j.MeasuredDepth) ? measureFromJson(j.MeasuredDepth) : undefined,
    SubSeaVerticalDepth: rt.has(j.SubSeaVerticalDepth) ? measureFromJson(j.SubSeaVerticalDepth) : undefined,
    Date: rt.has(j.Date) ? rt.jsonText(j.Date) : undefined,
    Interpreter: rt.has(j.Interpreter) ? rt.jsonText(j.Interpreter) : undefined,
    ObservationNumber: rt.has(j.ObservationNumber) ? rt.jsonInteger(j.ObservationNumber) : undefined,
    Missing: rt.has(j.Missing) ? rt.jsonText(j.Missing) : undefined,
    SurfaceDipAngle: rt.has(j.SurfaceDipAngle) ? measureFromJson(j.SurfaceDipAngle) : undefined,
    SurfaceDipAzimuth: rt.has(j.SurfaceDipAzimuth) ? measureFromJson(j.SurfaceDipAzimuth) : undefined,
    AzimuthReference: rt.has(j.AzimuthReference) ? rt.jsonEnum(j.AzimuthReference, E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind : undefined,
    BoundaryFeature: rt.has(j.BoundaryFeature) ? DataObjectReference_fromJson(j.BoundaryFeature) : undefined,
    GeologicUnit: rt.has(j.GeologicUnit) ? DataObjectReference_fromJson(j.GeologicUnit) : undefined,
    WitsmlMarker: rt.has(j.WitsmlMarker) ? DataObjectReference_fromJson(j.WitsmlMarker) : undefined,
    Kind: rt.has(j.Kind) ? rt.jsonEnum(j.Kind, E_MarkerKind, "MarkerKind") as m.MarkerKind : undefined,
    FluidMarker: rt.has(j.FluidMarker) ? rt.jsonEnum(j.FluidMarker, E_FluidMarker, "FluidMarker") as m.FluidMarker : undefined,
    BiostratigraphicEvent: rt.has(j.BiostratigraphicEvent) ? rt.jsonEnum(j.BiostratigraphicEvent, E_BiostratigraphicEvent, "BiostratigraphicEvent") as m.BiostratigraphicEvent : undefined,
    BiostratigraphicDiscipline: rt.has(j.BiostratigraphicDiscipline) ? rt.jsonText(j.BiostratigraphicDiscipline) : undefined,
    BoundaryKind: rt.has(j.BoundaryKind) ? rt.jsonEnum(j.BoundaryKind, E_BoundaryKind, "BoundaryKind") as m.BoundaryKind : undefined,
    FluidContact: rt.has(j.FluidContact) ? rt.jsonEnum(j.FluidContact, E_FluidContact, "FluidContact") as m.FluidContact : undefined,
    Qualifier: rt.has(j.Qualifier) ? rt.jsonEnum(j.Qualifier, E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation : undefined,
    PositionUncertainty: rt.has(j.PositionUncertainty) ? rt.jsonList(j.PositionUncertainty).map((x) => UncertaintyComponent_fromJson(x)) : [],
  };
}

function WellboreMarker_toXml(o: m.WellboreMarker, el: XmlElement): void {
  { const x = rt.req(o.Uuid, "WellboreMarker.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.Citation)) { const x = o.Citation; Citation_toXml(x, el.child(NAMESPACES.resqml, "Citation")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.resqml, "ExtensionNameValue"));
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.resqml, "CustomData")); }
  { const x = rt.req(o.Name, "WellboreMarker.Name"); el.child(NAMESPACES.resqml, "Name").text = x; }
  if (rt.has(o.MeasuredDepth)) { const x = o.MeasuredDepth; measureToXml(x, el.child(NAMESPACES.resqml, "MeasuredDepth")); }
  if (rt.has(o.SubSeaVerticalDepth)) { const x = o.SubSeaVerticalDepth; measureToXml(x, el.child(NAMESPACES.resqml, "SubSeaVerticalDepth")); }
  if (rt.has(o.Date)) { const x = o.Date; el.child(NAMESPACES.resqml, "Date").text = x; }
  if (rt.has(o.Interpreter)) { const x = o.Interpreter; el.child(NAMESPACES.resqml, "Interpreter").text = x; }
  if (rt.has(o.ObservationNumber)) { const x = o.ObservationNumber; el.child(NAMESPACES.resqml, "ObservationNumber").text = rt.formatInteger(x); }
  if (rt.has(o.Missing)) { const x = o.Missing; el.child(NAMESPACES.resqml, "Missing").text = x; }
  if (rt.has(o.SurfaceDipAngle)) { const x = o.SurfaceDipAngle; measureToXml(x, el.child(NAMESPACES.resqml, "SurfaceDipAngle")); }
  if (rt.has(o.SurfaceDipAzimuth)) { const x = o.SurfaceDipAzimuth; measureToXml(x, el.child(NAMESPACES.resqml, "SurfaceDipAzimuth")); }
  if (rt.has(o.AzimuthReference)) { const x = o.AzimuthReference; el.child(NAMESPACES.resqml, "AzimuthReference").text = x; }
  if (rt.has(o.BoundaryFeature)) { const x = o.BoundaryFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "BoundaryFeature")); }
  if (rt.has(o.GeologicUnit)) { const x = o.GeologicUnit; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "GeologicUnit")); }
  if (rt.has(o.WitsmlMarker)) { const x = o.WitsmlMarker; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlMarker")); }
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.resqml, "Kind").text = x; }
  if (rt.has(o.FluidMarker)) { const x = o.FluidMarker; el.child(NAMESPACES.resqml, "FluidMarker").text = x; }
  if (rt.has(o.BiostratigraphicEvent)) { const x = o.BiostratigraphicEvent; el.child(NAMESPACES.resqml, "BiostratigraphicEvent").text = x; }
  if (rt.has(o.BiostratigraphicDiscipline)) { const x = o.BiostratigraphicDiscipline; el.child(NAMESPACES.resqml, "BiostratigraphicDiscipline").text = x; }
  if (rt.has(o.BoundaryKind)) { const x = o.BoundaryKind; el.child(NAMESPACES.resqml, "BoundaryKind").text = x; }
  if (rt.has(o.FluidContact)) { const x = o.FluidContact; el.child(NAMESPACES.resqml, "FluidContact").text = x; }
  if (rt.has(o.Qualifier)) { const x = o.Qualifier; el.child(NAMESPACES.resqml, "Qualifier").text = x; }
  for (const x of o.PositionUncertainty ?? []) UncertaintyComponent_toXml(x, el.child(NAMESPACES.resqml, "PositionUncertainty"));
}

function WellboreMarker_fromXml(el: XmlElement): m.WellboreMarker {
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_CustomData: m.CustomData | undefined;
  let v_Name: string | undefined;
  let v_MeasuredDepth: m.Measure | undefined;
  let v_SubSeaVerticalDepth: m.Measure | undefined;
  let v_Date: string | undefined;
  let v_Interpreter: string | undefined;
  let v_ObservationNumber: number | undefined;
  let v_Missing: string | undefined;
  let v_SurfaceDipAngle: m.Measure | undefined;
  let v_SurfaceDipAzimuth: m.Measure | undefined;
  let v_AzimuthReference: m.NorthReferenceKind | undefined;
  let v_BoundaryFeature: m.DataObjectReference | undefined;
  let v_GeologicUnit: m.DataObjectReference | undefined;
  let v_WitsmlMarker: m.DataObjectReference | undefined;
  let v_Kind: m.MarkerKind | undefined;
  let v_FluidMarker: m.FluidMarker | undefined;
  let v_BiostratigraphicEvent: m.BiostratigraphicEvent | undefined;
  let v_BiostratigraphicDiscipline: string | undefined;
  let v_BoundaryKind: m.BoundaryKind | undefined;
  let v_FluidContact: m.FluidContact | undefined;
  let v_Qualifier: m.BoundaryRelation | undefined;
  const v_PositionUncertainty: m.UncertaintyComponent[] = [];
  for (const x of el.children) {
    if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "Name") v_Name = x.leafText();
    else if (x.name === "MeasuredDepth") v_MeasuredDepth = measureFromXml(x);
    else if (x.name === "SubSeaVerticalDepth") v_SubSeaVerticalDepth = measureFromXml(x);
    else if (x.name === "Date") v_Date = x.leafText();
    else if (x.name === "Interpreter") v_Interpreter = x.leafText();
    else if (x.name === "ObservationNumber") v_ObservationNumber = rt.parseInteger(x.leafText());
    else if (x.name === "Missing") v_Missing = x.leafText();
    else if (x.name === "SurfaceDipAngle") v_SurfaceDipAngle = measureFromXml(x);
    else if (x.name === "SurfaceDipAzimuth") v_SurfaceDipAzimuth = measureFromXml(x);
    else if (x.name === "AzimuthReference") v_AzimuthReference = rt.textEnum(x.leafText(), E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind;
    else if (x.name === "BoundaryFeature") v_BoundaryFeature = DataObjectReference_fromXml(x);
    else if (x.name === "GeologicUnit") v_GeologicUnit = DataObjectReference_fromXml(x);
    else if (x.name === "WitsmlMarker") v_WitsmlMarker = DataObjectReference_fromXml(x);
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_MarkerKind, "MarkerKind") as m.MarkerKind;
    else if (x.name === "FluidMarker") v_FluidMarker = rt.textEnum(x.leafText(), E_FluidMarker, "FluidMarker") as m.FluidMarker;
    else if (x.name === "BiostratigraphicEvent") v_BiostratigraphicEvent = rt.textEnum(x.leafText(), E_BiostratigraphicEvent, "BiostratigraphicEvent") as m.BiostratigraphicEvent;
    else if (x.name === "BiostratigraphicDiscipline") v_BiostratigraphicDiscipline = x.leafText();
    else if (x.name === "BoundaryKind") v_BoundaryKind = rt.textEnum(x.leafText(), E_BoundaryKind, "BoundaryKind") as m.BoundaryKind;
    else if (x.name === "FluidContact") v_FluidContact = rt.textEnum(x.leafText(), E_FluidContact, "FluidContact") as m.FluidContact;
    else if (x.name === "Qualifier") v_Qualifier = rt.textEnum(x.leafText(), E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation;
    else if (x.name === "PositionUncertainty") v_PositionUncertainty.push(UncertaintyComponent_fromXml(x));
    else throw new CodecError(`WellboreMarker: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreMarker",
    Uuid: rt.req(v_Uuid, "WellboreMarker.Uuid"),
    Aliases: v_Aliases,
    Citation: v_Citation,
    ExtensionNameValue: v_ExtensionNameValue,
    CustomData: v_CustomData,
    Name: rt.req(v_Name, "WellboreMarker.Name"),
    MeasuredDepth: v_MeasuredDepth,
    SubSeaVerticalDepth: v_SubSeaVerticalDepth,
    Date: v_Date,
    Interpreter: v_Interpreter,
    ObservationNumber: v_ObservationNumber,
    Missing: v_Missing,
    SurfaceDipAngle: v_SurfaceDipAngle,
    SurfaceDipAzimuth: v_SurfaceDipAzimuth,
    AzimuthReference: v_AzimuthReference,
    BoundaryFeature: v_BoundaryFeature,
    GeologicUnit: v_GeologicUnit,
    WitsmlMarker: v_WitsmlMarker,
    Kind: v_Kind,
    FluidMarker: v_FluidMarker,
    BiostratigraphicEvent: v_BiostratigraphicEvent,
    BiostratigraphicDiscipline: v_BiostratigraphicDiscipline,
    BoundaryKind: v_BoundaryKind,
    FluidContact: v_FluidContact,
    Qualifier: v_Qualifier,
    PositionUncertainty: v_PositionUncertainty,
  };
}

function MarkerBoundary_toJson(o: m.MarkerBoundary): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.MarkerSet)) j.MarkerSet = DataObjectReference_toJson(o.MarkerSet);
  if (rt.has(o.BoundaryKind)) j.BoundaryKind = o.BoundaryKind;
  if (rt.has(o.FluidContact)) j.FluidContact = o.FluidContact;
  if (rt.has(o.FluidMarker)) j.FluidMarker = o.FluidMarker;
  if (rt.has(o.Qualifier)) j.Qualifier = o.Qualifier;
  if (rt.has(o.Marker)) j.Marker = ElementReference_toJson(o.Marker);
  if (rt.has(o.WitsmlMarker)) j.WitsmlMarker = DataObjectReference_toJson(o.WitsmlMarker);
  if (rt.has(o.WitsmlMarkerSet)) j.WitsmlMarkerSet = DataObjectReference_toJson(o.WitsmlMarkerSet);
  if (rt.has(o.BoundaryFeature)) j.BoundaryFeature = DataObjectReference_toJson(o.BoundaryFeature);
  return j;
}

function MarkerBoundary_fromJson(j0: unknown): m.MarkerBoundary {
  const j = rt.jsonObject(j0, "MarkerBoundary");
  return {
    $type: "MarkerBoundary",
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    MarkerSet: rt.has(j.MarkerSet) ? DataObjectReference_fromJson(j.MarkerSet) : undefined,
    BoundaryKind: rt.has(j.BoundaryKind) ? rt.jsonEnum(j.BoundaryKind, E_BoundaryKind, "BoundaryKind") as m.BoundaryKind : undefined,
    FluidContact: rt.has(j.FluidContact) ? rt.jsonEnum(j.FluidContact, E_FluidContact, "FluidContact") as m.FluidContact : undefined,
    FluidMarker: rt.has(j.FluidMarker) ? rt.jsonEnum(j.FluidMarker, E_FluidMarker, "FluidMarker") as m.FluidMarker : undefined,
    Qualifier: rt.has(j.Qualifier) ? rt.jsonEnum(j.Qualifier, E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation : undefined,
    Marker: rt.has(j.Marker) ? ElementReference_fromJson(j.Marker) : undefined,
    WitsmlMarker: rt.has(j.WitsmlMarker) ? DataObjectReference_fromJson(j.WitsmlMarker) : undefined,
    WitsmlMarkerSet: rt.has(j.WitsmlMarkerSet) ? DataObjectReference_fromJson(j.WitsmlMarkerSet) : undefined,
    BoundaryFeature: rt.has(j.BoundaryFeature) ? DataObjectReference_fromJson(j.BoundaryFeature) : undefined,
  };
}

function MarkerBoundary_toXml(o: m.MarkerBoundary, el: XmlElement): void {
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.resqml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.MarkerSet)) { const x = o.MarkerSet; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MarkerSet")); }
  if (rt.has(o.BoundaryKind)) { const x = o.BoundaryKind; el.child(NAMESPACES.resqml, "BoundaryKind").text = x; }
  if (rt.has(o.FluidContact)) { const x = o.FluidContact; el.child(NAMESPACES.resqml, "FluidContact").text = x; }
  if (rt.has(o.FluidMarker)) { const x = o.FluidMarker; el.child(NAMESPACES.resqml, "FluidMarker").text = x; }
  if (rt.has(o.Qualifier)) { const x = o.Qualifier; el.child(NAMESPACES.resqml, "Qualifier").text = x; }
  if (rt.has(o.Marker)) { const x = o.Marker; ElementReference_toXml(x, el.child(NAMESPACES.resqml, "Marker")); }
  if (rt.has(o.WitsmlMarker)) { const x = o.WitsmlMarker; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlMarker")); }
  if (rt.has(o.WitsmlMarkerSet)) { const x = o.WitsmlMarkerSet; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlMarkerSet")); }
  if (rt.has(o.BoundaryFeature)) { const x = o.BoundaryFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "BoundaryFeature")); }
}

function MarkerBoundary_fromXml(el: XmlElement): m.MarkerBoundary {
  let v_Index: number | undefined;
  let v_MarkerSet: m.DataObjectReference | undefined;
  let v_BoundaryKind: m.BoundaryKind | undefined;
  let v_FluidContact: m.FluidContact | undefined;
  let v_FluidMarker: m.FluidMarker | undefined;
  let v_Qualifier: m.BoundaryRelation | undefined;
  let v_Marker: m.ElementReference | undefined;
  let v_WitsmlMarker: m.DataObjectReference | undefined;
  let v_WitsmlMarkerSet: m.DataObjectReference | undefined;
  let v_BoundaryFeature: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "MarkerSet") v_MarkerSet = DataObjectReference_fromXml(x);
    else if (x.name === "BoundaryKind") v_BoundaryKind = rt.textEnum(x.leafText(), E_BoundaryKind, "BoundaryKind") as m.BoundaryKind;
    else if (x.name === "FluidContact") v_FluidContact = rt.textEnum(x.leafText(), E_FluidContact, "FluidContact") as m.FluidContact;
    else if (x.name === "FluidMarker") v_FluidMarker = rt.textEnum(x.leafText(), E_FluidMarker, "FluidMarker") as m.FluidMarker;
    else if (x.name === "Qualifier") v_Qualifier = rt.textEnum(x.leafText(), E_BoundaryRelation, "BoundaryRelation") as m.BoundaryRelation;
    else if (x.name === "Marker") v_Marker = ElementReference_fromXml(x);
    else if (x.name === "WitsmlMarker") v_WitsmlMarker = DataObjectReference_fromXml(x);
    else if (x.name === "WitsmlMarkerSet") v_WitsmlMarkerSet = DataObjectReference_fromXml(x);
    else if (x.name === "BoundaryFeature") v_BoundaryFeature = DataObjectReference_fromXml(x);
    else throw new CodecError(`MarkerBoundary: unexpected element ${x.name}`);
  }
  return {
    $type: "MarkerBoundary",
    Index: v_Index,
    MarkerSet: v_MarkerSet,
    BoundaryKind: v_BoundaryKind,
    FluidContact: v_FluidContact,
    FluidMarker: v_FluidMarker,
    Qualifier: v_Qualifier,
    Marker: v_Marker,
    WitsmlMarker: v_WitsmlMarker,
    WitsmlMarkerSet: v_WitsmlMarkerSet,
    BoundaryFeature: v_BoundaryFeature,
  };
}

function BlockedWellbore_toJson(o: m.BlockedWellbore): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "BlockedWellbore.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "BlockedWellbore.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "BlockedWellbore.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.Trajectory)) j.Trajectory = DataObjectReference_toJson(o.Trajectory);
  if (rt.has(o.StratigraphicInterpretation)) j.StratigraphicInterpretation = DataObjectReference_toJson(o.StratigraphicInterpretation);
  if (rt.has(o.RockFluidInterpretation)) j.RockFluidInterpretation = DataObjectReference_toJson(o.RockFluidInterpretation);
  if (rt.has(o.WitsmlLog)) j.WitsmlLog = DataObjectReference_toJson(o.WitsmlLog);
  if (rt.has(o.TvdDatum)) j.TvdDatum = o.TvdDatum;
  if (rt.has(o.TvdReference)) j.TvdReference = DataObjectReference_toJson(o.TvdReference);
  if (rt.has(o.TvdCrs)) j.TvdCrs = DataObjectReference_toJson(o.TvdCrs);
  j.CellCount = rt.req(o.CellCount, "BlockedWellbore.CellCount");
  if (o.Grid && o.Grid.length) j.Grid = o.Grid.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.IntervalCount)) j.IntervalCount = o.IntervalCount;
  return j;
}

function BlockedWellbore_fromJson(j0: unknown): m.BlockedWellbore {
  const j = rt.jsonObject(j0, "BlockedWellbore");
  return {
    $type: "BlockedWellbore",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "BlockedWellbore")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "BlockedWellbore")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "BlockedWellbore")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    Trajectory: rt.has(j.Trajectory) ? DataObjectReference_fromJson(j.Trajectory) : undefined,
    StratigraphicInterpretation: rt.has(j.StratigraphicInterpretation) ? DataObjectReference_fromJson(j.StratigraphicInterpretation) : undefined,
    RockFluidInterpretation: rt.has(j.RockFluidInterpretation) ? DataObjectReference_fromJson(j.RockFluidInterpretation) : undefined,
    WitsmlLog: rt.has(j.WitsmlLog) ? DataObjectReference_fromJson(j.WitsmlLog) : undefined,
    TvdDatum: rt.has(j.TvdDatum) ? rt.jsonDouble(j.TvdDatum) : undefined,
    TvdReference: rt.has(j.TvdReference) ? DataObjectReference_fromJson(j.TvdReference) : undefined,
    TvdCrs: rt.has(j.TvdCrs) ? DataObjectReference_fromJson(j.TvdCrs) : undefined,
    CellCount: rt.jsonInteger(rt.get(j, "CellCount", "BlockedWellbore")),
    Grid: rt.has(j.Grid) ? rt.jsonList(j.Grid).map((x) => DataObjectReference_fromJson(x)) : [],
    IntervalCount: rt.has(j.IntervalCount) ? rt.jsonInteger(j.IntervalCount) : undefined,
  };
}

function BlockedWellbore_toXml(o: m.BlockedWellbore, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "BlockedWellbore.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "BlockedWellbore.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "BlockedWellbore.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.Trajectory)) { const x = o.Trajectory; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Trajectory")); }
  if (rt.has(o.StratigraphicInterpretation)) { const x = o.StratigraphicInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "StratigraphicInterpretation")); }
  if (rt.has(o.RockFluidInterpretation)) { const x = o.RockFluidInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "RockFluidInterpretation")); }
  if (rt.has(o.WitsmlLog)) { const x = o.WitsmlLog; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlLog")); }
  if (rt.has(o.TvdDatum)) { const x = o.TvdDatum; el.child(NAMESPACES.resqml, "TvdDatum").text = rt.formatDouble(x); }
  if (rt.has(o.TvdReference)) { const x = o.TvdReference; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TvdReference")); }
  if (rt.has(o.TvdCrs)) { const x = o.TvdCrs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TvdCrs")); }
  { const x = rt.req(o.CellCount, "BlockedWellbore.CellCount"); el.child(NAMESPACES.resqml, "CellCount").text = rt.formatInteger(x); }
  for (const x of o.Grid ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Grid"));
  if (rt.has(o.IntervalCount)) { const x = o.IntervalCount; el.child(NAMESPACES.resqml, "IntervalCount").text = rt.formatInteger(x); }
}

function BlockedWellbore_fromXml(el: XmlElement): m.BlockedWellbore {
  const v_Uuid: string = rt.req(el.get("uuid"), "BlockedWellbore.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "BlockedWellbore.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_Trajectory: m.DataObjectReference | undefined;
  let v_StratigraphicInterpretation: m.DataObjectReference | undefined;
  let v_RockFluidInterpretation: m.DataObjectReference | undefined;
  let v_WitsmlLog: m.DataObjectReference | undefined;
  let v_TvdDatum: number | undefined;
  let v_TvdReference: m.DataObjectReference | undefined;
  let v_TvdCrs: m.DataObjectReference | undefined;
  let v_CellCount: number | undefined;
  const v_Grid: m.DataObjectReference[] = [];
  let v_IntervalCount: number | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "Trajectory") v_Trajectory = DataObjectReference_fromXml(x);
    else if (x.name === "StratigraphicInterpretation") v_StratigraphicInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "RockFluidInterpretation") v_RockFluidInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "WitsmlLog") v_WitsmlLog = DataObjectReference_fromXml(x);
    else if (x.name === "TvdDatum") v_TvdDatum = rt.parseDouble(x.leafText());
    else if (x.name === "TvdReference") v_TvdReference = DataObjectReference_fromXml(x);
    else if (x.name === "TvdCrs") v_TvdCrs = DataObjectReference_fromXml(x);
    else if (x.name === "CellCount") v_CellCount = rt.parseInteger(x.leafText());
    else if (x.name === "Grid") v_Grid.push(DataObjectReference_fromXml(x));
    else if (x.name === "IntervalCount") v_IntervalCount = rt.parseInteger(x.leafText());
    else throw new CodecError(`BlockedWellbore: unexpected element ${x.name}`);
  }
  return {
    $type: "BlockedWellbore",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "BlockedWellbore.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    Trajectory: v_Trajectory,
    StratigraphicInterpretation: v_StratigraphicInterpretation,
    RockFluidInterpretation: v_RockFluidInterpretation,
    WitsmlLog: v_WitsmlLog,
    TvdDatum: v_TvdDatum,
    TvdReference: v_TvdReference,
    TvdCrs: v_TvdCrs,
    CellCount: rt.req(v_CellCount, "BlockedWellbore.CellCount"),
    Grid: v_Grid,
    IntervalCount: v_IntervalCount,
  };
}

function DeviationSurvey_toJson(o: m.DeviationSurvey): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "DeviationSurvey.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "DeviationSurvey.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "DeviationSurvey.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.VerticalReference)) j.VerticalReference = VerticalMeasurement_toJson(o.VerticalReference);
  if (rt.has(o.MdDatum)) j.MdDatum = DataObjectReference_toJson(o.MdDatum);
  if (rt.has(o.StartMd)) j.StartMd = measureToJson(o.StartMd);
  if (rt.has(o.FinishMd)) j.FinishMd = measureToJson(o.FinishMd);
  j.StationCount = rt.req(o.StationCount, "DeviationSurvey.StationCount");
  if (rt.has(o.IsFinal)) j.IsFinal = o.IsFinal;
  if (rt.has(o.SurveyTool)) j.SurveyTool = o.SurveyTool;
  if (rt.has(o.AzimuthReference)) j.AzimuthReference = o.AzimuthReference;
  if (rt.has(o.FirstStationLocation)) j.FirstStationLocation = Point3d_toJson(o.FirstStationLocation);
  if (rt.has(o.TimeStep)) j.TimeStep = TimeIndex_toJson(o.TimeStep);
  if (rt.has(o.WitsmlDeviationSurvey)) j.WitsmlDeviationSurvey = DataObjectReference_toJson(o.WitsmlDeviationSurvey);
  return j;
}

function DeviationSurvey_fromJson(j0: unknown): m.DeviationSurvey {
  const j = rt.jsonObject(j0, "DeviationSurvey");
  return {
    $type: "DeviationSurvey",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "DeviationSurvey")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "DeviationSurvey")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "DeviationSurvey")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    VerticalReference: rt.has(j.VerticalReference) ? VerticalMeasurement_fromJson(j.VerticalReference) : undefined,
    MdDatum: rt.has(j.MdDatum) ? DataObjectReference_fromJson(j.MdDatum) : undefined,
    StartMd: rt.has(j.StartMd) ? measureFromJson(j.StartMd) : undefined,
    FinishMd: rt.has(j.FinishMd) ? measureFromJson(j.FinishMd) : undefined,
    StationCount: rt.jsonInteger(rt.get(j, "StationCount", "DeviationSurvey")),
    IsFinal: rt.has(j.IsFinal) ? rt.jsonBoolean(j.IsFinal) : undefined,
    SurveyTool: rt.has(j.SurveyTool) ? rt.jsonEnum(j.SurveyTool, E_SurveyToolKind, "SurveyToolKind") as m.SurveyToolKind : undefined,
    AzimuthReference: rt.has(j.AzimuthReference) ? rt.jsonEnum(j.AzimuthReference, E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind : undefined,
    FirstStationLocation: rt.has(j.FirstStationLocation) ? Point3d_fromJson(j.FirstStationLocation) : undefined,
    TimeStep: rt.has(j.TimeStep) ? TimeIndex_fromJson(j.TimeStep) : undefined,
    WitsmlDeviationSurvey: rt.has(j.WitsmlDeviationSurvey) ? DataObjectReference_fromJson(j.WitsmlDeviationSurvey) : undefined,
  };
}

function DeviationSurvey_toXml(o: m.DeviationSurvey, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "DeviationSurvey.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "DeviationSurvey.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "DeviationSurvey.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.VerticalReference)) { const x = o.VerticalReference; VerticalMeasurement_toXml(x, el.child(NAMESPACES.resqml, "VerticalReference")); }
  if (rt.has(o.MdDatum)) { const x = o.MdDatum; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MdDatum")); }
  if (rt.has(o.StartMd)) { const x = o.StartMd; measureToXml(x, el.child(NAMESPACES.resqml, "StartMd")); }
  if (rt.has(o.FinishMd)) { const x = o.FinishMd; measureToXml(x, el.child(NAMESPACES.resqml, "FinishMd")); }
  { const x = rt.req(o.StationCount, "DeviationSurvey.StationCount"); el.child(NAMESPACES.resqml, "StationCount").text = rt.formatInteger(x); }
  if (rt.has(o.IsFinal)) { const x = o.IsFinal; el.child(NAMESPACES.resqml, "IsFinal").text = rt.formatBoolean(x); }
  if (rt.has(o.SurveyTool)) { const x = o.SurveyTool; el.child(NAMESPACES.resqml, "SurveyTool").text = x; }
  if (rt.has(o.AzimuthReference)) { const x = o.AzimuthReference; el.child(NAMESPACES.resqml, "AzimuthReference").text = x; }
  if (rt.has(o.FirstStationLocation)) { const x = o.FirstStationLocation; Point3d_toXml(x, el.child(NAMESPACES.resqml, "FirstStationLocation")); }
  if (rt.has(o.TimeStep)) { const x = o.TimeStep; TimeIndex_toXml(x, el.child(NAMESPACES.resqml, "TimeStep")); }
  if (rt.has(o.WitsmlDeviationSurvey)) { const x = o.WitsmlDeviationSurvey; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "WitsmlDeviationSurvey")); }
}

function DeviationSurvey_fromXml(el: XmlElement): m.DeviationSurvey {
  const v_Uuid: string = rt.req(el.get("uuid"), "DeviationSurvey.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "DeviationSurvey.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_VerticalReference: m.VerticalMeasurement | undefined;
  let v_MdDatum: m.DataObjectReference | undefined;
  let v_StartMd: m.Measure | undefined;
  let v_FinishMd: m.Measure | undefined;
  let v_StationCount: number | undefined;
  let v_IsFinal: boolean | undefined;
  let v_SurveyTool: m.SurveyToolKind | undefined;
  let v_AzimuthReference: m.NorthReferenceKind | undefined;
  let v_FirstStationLocation: m.Point3d | undefined;
  let v_TimeStep: m.TimeIndex | undefined;
  let v_WitsmlDeviationSurvey: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "VerticalReference") v_VerticalReference = VerticalMeasurement_fromXml(x);
    else if (x.name === "MdDatum") v_MdDatum = DataObjectReference_fromXml(x);
    else if (x.name === "StartMd") v_StartMd = measureFromXml(x);
    else if (x.name === "FinishMd") v_FinishMd = measureFromXml(x);
    else if (x.name === "StationCount") v_StationCount = rt.parseInteger(x.leafText());
    else if (x.name === "IsFinal") v_IsFinal = rt.parseBoolean(x.leafText());
    else if (x.name === "SurveyTool") v_SurveyTool = rt.textEnum(x.leafText(), E_SurveyToolKind, "SurveyToolKind") as m.SurveyToolKind;
    else if (x.name === "AzimuthReference") v_AzimuthReference = rt.textEnum(x.leafText(), E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind;
    else if (x.name === "FirstStationLocation") v_FirstStationLocation = Point3d_fromXml(x);
    else if (x.name === "TimeStep") v_TimeStep = TimeIndex_fromXml(x);
    else if (x.name === "WitsmlDeviationSurvey") v_WitsmlDeviationSurvey = DataObjectReference_fromXml(x);
    else throw new CodecError(`DeviationSurvey: unexpected element ${x.name}`);
  }
  return {
    $type: "DeviationSurvey",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "DeviationSurvey.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    VerticalReference: v_VerticalReference,
    MdDatum: v_MdDatum,
    StartMd: v_StartMd,
    FinishMd: v_FinishMd,
    StationCount: rt.req(v_StationCount, "DeviationSurvey.StationCount"),
    IsFinal: v_IsFinal,
    SurveyTool: v_SurveyTool,
    AzimuthReference: v_AzimuthReference,
    FirstStationLocation: v_FirstStationLocation,
    TimeStep: v_TimeStep,
    WitsmlDeviationSurvey: v_WitsmlDeviationSurvey,
  };
}

function SealedSurfaceFramework_toJson(o: m.SealedSurfaceFramework): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "SealedSurfaceFramework.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "SealedSurfaceFramework.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "SealedSurfaceFramework.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (o.Representation && o.Representation.length) j.Representation = o.Representation.map((x) => DataObjectReference_toJson(x));
  if (o.Contact && o.Contact.length) j.Contact = o.Contact.map((x) => FrameworkContact_toJson(x));
  if (o.ContactIdentity && o.ContactIdentity.length) j.ContactIdentity = o.ContactIdentity.map((x) => ContactIdentity_toJson(x));
  return j;
}

function SealedSurfaceFramework_fromJson(j0: unknown): m.SealedSurfaceFramework {
  const j = rt.jsonObject(j0, "SealedSurfaceFramework");
  return {
    $type: "SealedSurfaceFramework",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "SealedSurfaceFramework")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "SealedSurfaceFramework")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "SealedSurfaceFramework")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    Representation: rt.has(j.Representation) ? rt.jsonList(j.Representation).map((x) => DataObjectReference_fromJson(x)) : [],
    Contact: rt.has(j.Contact) ? rt.jsonList(j.Contact).map((x) => FrameworkContact_fromJson(x)) : [],
    ContactIdentity: rt.has(j.ContactIdentity) ? rt.jsonList(j.ContactIdentity).map((x) => ContactIdentity_fromJson(x)) : [],
  };
}

function SealedSurfaceFramework_toXml(o: m.SealedSurfaceFramework, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "SealedSurfaceFramework.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "SealedSurfaceFramework.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "SealedSurfaceFramework.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  for (const x of o.Representation ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Representation"));
  for (const x of o.Contact ?? []) FrameworkContact_toXml(x, el.child(NAMESPACES.resqml, "Contact"));
  for (const x of o.ContactIdentity ?? []) ContactIdentity_toXml(x, el.child(NAMESPACES.resqml, "ContactIdentity"));
}

function SealedSurfaceFramework_fromXml(el: XmlElement): m.SealedSurfaceFramework {
  const v_Uuid: string = rt.req(el.get("uuid"), "SealedSurfaceFramework.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "SealedSurfaceFramework.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  const v_Representation: m.DataObjectReference[] = [];
  const v_Contact: m.FrameworkContact[] = [];
  const v_ContactIdentity: m.ContactIdentity[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "Representation") v_Representation.push(DataObjectReference_fromXml(x));
    else if (x.name === "Contact") v_Contact.push(FrameworkContact_fromXml(x));
    else if (x.name === "ContactIdentity") v_ContactIdentity.push(ContactIdentity_fromXml(x));
    else throw new CodecError(`SealedSurfaceFramework: unexpected element ${x.name}`);
  }
  return {
    $type: "SealedSurfaceFramework",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "SealedSurfaceFramework.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    Representation: v_Representation,
    Contact: v_Contact,
    ContactIdentity: v_ContactIdentity,
  };
}

function ContactPatch_toJson(o: m.ContactPatch): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.RepresentationIndex = rt.req(o.RepresentationIndex, "ContactPatch.RepresentationIndex");
  if (rt.has(o.SupportingRepresentationNodes)) j.SupportingRepresentationNodes = DataArrayPart_toJson(o.SupportingRepresentationNodes);
  return j;
}

function ContactPatch_fromJson(j0: unknown): m.ContactPatch {
  const j = rt.jsonObject(j0, "ContactPatch");
  return {
    $type: "ContactPatch",
    RepresentationIndex: rt.jsonInteger(rt.get(j, "RepresentationIndex", "ContactPatch")),
    SupportingRepresentationNodes: rt.has(j.SupportingRepresentationNodes) ? DataArrayPart_fromJson(j.SupportingRepresentationNodes) : undefined,
  };
}

function ContactPatch_toXml(o: m.ContactPatch, el: XmlElement): void {
  { const x = rt.req(o.RepresentationIndex, "ContactPatch.RepresentationIndex"); el.child(NAMESPACES.resqml, "RepresentationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.SupportingRepresentationNodes)) { const x = o.SupportingRepresentationNodes; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentationNodes")); }
}

function ContactPatch_fromXml(el: XmlElement): m.ContactPatch {
  let v_RepresentationIndex: number | undefined;
  let v_SupportingRepresentationNodes: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "RepresentationIndex") v_RepresentationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "SupportingRepresentationNodes") v_SupportingRepresentationNodes = DataArrayPart_fromXml(x);
    else throw new CodecError(`ContactPatch: unexpected element ${x.name}`);
  }
  return {
    $type: "ContactPatch",
    RepresentationIndex: rt.req(v_RepresentationIndex, "ContactPatch.RepresentationIndex"),
    SupportingRepresentationNodes: v_SupportingRepresentationNodes,
  };
}

function FrameworkContact_toJson(o: m.FrameworkContact): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.IdentityKind)) j.IdentityKind = o.IdentityKind;
  if (rt.has(o.IdenticalNodeIndices)) j.IdenticalNodeIndices = DataArrayPart_toJson(o.IdenticalNodeIndices);
  if (o.Patch && o.Patch.length) j.Patch = o.Patch.map((x) => ContactPatch_toJson(x));
  if (rt.has(o.Geometry)) j.Geometry = DataObjectReference_toJson(o.Geometry);
  return j;
}

function FrameworkContact_fromJson(j0: unknown): m.FrameworkContact {
  const j = rt.jsonObject(j0, "FrameworkContact");
  return {
    $type: "FrameworkContact",
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    IdentityKind: rt.has(j.IdentityKind) ? rt.jsonEnum(j.IdentityKind, E_IdentityKind, "IdentityKind") as m.IdentityKind : undefined,
    IdenticalNodeIndices: rt.has(j.IdenticalNodeIndices) ? DataArrayPart_fromJson(j.IdenticalNodeIndices) : undefined,
    Patch: rt.has(j.Patch) ? rt.jsonList(j.Patch).map((x) => ContactPatch_fromJson(x)) : [],
    Geometry: rt.has(j.Geometry) ? DataObjectReference_fromJson(j.Geometry) : undefined,
  };
}

function FrameworkContact_toXml(o: m.FrameworkContact, el: XmlElement): void {
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.resqml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.IdentityKind)) { const x = o.IdentityKind; el.child(NAMESPACES.resqml, "IdentityKind").text = x; }
  if (rt.has(o.IdenticalNodeIndices)) { const x = o.IdenticalNodeIndices; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "IdenticalNodeIndices")); }
  for (const x of o.Patch ?? []) ContactPatch_toXml(x, el.child(NAMESPACES.resqml, "Patch"));
  if (rt.has(o.Geometry)) { const x = o.Geometry; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Geometry")); }
}

function FrameworkContact_fromXml(el: XmlElement): m.FrameworkContact {
  let v_Index: number | undefined;
  let v_IdentityKind: m.IdentityKind | undefined;
  let v_IdenticalNodeIndices: m.DataArrayPart | undefined;
  const v_Patch: m.ContactPatch[] = [];
  let v_Geometry: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "IdentityKind") v_IdentityKind = rt.textEnum(x.leafText(), E_IdentityKind, "IdentityKind") as m.IdentityKind;
    else if (x.name === "IdenticalNodeIndices") v_IdenticalNodeIndices = DataArrayPart_fromXml(x);
    else if (x.name === "Patch") v_Patch.push(ContactPatch_fromXml(x));
    else if (x.name === "Geometry") v_Geometry = DataObjectReference_fromXml(x);
    else throw new CodecError(`FrameworkContact: unexpected element ${x.name}`);
  }
  return {
    $type: "FrameworkContact",
    Index: v_Index,
    IdentityKind: v_IdentityKind,
    IdenticalNodeIndices: v_IdenticalNodeIndices,
    Patch: v_Patch,
    Geometry: v_Geometry,
  };
}

function ContactIdentity_toJson(o: m.ContactIdentity): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.IdentityKind = rt.req(o.IdentityKind, "ContactIdentity.IdentityKind");
  if (rt.has(o.ContactIndices)) j.ContactIndices = DataArrayPart_toJson(o.ContactIndices);
  if (rt.has(o.IdenticalNodeIndices)) j.IdenticalNodeIndices = DataArrayPart_toJson(o.IdenticalNodeIndices);
  return j;
}

function ContactIdentity_fromJson(j0: unknown): m.ContactIdentity {
  const j = rt.jsonObject(j0, "ContactIdentity");
  return {
    $type: "ContactIdentity",
    IdentityKind: rt.jsonEnum(rt.get(j, "IdentityKind", "ContactIdentity"), E_IdentityKind, "IdentityKind") as m.IdentityKind,
    ContactIndices: rt.has(j.ContactIndices) ? DataArrayPart_fromJson(j.ContactIndices) : undefined,
    IdenticalNodeIndices: rt.has(j.IdenticalNodeIndices) ? DataArrayPart_fromJson(j.IdenticalNodeIndices) : undefined,
  };
}

function ContactIdentity_toXml(o: m.ContactIdentity, el: XmlElement): void {
  { const x = rt.req(o.IdentityKind, "ContactIdentity.IdentityKind"); el.child(NAMESPACES.resqml, "IdentityKind").text = x; }
  if (rt.has(o.ContactIndices)) { const x = o.ContactIndices; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ContactIndices")); }
  if (rt.has(o.IdenticalNodeIndices)) { const x = o.IdenticalNodeIndices; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "IdenticalNodeIndices")); }
}

function ContactIdentity_fromXml(el: XmlElement): m.ContactIdentity {
  let v_IdentityKind: m.IdentityKind | undefined;
  let v_ContactIndices: m.DataArrayPart | undefined;
  let v_IdenticalNodeIndices: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "IdentityKind") v_IdentityKind = rt.textEnum(x.leafText(), E_IdentityKind, "IdentityKind") as m.IdentityKind;
    else if (x.name === "ContactIndices") v_ContactIndices = DataArrayPart_fromXml(x);
    else if (x.name === "IdenticalNodeIndices") v_IdenticalNodeIndices = DataArrayPart_fromXml(x);
    else throw new CodecError(`ContactIdentity: unexpected element ${x.name}`);
  }
  return {
    $type: "ContactIdentity",
    IdentityKind: rt.req(v_IdentityKind, "ContactIdentity.IdentityKind"),
    ContactIndices: v_ContactIndices,
    IdenticalNodeIndices: v_IdenticalNodeIndices,
  };
}

function NonSealedSurfaceFramework_toJson(o: m.NonSealedSurfaceFramework): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "NonSealedSurfaceFramework.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "NonSealedSurfaceFramework.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "NonSealedSurfaceFramework.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (o.Representation && o.Representation.length) j.Representation = o.Representation.map((x) => DataObjectReference_toJson(x));
  if (o.Contact && o.Contact.length) j.Contact = o.Contact.map((x) => FrameworkContact_toJson(x));
  return j;
}

function NonSealedSurfaceFramework_fromJson(j0: unknown): m.NonSealedSurfaceFramework {
  const j = rt.jsonObject(j0, "NonSealedSurfaceFramework");
  return {
    $type: "NonSealedSurfaceFramework",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "NonSealedSurfaceFramework")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "NonSealedSurfaceFramework")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "NonSealedSurfaceFramework")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    Representation: rt.has(j.Representation) ? rt.jsonList(j.Representation).map((x) => DataObjectReference_fromJson(x)) : [],
    Contact: rt.has(j.Contact) ? rt.jsonList(j.Contact).map((x) => FrameworkContact_fromJson(x)) : [],
  };
}

function NonSealedSurfaceFramework_toXml(o: m.NonSealedSurfaceFramework, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "NonSealedSurfaceFramework.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "NonSealedSurfaceFramework.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "NonSealedSurfaceFramework.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  for (const x of o.Representation ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Representation"));
  for (const x of o.Contact ?? []) FrameworkContact_toXml(x, el.child(NAMESPACES.resqml, "Contact"));
}

function NonSealedSurfaceFramework_fromXml(el: XmlElement): m.NonSealedSurfaceFramework {
  const v_Uuid: string = rt.req(el.get("uuid"), "NonSealedSurfaceFramework.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "NonSealedSurfaceFramework.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  const v_Representation: m.DataObjectReference[] = [];
  const v_Contact: m.FrameworkContact[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "Representation") v_Representation.push(DataObjectReference_fromXml(x));
    else if (x.name === "Contact") v_Contact.push(FrameworkContact_fromXml(x));
    else throw new CodecError(`NonSealedSurfaceFramework: unexpected element ${x.name}`);
  }
  return {
    $type: "NonSealedSurfaceFramework",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "NonSealedSurfaceFramework.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    Representation: v_Representation,
    Contact: v_Contact,
  };
}

function SealedVolumeFramework_toJson(o: m.SealedVolumeFramework): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "SealedVolumeFramework.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "SealedVolumeFramework.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "SealedVolumeFramework.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (o.Representation && o.Representation.length) j.Representation = o.Representation.map((x) => DataObjectReference_toJson(x));
  if (o.Contact && o.Contact.length) j.Contact = o.Contact.map((x) => FrameworkContact_toJson(x));
  if (o.ContactIdentity && o.ContactIdentity.length) j.ContactIdentity = o.ContactIdentity.map((x) => ContactIdentity_toJson(x));
  if (rt.has(o.VolumeRegionCount)) j.VolumeRegionCount = o.VolumeRegionCount;
  if (rt.has(o.BasedOn)) j.BasedOn = DataObjectReference_toJson(o.BasedOn);
  if (o.Region && o.Region.length) j.Region = o.Region.map((x) => VolumeRegion_toJson(x));
  return j;
}

function SealedVolumeFramework_fromJson(j0: unknown): m.SealedVolumeFramework {
  const j = rt.jsonObject(j0, "SealedVolumeFramework");
  return {
    $type: "SealedVolumeFramework",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "SealedVolumeFramework")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "SealedVolumeFramework")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "SealedVolumeFramework")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    Representation: rt.has(j.Representation) ? rt.jsonList(j.Representation).map((x) => DataObjectReference_fromJson(x)) : [],
    Contact: rt.has(j.Contact) ? rt.jsonList(j.Contact).map((x) => FrameworkContact_fromJson(x)) : [],
    ContactIdentity: rt.has(j.ContactIdentity) ? rt.jsonList(j.ContactIdentity).map((x) => ContactIdentity_fromJson(x)) : [],
    VolumeRegionCount: rt.has(j.VolumeRegionCount) ? rt.jsonInteger(j.VolumeRegionCount) : undefined,
    BasedOn: rt.has(j.BasedOn) ? DataObjectReference_fromJson(j.BasedOn) : undefined,
    Region: rt.has(j.Region) ? rt.jsonList(j.Region).map((x) => VolumeRegion_fromJson(x)) : [],
  };
}

function SealedVolumeFramework_toXml(o: m.SealedVolumeFramework, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "SealedVolumeFramework.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "SealedVolumeFramework.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "SealedVolumeFramework.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  for (const x of o.Representation ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Representation"));
  for (const x of o.Contact ?? []) FrameworkContact_toXml(x, el.child(NAMESPACES.resqml, "Contact"));
  for (const x of o.ContactIdentity ?? []) ContactIdentity_toXml(x, el.child(NAMESPACES.resqml, "ContactIdentity"));
  if (rt.has(o.VolumeRegionCount)) { const x = o.VolumeRegionCount; el.child(NAMESPACES.resqml, "VolumeRegionCount").text = rt.formatInteger(x); }
  if (rt.has(o.BasedOn)) { const x = o.BasedOn; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "BasedOn")); }
  for (const x of o.Region ?? []) VolumeRegion_toXml(x, el.child(NAMESPACES.resqml, "Region"));
}

function SealedVolumeFramework_fromXml(el: XmlElement): m.SealedVolumeFramework {
  const v_Uuid: string = rt.req(el.get("uuid"), "SealedVolumeFramework.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "SealedVolumeFramework.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  const v_Representation: m.DataObjectReference[] = [];
  const v_Contact: m.FrameworkContact[] = [];
  const v_ContactIdentity: m.ContactIdentity[] = [];
  let v_VolumeRegionCount: number | undefined;
  let v_BasedOn: m.DataObjectReference | undefined;
  const v_Region: m.VolumeRegion[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "Representation") v_Representation.push(DataObjectReference_fromXml(x));
    else if (x.name === "Contact") v_Contact.push(FrameworkContact_fromXml(x));
    else if (x.name === "ContactIdentity") v_ContactIdentity.push(ContactIdentity_fromXml(x));
    else if (x.name === "VolumeRegionCount") v_VolumeRegionCount = rt.parseInteger(x.leafText());
    else if (x.name === "BasedOn") v_BasedOn = DataObjectReference_fromXml(x);
    else if (x.name === "Region") v_Region.push(VolumeRegion_fromXml(x));
    else throw new CodecError(`SealedVolumeFramework: unexpected element ${x.name}`);
  }
  return {
    $type: "SealedVolumeFramework",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "SealedVolumeFramework.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    Representation: v_Representation,
    Contact: v_Contact,
    ContactIdentity: v_ContactIdentity,
    VolumeRegionCount: v_VolumeRegionCount,
    BasedOn: v_BasedOn,
    Region: v_Region,
  };
}

function VolumeShell_toJson(o: m.VolumeShell): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.RepresentationIndices)) j.RepresentationIndices = DataArrayPart_toJson(o.RepresentationIndices);
  if (rt.has(o.PatchIndicesOfRepresentation)) j.PatchIndicesOfRepresentation = DataArrayPart_toJson(o.PatchIndicesOfRepresentation);
  if (rt.has(o.SideIsPlus)) j.SideIsPlus = DataArrayPart_toJson(o.SideIsPlus);
  return j;
}

function VolumeShell_fromJson(j0: unknown): m.VolumeShell {
  const j = rt.jsonObject(j0, "VolumeShell");
  return {
    $type: "VolumeShell",
    RepresentationIndices: rt.has(j.RepresentationIndices) ? DataArrayPart_fromJson(j.RepresentationIndices) : undefined,
    PatchIndicesOfRepresentation: rt.has(j.PatchIndicesOfRepresentation) ? DataArrayPart_fromJson(j.PatchIndicesOfRepresentation) : undefined,
    SideIsPlus: rt.has(j.SideIsPlus) ? DataArrayPart_fromJson(j.SideIsPlus) : undefined,
  };
}

function VolumeShell_toXml(o: m.VolumeShell, el: XmlElement): void {
  if (rt.has(o.RepresentationIndices)) { const x = o.RepresentationIndices; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "RepresentationIndices")); }
  if (rt.has(o.PatchIndicesOfRepresentation)) { const x = o.PatchIndicesOfRepresentation; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "PatchIndicesOfRepresentation")); }
  if (rt.has(o.SideIsPlus)) { const x = o.SideIsPlus; DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "SideIsPlus")); }
}

function VolumeShell_fromXml(el: XmlElement): m.VolumeShell {
  let v_RepresentationIndices: m.DataArrayPart | undefined;
  let v_PatchIndicesOfRepresentation: m.DataArrayPart | undefined;
  let v_SideIsPlus: m.DataArrayPart | undefined;
  for (const x of el.children) {
    if (x.name === "RepresentationIndices") v_RepresentationIndices = DataArrayPart_fromXml(x);
    else if (x.name === "PatchIndicesOfRepresentation") v_PatchIndicesOfRepresentation = DataArrayPart_fromXml(x);
    else if (x.name === "SideIsPlus") v_SideIsPlus = DataArrayPart_fromXml(x);
    else throw new CodecError(`VolumeShell: unexpected element ${x.name}`);
  }
  return {
    $type: "VolumeShell",
    RepresentationIndices: v_RepresentationIndices,
    PatchIndicesOfRepresentation: v_PatchIndicesOfRepresentation,
    SideIsPlus: v_SideIsPlus,
  };
}

function VolumeRegion_toJson(o: m.VolumeRegion): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Represents)) j.Represents = DataObjectReference_toJson(o.Represents);
  j.ExternalShell = VolumeShell_toJson(rt.req(o.ExternalShell, "VolumeRegion.ExternalShell"));
  if (o.InternalShell && o.InternalShell.length) j.InternalShell = o.InternalShell.map((x) => VolumeShell_toJson(x));
  return j;
}

function VolumeRegion_fromJson(j0: unknown): m.VolumeRegion {
  const j = rt.jsonObject(j0, "VolumeRegion");
  return {
    $type: "VolumeRegion",
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Represents: rt.has(j.Represents) ? DataObjectReference_fromJson(j.Represents) : undefined,
    ExternalShell: VolumeShell_fromJson(rt.get(j, "ExternalShell", "VolumeRegion")),
    InternalShell: rt.has(j.InternalShell) ? rt.jsonList(j.InternalShell).map((x) => VolumeShell_fromJson(x)) : [],
  };
}

function VolumeRegion_toXml(o: m.VolumeRegion, el: XmlElement): void {
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.resqml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Represents)) { const x = o.Represents; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Represents")); }
  { const x = rt.req(o.ExternalShell, "VolumeRegion.ExternalShell"); VolumeShell_toXml(x, el.child(NAMESPACES.resqml, "ExternalShell")); }
  for (const x of o.InternalShell ?? []) VolumeShell_toXml(x, el.child(NAMESPACES.resqml, "InternalShell"));
}

function VolumeRegion_fromXml(el: XmlElement): m.VolumeRegion {
  let v_Index: number | undefined;
  let v_Represents: m.DataObjectReference | undefined;
  let v_ExternalShell: m.VolumeShell | undefined;
  const v_InternalShell: m.VolumeShell[] = [];
  for (const x of el.children) {
    if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Represents") v_Represents = DataObjectReference_fromXml(x);
    else if (x.name === "ExternalShell") v_ExternalShell = VolumeShell_fromXml(x);
    else if (x.name === "InternalShell") v_InternalShell.push(VolumeShell_fromXml(x));
    else throw new CodecError(`VolumeRegion: unexpected element ${x.name}`);
  }
  return {
    $type: "VolumeRegion",
    Index: v_Index,
    Represents: v_Represents,
    ExternalShell: rt.req(v_ExternalShell, "VolumeRegion.ExternalShell"),
    InternalShell: v_InternalShell,
  };
}

function ProjectedBoundEpsgCrs_toJson(o: m.ProjectedBoundEpsgCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.EpsgCode = rt.req(o.EpsgCode, "ProjectedBoundEpsgCrs.EpsgCode");
  j.TransformationEpsgCode = rt.req(o.TransformationEpsgCode, "ProjectedBoundEpsgCrs.TransformationEpsgCode");
  if (rt.has(o.TargetGeographicEpsgCode)) j.TargetGeographicEpsgCode = o.TargetGeographicEpsgCode;
  return j;
}

function ProjectedBoundEpsgCrs_fromJson(j0: unknown): m.ProjectedBoundEpsgCrs {
  const j = rt.jsonObject(j0, "ProjectedBoundEpsgCrs");
  return {
    $type: "ProjectedBoundEpsgCrs",
    EpsgCode: rt.jsonInteger(rt.get(j, "EpsgCode", "ProjectedBoundEpsgCrs")),
    TransformationEpsgCode: rt.jsonInteger(rt.get(j, "TransformationEpsgCode", "ProjectedBoundEpsgCrs")),
    TargetGeographicEpsgCode: rt.has(j.TargetGeographicEpsgCode) ? rt.jsonInteger(j.TargetGeographicEpsgCode) : undefined,
  };
}

function ProjectedBoundEpsgCrs_toXml(o: m.ProjectedBoundEpsgCrs, el: XmlElement): void {
  { const x = rt.req(o.EpsgCode, "ProjectedBoundEpsgCrs.EpsgCode"); el.child(NAMESPACES.resqml, "EpsgCode").text = rt.formatInteger(x); }
  { const x = rt.req(o.TransformationEpsgCode, "ProjectedBoundEpsgCrs.TransformationEpsgCode"); el.child(NAMESPACES.resqml, "TransformationEpsgCode").text = rt.formatInteger(x); }
  if (rt.has(o.TargetGeographicEpsgCode)) { const x = o.TargetGeographicEpsgCode; el.child(NAMESPACES.resqml, "TargetGeographicEpsgCode").text = rt.formatInteger(x); }
}

function ProjectedBoundEpsgCrs_fromXml(el: XmlElement): m.ProjectedBoundEpsgCrs {
  let v_EpsgCode: number | undefined;
  let v_TransformationEpsgCode: number | undefined;
  let v_TargetGeographicEpsgCode: number | undefined;
  for (const x of el.children) {
    if (x.name === "EpsgCode") v_EpsgCode = rt.parseInteger(x.leafText());
    else if (x.name === "TransformationEpsgCode") v_TransformationEpsgCode = rt.parseInteger(x.leafText());
    else if (x.name === "TargetGeographicEpsgCode") v_TargetGeographicEpsgCode = rt.parseInteger(x.leafText());
    else throw new CodecError(`ProjectedBoundEpsgCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "ProjectedBoundEpsgCrs",
    EpsgCode: rt.req(v_EpsgCode, "ProjectedBoundEpsgCrs.EpsgCode"),
    TransformationEpsgCode: rt.req(v_TransformationEpsgCode, "ProjectedBoundEpsgCrs.TransformationEpsgCode"),
    TargetGeographicEpsgCode: v_TargetGeographicEpsgCode,
  };
}

function DiscreteProperty_toJson(o: m.DiscreteProperty): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "DiscreteProperty.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "DiscreteProperty.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "DiscreteProperty.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  j.Count = rt.req(o.Count, "DiscreteProperty.Count");
  j.IndexableElement = rt.req(o.IndexableElement, "DiscreteProperty.IndexableElement");
  j.SupportingRepresentation = DataObjectReference_toJson(rt.req(o.SupportingRepresentation, "DiscreteProperty.SupportingRepresentation"));
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.PatchIndex)) j.PatchIndex = o.PatchIndex;
  if (o.Facet && o.Facet.length) j.Facet = o.Facet.map((x) => PropertyFacet_toJson(x));
  if (o.LabelPerComponent && o.LabelPerComponent.length) j.LabelPerComponent = o.LabelPerComponent.map((x) => x);
  if (o.ArrayParts && o.ArrayParts.length) j.ArrayParts = o.ArrayParts.map((x) => DataArrayPart_toJson(x));
  if (rt.has(o.Log)) j.Log = LogCurveMetadata_toJson(o.Log);
  if (rt.has(o.Time)) j.Time = TimeAttachment_toJson(o.Time);
  if (rt.has(o.RealizationIndex)) j.RealizationIndex = o.RealizationIndex;
  if (rt.has(o.Reference)) j.Reference = ReferenceSupport_toJson(o.Reference);
  if (rt.has(o.ArrayRole)) j.ArrayRole = o.ArrayRole;
  if (o.AxisDefinition && o.AxisDefinition.length) j.AxisDefinition = o.AxisDefinition.map((x) => AxisDefinition_toJson(x));
  if (rt.has(o.NullValue)) j.NullValue = o.NullValue;
  if (rt.has(o.Lookup)) j.Lookup = DataObjectReference_toJson(o.Lookup);
  if (rt.has(o.Statistics)) j.Statistics = IntegerArrayStatistics_toJson(o.Statistics);
  return j;
}

function DiscreteProperty_fromJson(j0: unknown): m.DiscreteProperty {
  const j = rt.jsonObject(j0, "DiscreteProperty");
  return {
    $type: "DiscreteProperty",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "DiscreteProperty")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "DiscreteProperty")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "DiscreteProperty")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Count: rt.jsonInteger(rt.get(j, "Count", "DiscreteProperty")),
    IndexableElement: rt.jsonEnum(rt.get(j, "IndexableElement", "DiscreteProperty"), E_IndexableElement, "IndexableElement") as m.IndexableElement,
    SupportingRepresentation: DataObjectReference_fromJson(rt.get(j, "SupportingRepresentation", "DiscreteProperty")),
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    PatchIndex: rt.has(j.PatchIndex) ? rt.jsonInteger(j.PatchIndex) : undefined,
    Facet: rt.has(j.Facet) ? rt.jsonList(j.Facet).map((x) => PropertyFacet_fromJson(x)) : [],
    LabelPerComponent: rt.has(j.LabelPerComponent) ? rt.jsonList(j.LabelPerComponent).map((x) => rt.jsonText(x)) : [],
    ArrayParts: rt.has(j.ArrayParts) ? rt.jsonList(j.ArrayParts).map((x) => DataArrayPart_fromJson(x)) : [],
    Log: rt.has(j.Log) ? LogCurveMetadata_fromJson(j.Log) : undefined,
    Time: rt.has(j.Time) ? TimeAttachment_fromJson(j.Time) : undefined,
    RealizationIndex: rt.has(j.RealizationIndex) ? rt.jsonInteger(j.RealizationIndex) : undefined,
    Reference: rt.has(j.Reference) ? ReferenceSupport_fromJson(j.Reference) : undefined,
    ArrayRole: rt.has(j.ArrayRole) ? rt.jsonText(j.ArrayRole) : undefined,
    AxisDefinition: rt.has(j.AxisDefinition) ? rt.jsonList(j.AxisDefinition).map((x) => AxisDefinition_fromJson(x)) : [],
    NullValue: rt.has(j.NullValue) ? rt.jsonInteger(j.NullValue) : undefined,
    Lookup: rt.has(j.Lookup) ? DataObjectReference_fromJson(j.Lookup) : undefined,
    Statistics: rt.has(j.Statistics) ? IntegerArrayStatistics_fromJson(j.Statistics) : undefined,
  };
}

function DiscreteProperty_toXml(o: m.DiscreteProperty, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "DiscreteProperty.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "DiscreteProperty.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "DiscreteProperty.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  { const x = rt.req(o.Count, "DiscreteProperty.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  { const x = rt.req(o.IndexableElement, "DiscreteProperty.IndexableElement"); el.child(NAMESPACES.resqml, "IndexableElement").text = x; }
  { const x = rt.req(o.SupportingRepresentation, "DiscreteProperty.SupportingRepresentation"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentation")); }
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.PatchIndex)) { const x = o.PatchIndex; el.child(NAMESPACES.resqml, "PatchIndex").text = rt.formatInteger(x); }
  for (const x of o.Facet ?? []) PropertyFacet_toXml(x, el.child(NAMESPACES.resqml, "Facet"));
  for (const x of o.LabelPerComponent ?? []) el.child(NAMESPACES.resqml, "LabelPerComponent").text = x;
  for (const x of o.ArrayParts ?? []) DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ArrayParts"));
  if (rt.has(o.Log)) { const x = o.Log; LogCurveMetadata_toXml(x, el.child(NAMESPACES.resqml, "Log")); }
  if (rt.has(o.Time)) { const x = o.Time; TimeAttachment_toXml(x, el.child(NAMESPACES.resqml, "Time")); }
  if (rt.has(o.RealizationIndex)) { const x = o.RealizationIndex; el.child(NAMESPACES.resqml, "RealizationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.Reference)) { const x = o.Reference; ReferenceSupport_toXml(x, el.child(NAMESPACES.resqml, "Reference")); }
  if (rt.has(o.ArrayRole)) { const x = o.ArrayRole; el.child(NAMESPACES.resqml, "ArrayRole").text = x; }
  for (const x of o.AxisDefinition ?? []) AxisDefinition_toXml(x, el.child(NAMESPACES.resqml, "AxisDefinition"));
  if (rt.has(o.NullValue)) { const x = o.NullValue; el.child(NAMESPACES.resqml, "NullValue").text = rt.formatInteger(x); }
  if (rt.has(o.Lookup)) { const x = o.Lookup; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Lookup")); }
  if (rt.has(o.Statistics)) { const x = o.Statistics; IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.resqml, "Statistics")); }
}

function DiscreteProperty_fromXml(el: XmlElement): m.DiscreteProperty {
  const v_Uuid: string = rt.req(el.get("uuid"), "DiscreteProperty.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "DiscreteProperty.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Count: number | undefined;
  let v_IndexableElement: m.IndexableElement | undefined;
  let v_SupportingRepresentation: m.DataObjectReference | undefined;
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_PatchIndex: number | undefined;
  const v_Facet: m.PropertyFacet[] = [];
  const v_LabelPerComponent: string[] = [];
  const v_ArrayParts: m.DataArrayPart[] = [];
  let v_Log: m.LogCurveMetadata | undefined;
  let v_Time: m.TimeAttachment | undefined;
  let v_RealizationIndex: number | undefined;
  let v_Reference: m.ReferenceSupport | undefined;
  let v_ArrayRole: string | undefined;
  const v_AxisDefinition: m.AxisDefinition[] = [];
  let v_NullValue: number | undefined;
  let v_Lookup: m.DataObjectReference | undefined;
  let v_Statistics: m.IntegerArrayStatistics | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "IndexableElement") v_IndexableElement = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "SupportingRepresentation") v_SupportingRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "PatchIndex") v_PatchIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Facet") v_Facet.push(PropertyFacet_fromXml(x));
    else if (x.name === "LabelPerComponent") v_LabelPerComponent.push(x.leafText());
    else if (x.name === "ArrayParts") v_ArrayParts.push(DataArrayPart_fromXml(x));
    else if (x.name === "Log") v_Log = LogCurveMetadata_fromXml(x);
    else if (x.name === "Time") v_Time = TimeAttachment_fromXml(x);
    else if (x.name === "RealizationIndex") v_RealizationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Reference") v_Reference = ReferenceSupport_fromXml(x);
    else if (x.name === "ArrayRole") v_ArrayRole = x.leafText();
    else if (x.name === "AxisDefinition") v_AxisDefinition.push(AxisDefinition_fromXml(x));
    else if (x.name === "NullValue") v_NullValue = rt.parseInteger(x.leafText());
    else if (x.name === "Lookup") v_Lookup = DataObjectReference_fromXml(x);
    else if (x.name === "Statistics") v_Statistics = IntegerArrayStatistics_fromXml(x);
    else throw new CodecError(`DiscreteProperty: unexpected element ${x.name}`);
  }
  return {
    $type: "DiscreteProperty",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "DiscreteProperty.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Count: rt.req(v_Count, "DiscreteProperty.Count"),
    IndexableElement: rt.req(v_IndexableElement, "DiscreteProperty.IndexableElement"),
    SupportingRepresentation: rt.req(v_SupportingRepresentation, "DiscreteProperty.SupportingRepresentation"),
    PropertyKind: v_PropertyKind,
    PatchIndex: v_PatchIndex,
    Facet: v_Facet,
    LabelPerComponent: v_LabelPerComponent,
    ArrayParts: v_ArrayParts,
    Log: v_Log,
    Time: v_Time,
    RealizationIndex: v_RealizationIndex,
    Reference: v_Reference,
    ArrayRole: v_ArrayRole,
    AxisDefinition: v_AxisDefinition,
    NullValue: v_NullValue,
    Lookup: v_Lookup,
    Statistics: v_Statistics,
  };
}

function CategoricalProperty_toJson(o: m.CategoricalProperty): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "CategoricalProperty.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "CategoricalProperty.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "CategoricalProperty.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  j.Count = rt.req(o.Count, "CategoricalProperty.Count");
  j.IndexableElement = rt.req(o.IndexableElement, "CategoricalProperty.IndexableElement");
  j.SupportingRepresentation = DataObjectReference_toJson(rt.req(o.SupportingRepresentation, "CategoricalProperty.SupportingRepresentation"));
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.PatchIndex)) j.PatchIndex = o.PatchIndex;
  if (o.Facet && o.Facet.length) j.Facet = o.Facet.map((x) => PropertyFacet_toJson(x));
  if (o.LabelPerComponent && o.LabelPerComponent.length) j.LabelPerComponent = o.LabelPerComponent.map((x) => x);
  if (o.ArrayParts && o.ArrayParts.length) j.ArrayParts = o.ArrayParts.map((x) => DataArrayPart_toJson(x));
  if (rt.has(o.Log)) j.Log = LogCurveMetadata_toJson(o.Log);
  if (rt.has(o.Time)) j.Time = TimeAttachment_toJson(o.Time);
  if (rt.has(o.RealizationIndex)) j.RealizationIndex = o.RealizationIndex;
  if (rt.has(o.Reference)) j.Reference = ReferenceSupport_toJson(o.Reference);
  if (rt.has(o.ArrayRole)) j.ArrayRole = o.ArrayRole;
  if (o.AxisDefinition && o.AxisDefinition.length) j.AxisDefinition = o.AxisDefinition.map((x) => AxisDefinition_toJson(x));
  j.Lookup = DataObjectReference_toJson(rt.req(o.Lookup, "CategoricalProperty.Lookup"));
  if (rt.has(o.Statistics)) j.Statistics = IntegerArrayStatistics_toJson(o.Statistics);
  return j;
}

function CategoricalProperty_fromJson(j0: unknown): m.CategoricalProperty {
  const j = rt.jsonObject(j0, "CategoricalProperty");
  return {
    $type: "CategoricalProperty",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "CategoricalProperty")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "CategoricalProperty")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "CategoricalProperty")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Count: rt.jsonInteger(rt.get(j, "Count", "CategoricalProperty")),
    IndexableElement: rt.jsonEnum(rt.get(j, "IndexableElement", "CategoricalProperty"), E_IndexableElement, "IndexableElement") as m.IndexableElement,
    SupportingRepresentation: DataObjectReference_fromJson(rt.get(j, "SupportingRepresentation", "CategoricalProperty")),
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    PatchIndex: rt.has(j.PatchIndex) ? rt.jsonInteger(j.PatchIndex) : undefined,
    Facet: rt.has(j.Facet) ? rt.jsonList(j.Facet).map((x) => PropertyFacet_fromJson(x)) : [],
    LabelPerComponent: rt.has(j.LabelPerComponent) ? rt.jsonList(j.LabelPerComponent).map((x) => rt.jsonText(x)) : [],
    ArrayParts: rt.has(j.ArrayParts) ? rt.jsonList(j.ArrayParts).map((x) => DataArrayPart_fromJson(x)) : [],
    Log: rt.has(j.Log) ? LogCurveMetadata_fromJson(j.Log) : undefined,
    Time: rt.has(j.Time) ? TimeAttachment_fromJson(j.Time) : undefined,
    RealizationIndex: rt.has(j.RealizationIndex) ? rt.jsonInteger(j.RealizationIndex) : undefined,
    Reference: rt.has(j.Reference) ? ReferenceSupport_fromJson(j.Reference) : undefined,
    ArrayRole: rt.has(j.ArrayRole) ? rt.jsonText(j.ArrayRole) : undefined,
    AxisDefinition: rt.has(j.AxisDefinition) ? rt.jsonList(j.AxisDefinition).map((x) => AxisDefinition_fromJson(x)) : [],
    Lookup: DataObjectReference_fromJson(rt.get(j, "Lookup", "CategoricalProperty")),
    Statistics: rt.has(j.Statistics) ? IntegerArrayStatistics_fromJson(j.Statistics) : undefined,
  };
}

function CategoricalProperty_toXml(o: m.CategoricalProperty, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "CategoricalProperty.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "CategoricalProperty.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "CategoricalProperty.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  { const x = rt.req(o.Count, "CategoricalProperty.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  { const x = rt.req(o.IndexableElement, "CategoricalProperty.IndexableElement"); el.child(NAMESPACES.resqml, "IndexableElement").text = x; }
  { const x = rt.req(o.SupportingRepresentation, "CategoricalProperty.SupportingRepresentation"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentation")); }
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.PatchIndex)) { const x = o.PatchIndex; el.child(NAMESPACES.resqml, "PatchIndex").text = rt.formatInteger(x); }
  for (const x of o.Facet ?? []) PropertyFacet_toXml(x, el.child(NAMESPACES.resqml, "Facet"));
  for (const x of o.LabelPerComponent ?? []) el.child(NAMESPACES.resqml, "LabelPerComponent").text = x;
  for (const x of o.ArrayParts ?? []) DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ArrayParts"));
  if (rt.has(o.Log)) { const x = o.Log; LogCurveMetadata_toXml(x, el.child(NAMESPACES.resqml, "Log")); }
  if (rt.has(o.Time)) { const x = o.Time; TimeAttachment_toXml(x, el.child(NAMESPACES.resqml, "Time")); }
  if (rt.has(o.RealizationIndex)) { const x = o.RealizationIndex; el.child(NAMESPACES.resqml, "RealizationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.Reference)) { const x = o.Reference; ReferenceSupport_toXml(x, el.child(NAMESPACES.resqml, "Reference")); }
  if (rt.has(o.ArrayRole)) { const x = o.ArrayRole; el.child(NAMESPACES.resqml, "ArrayRole").text = x; }
  for (const x of o.AxisDefinition ?? []) AxisDefinition_toXml(x, el.child(NAMESPACES.resqml, "AxisDefinition"));
  { const x = rt.req(o.Lookup, "CategoricalProperty.Lookup"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Lookup")); }
  if (rt.has(o.Statistics)) { const x = o.Statistics; IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.resqml, "Statistics")); }
}

function CategoricalProperty_fromXml(el: XmlElement): m.CategoricalProperty {
  const v_Uuid: string = rt.req(el.get("uuid"), "CategoricalProperty.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "CategoricalProperty.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Count: number | undefined;
  let v_IndexableElement: m.IndexableElement | undefined;
  let v_SupportingRepresentation: m.DataObjectReference | undefined;
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_PatchIndex: number | undefined;
  const v_Facet: m.PropertyFacet[] = [];
  const v_LabelPerComponent: string[] = [];
  const v_ArrayParts: m.DataArrayPart[] = [];
  let v_Log: m.LogCurveMetadata | undefined;
  let v_Time: m.TimeAttachment | undefined;
  let v_RealizationIndex: number | undefined;
  let v_Reference: m.ReferenceSupport | undefined;
  let v_ArrayRole: string | undefined;
  const v_AxisDefinition: m.AxisDefinition[] = [];
  let v_Lookup: m.DataObjectReference | undefined;
  let v_Statistics: m.IntegerArrayStatistics | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "IndexableElement") v_IndexableElement = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "SupportingRepresentation") v_SupportingRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "PatchIndex") v_PatchIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Facet") v_Facet.push(PropertyFacet_fromXml(x));
    else if (x.name === "LabelPerComponent") v_LabelPerComponent.push(x.leafText());
    else if (x.name === "ArrayParts") v_ArrayParts.push(DataArrayPart_fromXml(x));
    else if (x.name === "Log") v_Log = LogCurveMetadata_fromXml(x);
    else if (x.name === "Time") v_Time = TimeAttachment_fromXml(x);
    else if (x.name === "RealizationIndex") v_RealizationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Reference") v_Reference = ReferenceSupport_fromXml(x);
    else if (x.name === "ArrayRole") v_ArrayRole = x.leafText();
    else if (x.name === "AxisDefinition") v_AxisDefinition.push(AxisDefinition_fromXml(x));
    else if (x.name === "Lookup") v_Lookup = DataObjectReference_fromXml(x);
    else if (x.name === "Statistics") v_Statistics = IntegerArrayStatistics_fromXml(x);
    else throw new CodecError(`CategoricalProperty: unexpected element ${x.name}`);
  }
  return {
    $type: "CategoricalProperty",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "CategoricalProperty.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Count: rt.req(v_Count, "CategoricalProperty.Count"),
    IndexableElement: rt.req(v_IndexableElement, "CategoricalProperty.IndexableElement"),
    SupportingRepresentation: rt.req(v_SupportingRepresentation, "CategoricalProperty.SupportingRepresentation"),
    PropertyKind: v_PropertyKind,
    PatchIndex: v_PatchIndex,
    Facet: v_Facet,
    LabelPerComponent: v_LabelPerComponent,
    ArrayParts: v_ArrayParts,
    Log: v_Log,
    Time: v_Time,
    RealizationIndex: v_RealizationIndex,
    Reference: v_Reference,
    ArrayRole: v_ArrayRole,
    AxisDefinition: v_AxisDefinition,
    Lookup: rt.req(v_Lookup, "CategoricalProperty.Lookup"),
    Statistics: v_Statistics,
  };
}

function CommentProperty_toJson(o: m.CommentProperty): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "CommentProperty.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "CommentProperty.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "CommentProperty.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  j.Count = rt.req(o.Count, "CommentProperty.Count");
  j.IndexableElement = rt.req(o.IndexableElement, "CommentProperty.IndexableElement");
  j.SupportingRepresentation = DataObjectReference_toJson(rt.req(o.SupportingRepresentation, "CommentProperty.SupportingRepresentation"));
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.PatchIndex)) j.PatchIndex = o.PatchIndex;
  if (o.Facet && o.Facet.length) j.Facet = o.Facet.map((x) => PropertyFacet_toJson(x));
  if (o.LabelPerComponent && o.LabelPerComponent.length) j.LabelPerComponent = o.LabelPerComponent.map((x) => x);
  if (o.ArrayParts && o.ArrayParts.length) j.ArrayParts = o.ArrayParts.map((x) => DataArrayPart_toJson(x));
  if (rt.has(o.Log)) j.Log = LogCurveMetadata_toJson(o.Log);
  if (rt.has(o.Time)) j.Time = TimeAttachment_toJson(o.Time);
  if (rt.has(o.RealizationIndex)) j.RealizationIndex = o.RealizationIndex;
  if (rt.has(o.Reference)) j.Reference = ReferenceSupport_toJson(o.Reference);
  if (rt.has(o.ArrayRole)) j.ArrayRole = o.ArrayRole;
  if (o.AxisDefinition && o.AxisDefinition.length) j.AxisDefinition = o.AxisDefinition.map((x) => AxisDefinition_toJson(x));
  if (rt.has(o.Language)) j.Language = o.Language;
  if (rt.has(o.Statistics)) j.Statistics = StringArrayStatistics_toJson(o.Statistics);
  return j;
}

function CommentProperty_fromJson(j0: unknown): m.CommentProperty {
  const j = rt.jsonObject(j0, "CommentProperty");
  return {
    $type: "CommentProperty",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "CommentProperty")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "CommentProperty")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "CommentProperty")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Count: rt.jsonInteger(rt.get(j, "Count", "CommentProperty")),
    IndexableElement: rt.jsonEnum(rt.get(j, "IndexableElement", "CommentProperty"), E_IndexableElement, "IndexableElement") as m.IndexableElement,
    SupportingRepresentation: DataObjectReference_fromJson(rt.get(j, "SupportingRepresentation", "CommentProperty")),
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    PatchIndex: rt.has(j.PatchIndex) ? rt.jsonInteger(j.PatchIndex) : undefined,
    Facet: rt.has(j.Facet) ? rt.jsonList(j.Facet).map((x) => PropertyFacet_fromJson(x)) : [],
    LabelPerComponent: rt.has(j.LabelPerComponent) ? rt.jsonList(j.LabelPerComponent).map((x) => rt.jsonText(x)) : [],
    ArrayParts: rt.has(j.ArrayParts) ? rt.jsonList(j.ArrayParts).map((x) => DataArrayPart_fromJson(x)) : [],
    Log: rt.has(j.Log) ? LogCurveMetadata_fromJson(j.Log) : undefined,
    Time: rt.has(j.Time) ? TimeAttachment_fromJson(j.Time) : undefined,
    RealizationIndex: rt.has(j.RealizationIndex) ? rt.jsonInteger(j.RealizationIndex) : undefined,
    Reference: rt.has(j.Reference) ? ReferenceSupport_fromJson(j.Reference) : undefined,
    ArrayRole: rt.has(j.ArrayRole) ? rt.jsonText(j.ArrayRole) : undefined,
    AxisDefinition: rt.has(j.AxisDefinition) ? rt.jsonList(j.AxisDefinition).map((x) => AxisDefinition_fromJson(x)) : [],
    Language: rt.has(j.Language) ? rt.jsonText(j.Language) : undefined,
    Statistics: rt.has(j.Statistics) ? StringArrayStatistics_fromJson(j.Statistics) : undefined,
  };
}

function CommentProperty_toXml(o: m.CommentProperty, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "CommentProperty.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "CommentProperty.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "CommentProperty.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  { const x = rt.req(o.Count, "CommentProperty.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  { const x = rt.req(o.IndexableElement, "CommentProperty.IndexableElement"); el.child(NAMESPACES.resqml, "IndexableElement").text = x; }
  { const x = rt.req(o.SupportingRepresentation, "CommentProperty.SupportingRepresentation"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentation")); }
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.PatchIndex)) { const x = o.PatchIndex; el.child(NAMESPACES.resqml, "PatchIndex").text = rt.formatInteger(x); }
  for (const x of o.Facet ?? []) PropertyFacet_toXml(x, el.child(NAMESPACES.resqml, "Facet"));
  for (const x of o.LabelPerComponent ?? []) el.child(NAMESPACES.resqml, "LabelPerComponent").text = x;
  for (const x of o.ArrayParts ?? []) DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ArrayParts"));
  if (rt.has(o.Log)) { const x = o.Log; LogCurveMetadata_toXml(x, el.child(NAMESPACES.resqml, "Log")); }
  if (rt.has(o.Time)) { const x = o.Time; TimeAttachment_toXml(x, el.child(NAMESPACES.resqml, "Time")); }
  if (rt.has(o.RealizationIndex)) { const x = o.RealizationIndex; el.child(NAMESPACES.resqml, "RealizationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.Reference)) { const x = o.Reference; ReferenceSupport_toXml(x, el.child(NAMESPACES.resqml, "Reference")); }
  if (rt.has(o.ArrayRole)) { const x = o.ArrayRole; el.child(NAMESPACES.resqml, "ArrayRole").text = x; }
  for (const x of o.AxisDefinition ?? []) AxisDefinition_toXml(x, el.child(NAMESPACES.resqml, "AxisDefinition"));
  if (rt.has(o.Language)) { const x = o.Language; el.child(NAMESPACES.resqml, "Language").text = x; }
  if (rt.has(o.Statistics)) { const x = o.Statistics; StringArrayStatistics_toXml(x, el.child(NAMESPACES.resqml, "Statistics")); }
}

function CommentProperty_fromXml(el: XmlElement): m.CommentProperty {
  const v_Uuid: string = rt.req(el.get("uuid"), "CommentProperty.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "CommentProperty.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Count: number | undefined;
  let v_IndexableElement: m.IndexableElement | undefined;
  let v_SupportingRepresentation: m.DataObjectReference | undefined;
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_PatchIndex: number | undefined;
  const v_Facet: m.PropertyFacet[] = [];
  const v_LabelPerComponent: string[] = [];
  const v_ArrayParts: m.DataArrayPart[] = [];
  let v_Log: m.LogCurveMetadata | undefined;
  let v_Time: m.TimeAttachment | undefined;
  let v_RealizationIndex: number | undefined;
  let v_Reference: m.ReferenceSupport | undefined;
  let v_ArrayRole: string | undefined;
  const v_AxisDefinition: m.AxisDefinition[] = [];
  let v_Language: string | undefined;
  let v_Statistics: m.StringArrayStatistics | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "IndexableElement") v_IndexableElement = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "SupportingRepresentation") v_SupportingRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "PatchIndex") v_PatchIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Facet") v_Facet.push(PropertyFacet_fromXml(x));
    else if (x.name === "LabelPerComponent") v_LabelPerComponent.push(x.leafText());
    else if (x.name === "ArrayParts") v_ArrayParts.push(DataArrayPart_fromXml(x));
    else if (x.name === "Log") v_Log = LogCurveMetadata_fromXml(x);
    else if (x.name === "Time") v_Time = TimeAttachment_fromXml(x);
    else if (x.name === "RealizationIndex") v_RealizationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Reference") v_Reference = ReferenceSupport_fromXml(x);
    else if (x.name === "ArrayRole") v_ArrayRole = x.leafText();
    else if (x.name === "AxisDefinition") v_AxisDefinition.push(AxisDefinition_fromXml(x));
    else if (x.name === "Language") v_Language = x.leafText();
    else if (x.name === "Statistics") v_Statistics = StringArrayStatistics_fromXml(x);
    else throw new CodecError(`CommentProperty: unexpected element ${x.name}`);
  }
  return {
    $type: "CommentProperty",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "CommentProperty.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Count: rt.req(v_Count, "CommentProperty.Count"),
    IndexableElement: rt.req(v_IndexableElement, "CommentProperty.IndexableElement"),
    SupportingRepresentation: rt.req(v_SupportingRepresentation, "CommentProperty.SupportingRepresentation"),
    PropertyKind: v_PropertyKind,
    PatchIndex: v_PatchIndex,
    Facet: v_Facet,
    LabelPerComponent: v_LabelPerComponent,
    ArrayParts: v_ArrayParts,
    Log: v_Log,
    Time: v_Time,
    RealizationIndex: v_RealizationIndex,
    Reference: v_Reference,
    ArrayRole: v_ArrayRole,
    AxisDefinition: v_AxisDefinition,
    Language: v_Language,
    Statistics: v_Statistics,
  };
}

function GeometryProperty_toJson(o: m.GeometryProperty): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "GeometryProperty.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "GeometryProperty.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "GeometryProperty.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  j.Count = rt.req(o.Count, "GeometryProperty.Count");
  j.IndexableElement = rt.req(o.IndexableElement, "GeometryProperty.IndexableElement");
  j.SupportingRepresentation = DataObjectReference_toJson(rt.req(o.SupportingRepresentation, "GeometryProperty.SupportingRepresentation"));
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.PatchIndex)) j.PatchIndex = o.PatchIndex;
  if (o.Facet && o.Facet.length) j.Facet = o.Facet.map((x) => PropertyFacet_toJson(x));
  if (o.LabelPerComponent && o.LabelPerComponent.length) j.LabelPerComponent = o.LabelPerComponent.map((x) => x);
  if (o.ArrayParts && o.ArrayParts.length) j.ArrayParts = o.ArrayParts.map((x) => DataArrayPart_toJson(x));
  if (rt.has(o.Log)) j.Log = LogCurveMetadata_toJson(o.Log);
  if (rt.has(o.Time)) j.Time = TimeAttachment_toJson(o.Time);
  if (rt.has(o.RealizationIndex)) j.RealizationIndex = o.RealizationIndex;
  if (rt.has(o.Reference)) j.Reference = ReferenceSupport_toJson(o.Reference);
  if (rt.has(o.ArrayRole)) j.ArrayRole = o.ArrayRole;
  if (o.AxisDefinition && o.AxisDefinition.length) j.AxisDefinition = o.AxisDefinition.map((x) => AxisDefinition_toJson(x));
  if (rt.has(o.Dimension)) j.Dimension = o.Dimension;
  if (rt.has(o.LocalCrs)) j.LocalCrs = DataObjectReference_toJson(o.LocalCrs);
  if (rt.has(o.IsPrimaryGeometry)) j.IsPrimaryGeometry = o.IsPrimaryGeometry;
  if (rt.has(o.Lattice)) j.Lattice = PointLattice_toJson(o.Lattice);
  if (rt.has(o.SupportingGeometry)) j.SupportingGeometry = DataObjectReference_toJson(o.SupportingGeometry);
  if (rt.has(o.SeismicSupport)) j.SeismicSupport = DataObjectReference_toJson(o.SeismicSupport);
  if (o.PositionUncertainty && o.PositionUncertainty.length) j.PositionUncertainty = o.PositionUncertainty.map((x) => UncertaintyComponent_toJson(x));
  return j;
}

function GeometryProperty_fromJson(j0: unknown): m.GeometryProperty {
  const j = rt.jsonObject(j0, "GeometryProperty");
  return {
    $type: "GeometryProperty",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "GeometryProperty")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "GeometryProperty")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "GeometryProperty")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Count: rt.jsonInteger(rt.get(j, "Count", "GeometryProperty")),
    IndexableElement: rt.jsonEnum(rt.get(j, "IndexableElement", "GeometryProperty"), E_IndexableElement, "IndexableElement") as m.IndexableElement,
    SupportingRepresentation: DataObjectReference_fromJson(rt.get(j, "SupportingRepresentation", "GeometryProperty")),
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    PatchIndex: rt.has(j.PatchIndex) ? rt.jsonInteger(j.PatchIndex) : undefined,
    Facet: rt.has(j.Facet) ? rt.jsonList(j.Facet).map((x) => PropertyFacet_fromJson(x)) : [],
    LabelPerComponent: rt.has(j.LabelPerComponent) ? rt.jsonList(j.LabelPerComponent).map((x) => rt.jsonText(x)) : [],
    ArrayParts: rt.has(j.ArrayParts) ? rt.jsonList(j.ArrayParts).map((x) => DataArrayPart_fromJson(x)) : [],
    Log: rt.has(j.Log) ? LogCurveMetadata_fromJson(j.Log) : undefined,
    Time: rt.has(j.Time) ? TimeAttachment_fromJson(j.Time) : undefined,
    RealizationIndex: rt.has(j.RealizationIndex) ? rt.jsonInteger(j.RealizationIndex) : undefined,
    Reference: rt.has(j.Reference) ? ReferenceSupport_fromJson(j.Reference) : undefined,
    ArrayRole: rt.has(j.ArrayRole) ? rt.jsonText(j.ArrayRole) : undefined,
    AxisDefinition: rt.has(j.AxisDefinition) ? rt.jsonList(j.AxisDefinition).map((x) => AxisDefinition_fromJson(x)) : [],
    Dimension: rt.has(j.Dimension) ? rt.jsonInteger(j.Dimension) : undefined,
    LocalCrs: rt.has(j.LocalCrs) ? DataObjectReference_fromJson(j.LocalCrs) : undefined,
    IsPrimaryGeometry: rt.has(j.IsPrimaryGeometry) ? rt.jsonBoolean(j.IsPrimaryGeometry) : undefined,
    Lattice: rt.has(j.Lattice) ? PointLattice_fromJson(j.Lattice) : undefined,
    SupportingGeometry: rt.has(j.SupportingGeometry) ? DataObjectReference_fromJson(j.SupportingGeometry) : undefined,
    SeismicSupport: rt.has(j.SeismicSupport) ? DataObjectReference_fromJson(j.SeismicSupport) : undefined,
    PositionUncertainty: rt.has(j.PositionUncertainty) ? rt.jsonList(j.PositionUncertainty).map((x) => UncertaintyComponent_fromJson(x)) : [],
  };
}

function GeometryProperty_toXml(o: m.GeometryProperty, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "GeometryProperty.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "GeometryProperty.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "GeometryProperty.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  { const x = rt.req(o.Count, "GeometryProperty.Count"); el.child(NAMESPACES.resqml, "Count").text = rt.formatInteger(x); }
  { const x = rt.req(o.IndexableElement, "GeometryProperty.IndexableElement"); el.child(NAMESPACES.resqml, "IndexableElement").text = x; }
  { const x = rt.req(o.SupportingRepresentation, "GeometryProperty.SupportingRepresentation"); DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingRepresentation")); }
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.PatchIndex)) { const x = o.PatchIndex; el.child(NAMESPACES.resqml, "PatchIndex").text = rt.formatInteger(x); }
  for (const x of o.Facet ?? []) PropertyFacet_toXml(x, el.child(NAMESPACES.resqml, "Facet"));
  for (const x of o.LabelPerComponent ?? []) el.child(NAMESPACES.resqml, "LabelPerComponent").text = x;
  for (const x of o.ArrayParts ?? []) DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ArrayParts"));
  if (rt.has(o.Log)) { const x = o.Log; LogCurveMetadata_toXml(x, el.child(NAMESPACES.resqml, "Log")); }
  if (rt.has(o.Time)) { const x = o.Time; TimeAttachment_toXml(x, el.child(NAMESPACES.resqml, "Time")); }
  if (rt.has(o.RealizationIndex)) { const x = o.RealizationIndex; el.child(NAMESPACES.resqml, "RealizationIndex").text = rt.formatInteger(x); }
  if (rt.has(o.Reference)) { const x = o.Reference; ReferenceSupport_toXml(x, el.child(NAMESPACES.resqml, "Reference")); }
  if (rt.has(o.ArrayRole)) { const x = o.ArrayRole; el.child(NAMESPACES.resqml, "ArrayRole").text = x; }
  for (const x of o.AxisDefinition ?? []) AxisDefinition_toXml(x, el.child(NAMESPACES.resqml, "AxisDefinition"));
  if (rt.has(o.Dimension)) { const x = o.Dimension; el.child(NAMESPACES.resqml, "Dimension").text = rt.formatInteger(x); }
  if (rt.has(o.LocalCrs)) { const x = o.LocalCrs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "LocalCrs")); }
  if (rt.has(o.IsPrimaryGeometry)) { const x = o.IsPrimaryGeometry; el.child(NAMESPACES.resqml, "IsPrimaryGeometry").text = rt.formatBoolean(x); }
  if (rt.has(o.Lattice)) { const x = o.Lattice; PointLattice_toXml(x, el.child(NAMESPACES.resqml, "Lattice")); }
  if (rt.has(o.SupportingGeometry)) { const x = o.SupportingGeometry; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SupportingGeometry")); }
  if (rt.has(o.SeismicSupport)) { const x = o.SeismicSupport; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "SeismicSupport")); }
  for (const x of o.PositionUncertainty ?? []) UncertaintyComponent_toXml(x, el.child(NAMESPACES.resqml, "PositionUncertainty"));
}

function GeometryProperty_fromXml(el: XmlElement): m.GeometryProperty {
  const v_Uuid: string = rt.req(el.get("uuid"), "GeometryProperty.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "GeometryProperty.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Count: number | undefined;
  let v_IndexableElement: m.IndexableElement | undefined;
  let v_SupportingRepresentation: m.DataObjectReference | undefined;
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_PatchIndex: number | undefined;
  const v_Facet: m.PropertyFacet[] = [];
  const v_LabelPerComponent: string[] = [];
  const v_ArrayParts: m.DataArrayPart[] = [];
  let v_Log: m.LogCurveMetadata | undefined;
  let v_Time: m.TimeAttachment | undefined;
  let v_RealizationIndex: number | undefined;
  let v_Reference: m.ReferenceSupport | undefined;
  let v_ArrayRole: string | undefined;
  const v_AxisDefinition: m.AxisDefinition[] = [];
  let v_Dimension: number | undefined;
  let v_LocalCrs: m.DataObjectReference | undefined;
  let v_IsPrimaryGeometry: boolean | undefined;
  let v_Lattice: m.PointLattice | undefined;
  let v_SupportingGeometry: m.DataObjectReference | undefined;
  let v_SeismicSupport: m.DataObjectReference | undefined;
  const v_PositionUncertainty: m.UncertaintyComponent[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "IndexableElement") v_IndexableElement = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "SupportingRepresentation") v_SupportingRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "PatchIndex") v_PatchIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Facet") v_Facet.push(PropertyFacet_fromXml(x));
    else if (x.name === "LabelPerComponent") v_LabelPerComponent.push(x.leafText());
    else if (x.name === "ArrayParts") v_ArrayParts.push(DataArrayPart_fromXml(x));
    else if (x.name === "Log") v_Log = LogCurveMetadata_fromXml(x);
    else if (x.name === "Time") v_Time = TimeAttachment_fromXml(x);
    else if (x.name === "RealizationIndex") v_RealizationIndex = rt.parseInteger(x.leafText());
    else if (x.name === "Reference") v_Reference = ReferenceSupport_fromXml(x);
    else if (x.name === "ArrayRole") v_ArrayRole = x.leafText();
    else if (x.name === "AxisDefinition") v_AxisDefinition.push(AxisDefinition_fromXml(x));
    else if (x.name === "Dimension") v_Dimension = rt.parseInteger(x.leafText());
    else if (x.name === "LocalCrs") v_LocalCrs = DataObjectReference_fromXml(x);
    else if (x.name === "IsPrimaryGeometry") v_IsPrimaryGeometry = rt.parseBoolean(x.leafText());
    else if (x.name === "Lattice") v_Lattice = PointLattice_fromXml(x);
    else if (x.name === "SupportingGeometry") v_SupportingGeometry = DataObjectReference_fromXml(x);
    else if (x.name === "SeismicSupport") v_SeismicSupport = DataObjectReference_fromXml(x);
    else if (x.name === "PositionUncertainty") v_PositionUncertainty.push(UncertaintyComponent_fromXml(x));
    else throw new CodecError(`GeometryProperty: unexpected element ${x.name}`);
  }
  return {
    $type: "GeometryProperty",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "GeometryProperty.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Count: rt.req(v_Count, "GeometryProperty.Count"),
    IndexableElement: rt.req(v_IndexableElement, "GeometryProperty.IndexableElement"),
    SupportingRepresentation: rt.req(v_SupportingRepresentation, "GeometryProperty.SupportingRepresentation"),
    PropertyKind: v_PropertyKind,
    PatchIndex: v_PatchIndex,
    Facet: v_Facet,
    LabelPerComponent: v_LabelPerComponent,
    ArrayParts: v_ArrayParts,
    Log: v_Log,
    Time: v_Time,
    RealizationIndex: v_RealizationIndex,
    Reference: v_Reference,
    ArrayRole: v_ArrayRole,
    AxisDefinition: v_AxisDefinition,
    Dimension: v_Dimension,
    LocalCrs: v_LocalCrs,
    IsPrimaryGeometry: v_IsPrimaryGeometry,
    Lattice: v_Lattice,
    SupportingGeometry: v_SupportingGeometry,
    SeismicSupport: v_SeismicSupport,
    PositionUncertainty: v_PositionUncertainty,
  };
}

function RockVolumeFeature_toJson(o: m.RockVolumeFeature): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "RockVolumeFeature.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "RockVolumeFeature.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "RockVolumeFeature.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  if (rt.has(o.GeobodyKind)) j.GeobodyKind = o.GeobodyKind;
  if (rt.has(o.Phase)) j.Phase = o.Phase;
  return j;
}

function RockVolumeFeature_fromJson(j0: unknown): m.RockVolumeFeature {
  const j = rt.jsonObject(j0, "RockVolumeFeature");
  return {
    $type: "RockVolumeFeature",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "RockVolumeFeature")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "RockVolumeFeature")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "RockVolumeFeature")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
    Kind: rt.has(j.Kind) ? rt.jsonEnum(j.Kind, E_RockVolumeKind, "RockVolumeKind") as m.RockVolumeKind : undefined,
    GeobodyKind: rt.has(j.GeobodyKind) ? rt.jsonText(j.GeobodyKind) : undefined,
    Phase: rt.has(j.Phase) ? rt.jsonEnum(j.Phase, E_RockFluidPhase, "RockFluidPhase") as m.RockFluidPhase : undefined,
  };
}

function RockVolumeFeature_toXml(o: m.RockVolumeFeature, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "RockVolumeFeature.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "RockVolumeFeature.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "RockVolumeFeature.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.resqml, "Kind").text = x; }
  if (rt.has(o.GeobodyKind)) { const x = o.GeobodyKind; el.child(NAMESPACES.resqml, "GeobodyKind").text = x; }
  if (rt.has(o.Phase)) { const x = o.Phase; el.child(NAMESPACES.resqml, "Phase").text = x; }
}

function RockVolumeFeature_fromXml(el: XmlElement): m.RockVolumeFeature {
  const v_Uuid: string = rt.req(el.get("uuid"), "RockVolumeFeature.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "RockVolumeFeature.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  let v_Kind: m.RockVolumeKind | undefined;
  let v_GeobodyKind: string | undefined;
  let v_Phase: m.RockFluidPhase | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_RockVolumeKind, "RockVolumeKind") as m.RockVolumeKind;
    else if (x.name === "GeobodyKind") v_GeobodyKind = x.leafText();
    else if (x.name === "Phase") v_Phase = rt.textEnum(x.leafText(), E_RockFluidPhase, "RockFluidPhase") as m.RockFluidPhase;
    else throw new CodecError(`RockVolumeFeature: unexpected element ${x.name}`);
  }
  return {
    $type: "RockVolumeFeature",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "RockVolumeFeature.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
    Kind: v_Kind,
    GeobodyKind: v_GeobodyKind,
    Phase: v_Phase,
  };
}

function Model_toJson(o: m.Model): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "Model.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "Model.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "Model.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  return j;
}

function Model_fromJson(j0: unknown): m.Model {
  const j = rt.jsonObject(j0, "Model");
  return {
    $type: "Model",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "Model")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "Model")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "Model")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
  };
}

function Model_toXml(o: m.Model, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "Model.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "Model.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "Model.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
}

function Model_fromXml(el: XmlElement): m.Model {
  const v_Uuid: string = rt.req(el.get("uuid"), "Model.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "Model.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else throw new CodecError(`Model: unexpected element ${x.name}`);
  }
  return {
    $type: "Model",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "Model.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
  };
}

function CulturalFeature_toJson(o: m.CulturalFeature): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "CulturalFeature.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "CulturalFeature.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "CulturalFeature.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.MasterFeature)) j.MasterFeature = DataObjectReference_toJson(o.MasterFeature);
  if (rt.has(o.DefaultRepresentation)) j.DefaultRepresentation = DataObjectReference_toJson(o.DefaultRepresentation);
  if (rt.has(o.IsWellKnown)) j.IsWellKnown = o.IsWellKnown;
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  return j;
}

function CulturalFeature_fromJson(j0: unknown): m.CulturalFeature {
  const j = rt.jsonObject(j0, "CulturalFeature");
  return {
    $type: "CulturalFeature",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "CulturalFeature")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "CulturalFeature")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "CulturalFeature")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    MasterFeature: rt.has(j.MasterFeature) ? DataObjectReference_fromJson(j.MasterFeature) : undefined,
    DefaultRepresentation: rt.has(j.DefaultRepresentation) ? DataObjectReference_fromJson(j.DefaultRepresentation) : undefined,
    IsWellKnown: rt.has(j.IsWellKnown) ? rt.jsonBoolean(j.IsWellKnown) : undefined,
    Kind: rt.has(j.Kind) ? rt.jsonEnum(j.Kind, E_CulturalKind, "CulturalKind") as m.CulturalKind : undefined,
  };
}

function CulturalFeature_toXml(o: m.CulturalFeature, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "CulturalFeature.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "CulturalFeature.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "CulturalFeature.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.MasterFeature)) { const x = o.MasterFeature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "MasterFeature")); }
  if (rt.has(o.DefaultRepresentation)) { const x = o.DefaultRepresentation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultRepresentation")); }
  if (rt.has(o.IsWellKnown)) { const x = o.IsWellKnown; el.child(NAMESPACES.resqml, "IsWellKnown").text = rt.formatBoolean(x); }
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.resqml, "Kind").text = x; }
}

function CulturalFeature_fromXml(el: XmlElement): m.CulturalFeature {
  const v_Uuid: string = rt.req(el.get("uuid"), "CulturalFeature.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "CulturalFeature.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_MasterFeature: m.DataObjectReference | undefined;
  let v_DefaultRepresentation: m.DataObjectReference | undefined;
  let v_IsWellKnown: boolean | undefined;
  let v_Kind: m.CulturalKind | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "MasterFeature") v_MasterFeature = DataObjectReference_fromXml(x);
    else if (x.name === "DefaultRepresentation") v_DefaultRepresentation = DataObjectReference_fromXml(x);
    else if (x.name === "IsWellKnown") v_IsWellKnown = rt.parseBoolean(x.leafText());
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_CulturalKind, "CulturalKind") as m.CulturalKind;
    else throw new CodecError(`CulturalFeature: unexpected element ${x.name}`);
  }
  return {
    $type: "CulturalFeature",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "CulturalFeature.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    MasterFeature: v_MasterFeature,
    DefaultRepresentation: v_DefaultRepresentation,
    IsWellKnown: v_IsWellKnown,
    Kind: v_Kind,
  };
}

function WellboreIntervalSet_toJson(o: m.WellboreIntervalSet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "WellboreIntervalSet.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "WellboreIntervalSet.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "WellboreIntervalSet.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.Context && o.Context.length) j.Context = o.Context.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Feature)) j.Feature = DataObjectReference_toJson(o.Feature);
  if (rt.has(o.Crs)) j.Crs = DataObjectReference_toJson(o.Crs);
  if (rt.has(o.Seismic)) j.Seismic = SeismicContext_toJson(o.Seismic);
  if (rt.has(o.DefaultProperty)) j.DefaultProperty = DataObjectReference_toJson(o.DefaultProperty);
  if (rt.has(o.Envelope)) j.Envelope = SpatialEnvelope_toJson(o.Envelope);
  if (rt.has(o.VerticalReference)) j.VerticalReference = VerticalMeasurement_toJson(o.VerticalReference);
  if (rt.has(o.IntervalCount)) j.IntervalCount = o.IntervalCount;
  if (o.Interval && o.Interval.length) j.Interval = o.Interval.map((x) => WellboreInterval_toJson(x));
  if (o.Boundary && o.Boundary.length) j.Boundary = o.Boundary.map((x) => MarkerBoundary_toJson(x));
  if (rt.has(o.StratigraphicInterpretation)) j.StratigraphicInterpretation = DataObjectReference_toJson(o.StratigraphicInterpretation);
  if (rt.has(o.Rank)) j.Rank = ElementReference_toJson(o.Rank);
  return j;
}

function WellboreIntervalSet_fromJson(j0: unknown): m.WellboreIntervalSet {
  const j = rt.jsonObject(j0, "WellboreIntervalSet");
  return {
    $type: "WellboreIntervalSet",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "WellboreIntervalSet")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "WellboreIntervalSet")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "WellboreIntervalSet")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Context: rt.has(j.Context) ? rt.jsonList(j.Context).map((x) => DataObjectReference_fromJson(x)) : [],
    Feature: rt.has(j.Feature) ? DataObjectReference_fromJson(j.Feature) : undefined,
    Crs: rt.has(j.Crs) ? DataObjectReference_fromJson(j.Crs) : undefined,
    Seismic: rt.has(j.Seismic) ? SeismicContext_fromJson(j.Seismic) : undefined,
    DefaultProperty: rt.has(j.DefaultProperty) ? DataObjectReference_fromJson(j.DefaultProperty) : undefined,
    Envelope: rt.has(j.Envelope) ? SpatialEnvelope_fromJson(j.Envelope) : undefined,
    VerticalReference: rt.has(j.VerticalReference) ? VerticalMeasurement_fromJson(j.VerticalReference) : undefined,
    IntervalCount: rt.has(j.IntervalCount) ? rt.jsonInteger(j.IntervalCount) : undefined,
    Interval: rt.has(j.Interval) ? rt.jsonList(j.Interval).map((x) => WellboreInterval_fromJson(x)) : [],
    Boundary: rt.has(j.Boundary) ? rt.jsonList(j.Boundary).map((x) => MarkerBoundary_fromJson(x)) : [],
    StratigraphicInterpretation: rt.has(j.StratigraphicInterpretation) ? DataObjectReference_fromJson(j.StratigraphicInterpretation) : undefined,
    Rank: rt.has(j.Rank) ? ElementReference_fromJson(j.Rank) : undefined,
  };
}

function WellboreIntervalSet_toXml(o: m.WellboreIntervalSet, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "WellboreIntervalSet.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "WellboreIntervalSet.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "WellboreIntervalSet.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.Context ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Context"));
  if (rt.has(o.Feature)) { const x = o.Feature; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Feature")); }
  if (rt.has(o.Crs)) { const x = o.Crs; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Crs")); }
  if (rt.has(o.Seismic)) { const x = o.Seismic; SeismicContext_toXml(x, el.child(NAMESPACES.resqml, "Seismic")); }
  if (rt.has(o.DefaultProperty)) { const x = o.DefaultProperty; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "DefaultProperty")); }
  if (rt.has(o.Envelope)) { const x = o.Envelope; SpatialEnvelope_toXml(x, el.child(NAMESPACES.resqml, "Envelope")); }
  if (rt.has(o.VerticalReference)) { const x = o.VerticalReference; VerticalMeasurement_toXml(x, el.child(NAMESPACES.resqml, "VerticalReference")); }
  if (rt.has(o.IntervalCount)) { const x = o.IntervalCount; el.child(NAMESPACES.resqml, "IntervalCount").text = rt.formatInteger(x); }
  for (const x of o.Interval ?? []) WellboreInterval_toXml(x, el.child(NAMESPACES.resqml, "Interval"));
  for (const x of o.Boundary ?? []) MarkerBoundary_toXml(x, el.child(NAMESPACES.resqml, "Boundary"));
  if (rt.has(o.StratigraphicInterpretation)) { const x = o.StratigraphicInterpretation; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "StratigraphicInterpretation")); }
  if (rt.has(o.Rank)) { const x = o.Rank; ElementReference_toXml(x, el.child(NAMESPACES.resqml, "Rank")); }
}

function WellboreIntervalSet_fromXml(el: XmlElement): m.WellboreIntervalSet {
  const v_Uuid: string = rt.req(el.get("uuid"), "WellboreIntervalSet.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "WellboreIntervalSet.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_Context: m.DataObjectReference[] = [];
  let v_Feature: m.DataObjectReference | undefined;
  let v_Crs: m.DataObjectReference | undefined;
  let v_Seismic: m.SeismicContext | undefined;
  let v_DefaultProperty: m.DataObjectReference | undefined;
  let v_Envelope: m.SpatialEnvelope | undefined;
  let v_VerticalReference: m.VerticalMeasurement | undefined;
  let v_IntervalCount: number | undefined;
  const v_Interval: m.WellboreInterval[] = [];
  const v_Boundary: m.MarkerBoundary[] = [];
  let v_StratigraphicInterpretation: m.DataObjectReference | undefined;
  let v_Rank: m.ElementReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Context") v_Context.push(DataObjectReference_fromXml(x));
    else if (x.name === "Feature") v_Feature = DataObjectReference_fromXml(x);
    else if (x.name === "Crs") v_Crs = DataObjectReference_fromXml(x);
    else if (x.name === "Seismic") v_Seismic = SeismicContext_fromXml(x);
    else if (x.name === "DefaultProperty") v_DefaultProperty = DataObjectReference_fromXml(x);
    else if (x.name === "Envelope") v_Envelope = SpatialEnvelope_fromXml(x);
    else if (x.name === "VerticalReference") v_VerticalReference = VerticalMeasurement_fromXml(x);
    else if (x.name === "IntervalCount") v_IntervalCount = rt.parseInteger(x.leafText());
    else if (x.name === "Interval") v_Interval.push(WellboreInterval_fromXml(x));
    else if (x.name === "Boundary") v_Boundary.push(MarkerBoundary_fromXml(x));
    else if (x.name === "StratigraphicInterpretation") v_StratigraphicInterpretation = DataObjectReference_fromXml(x);
    else if (x.name === "Rank") v_Rank = ElementReference_fromXml(x);
    else throw new CodecError(`WellboreIntervalSet: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreIntervalSet",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "WellboreIntervalSet.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Context: v_Context,
    Feature: v_Feature,
    Crs: v_Crs,
    Seismic: v_Seismic,
    DefaultProperty: v_DefaultProperty,
    Envelope: v_Envelope,
    VerticalReference: v_VerticalReference,
    IntervalCount: v_IntervalCount,
    Interval: v_Interval,
    Boundary: v_Boundary,
    StratigraphicInterpretation: v_StratigraphicInterpretation,
    Rank: v_Rank,
  };
}

function WellboreInterval_toJson(o: m.WellboreInterval): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.DepositionalEnvironment)) j.DepositionalEnvironment = o.DepositionalEnvironment;
  if (rt.has(o.DepositionalSubEnvironment)) j.DepositionalSubEnvironment = o.DepositionalSubEnvironment;
  if (rt.has(o.DepositionalSystemType)) j.DepositionalSystemType = o.DepositionalSystemType;
  if (rt.has(o.Name)) j.Name = o.Name;
  if (rt.has(o.StartMd)) j.StartMd = measureToJson(o.StartMd);
  if (rt.has(o.StopMd)) j.StopMd = measureToJson(o.StopMd);
  if (rt.has(o.StartMarker)) j.StartMarker = ElementReference_toJson(o.StartMarker);
  if (rt.has(o.StopMarker)) j.StopMarker = ElementReference_toJson(o.StopMarker);
  if (o.GeologicUnit && o.GeologicUnit.length) j.GeologicUnit = o.GeologicUnit.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.Lithology)) j.Lithology = LithologyDescription_toJson(o.Lithology);
  return j;
}

function WellboreInterval_fromJson(j0: unknown): m.WellboreInterval {
  const j = rt.jsonObject(j0, "WellboreInterval");
  return {
    $type: "WellboreInterval",
    DepositionalEnvironment: rt.has(j.DepositionalEnvironment) ? rt.jsonEnum(j.DepositionalEnvironment, E_DepositionalEnvironment, "DepositionalEnvironment") as m.DepositionalEnvironment : undefined,
    DepositionalSubEnvironment: rt.has(j.DepositionalSubEnvironment) ? rt.jsonEnum(j.DepositionalSubEnvironment, E_DepositionalSubEnvironment, "DepositionalSubEnvironment") as m.DepositionalSubEnvironment : undefined,
    DepositionalSystemType: rt.has(j.DepositionalSystemType) ? rt.jsonEnum(j.DepositionalSystemType, E_DepositionalSystemType, "DepositionalSystemType") as m.DepositionalSystemType : undefined,
    Name: rt.has(j.Name) ? rt.jsonText(j.Name) : undefined,
    StartMd: rt.has(j.StartMd) ? measureFromJson(j.StartMd) : undefined,
    StopMd: rt.has(j.StopMd) ? measureFromJson(j.StopMd) : undefined,
    StartMarker: rt.has(j.StartMarker) ? ElementReference_fromJson(j.StartMarker) : undefined,
    StopMarker: rt.has(j.StopMarker) ? ElementReference_fromJson(j.StopMarker) : undefined,
    GeologicUnit: rt.has(j.GeologicUnit) ? rt.jsonList(j.GeologicUnit).map((x) => DataObjectReference_fromJson(x)) : [],
    Lithology: rt.has(j.Lithology) ? LithologyDescription_fromJson(j.Lithology) : undefined,
  };
}

function WellboreInterval_toXml(o: m.WellboreInterval, el: XmlElement): void {
  if (rt.has(o.DepositionalEnvironment)) { const x = o.DepositionalEnvironment; el.child(NAMESPACES.resqml, "DepositionalEnvironment").text = x; }
  if (rt.has(o.DepositionalSubEnvironment)) { const x = o.DepositionalSubEnvironment; el.child(NAMESPACES.resqml, "DepositionalSubEnvironment").text = x; }
  if (rt.has(o.DepositionalSystemType)) { const x = o.DepositionalSystemType; el.child(NAMESPACES.resqml, "DepositionalSystemType").text = x; }
  if (rt.has(o.Name)) { const x = o.Name; el.child(NAMESPACES.resqml, "Name").text = x; }
  if (rt.has(o.StartMd)) { const x = o.StartMd; measureToXml(x, el.child(NAMESPACES.resqml, "StartMd")); }
  if (rt.has(o.StopMd)) { const x = o.StopMd; measureToXml(x, el.child(NAMESPACES.resqml, "StopMd")); }
  if (rt.has(o.StartMarker)) { const x = o.StartMarker; ElementReference_toXml(x, el.child(NAMESPACES.resqml, "StartMarker")); }
  if (rt.has(o.StopMarker)) { const x = o.StopMarker; ElementReference_toXml(x, el.child(NAMESPACES.resqml, "StopMarker")); }
  for (const x of o.GeologicUnit ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "GeologicUnit"));
  if (rt.has(o.Lithology)) { const x = o.Lithology; LithologyDescription_toXml(x, el.child(NAMESPACES.resqml, "Lithology")); }
}

function WellboreInterval_fromXml(el: XmlElement): m.WellboreInterval {
  let v_DepositionalEnvironment: m.DepositionalEnvironment | undefined;
  let v_DepositionalSubEnvironment: m.DepositionalSubEnvironment | undefined;
  let v_DepositionalSystemType: m.DepositionalSystemType | undefined;
  let v_Name: string | undefined;
  let v_StartMd: m.Measure | undefined;
  let v_StopMd: m.Measure | undefined;
  let v_StartMarker: m.ElementReference | undefined;
  let v_StopMarker: m.ElementReference | undefined;
  const v_GeologicUnit: m.DataObjectReference[] = [];
  let v_Lithology: m.LithologyDescription | undefined;
  for (const x of el.children) {
    if (x.name === "DepositionalEnvironment") v_DepositionalEnvironment = rt.textEnum(x.leafText(), E_DepositionalEnvironment, "DepositionalEnvironment") as m.DepositionalEnvironment;
    else if (x.name === "DepositionalSubEnvironment") v_DepositionalSubEnvironment = rt.textEnum(x.leafText(), E_DepositionalSubEnvironment, "DepositionalSubEnvironment") as m.DepositionalSubEnvironment;
    else if (x.name === "DepositionalSystemType") v_DepositionalSystemType = rt.textEnum(x.leafText(), E_DepositionalSystemType, "DepositionalSystemType") as m.DepositionalSystemType;
    else if (x.name === "Name") v_Name = x.leafText();
    else if (x.name === "StartMd") v_StartMd = measureFromXml(x);
    else if (x.name === "StopMd") v_StopMd = measureFromXml(x);
    else if (x.name === "StartMarker") v_StartMarker = ElementReference_fromXml(x);
    else if (x.name === "StopMarker") v_StopMarker = ElementReference_fromXml(x);
    else if (x.name === "GeologicUnit") v_GeologicUnit.push(DataObjectReference_fromXml(x));
    else if (x.name === "Lithology") v_Lithology = LithologyDescription_fromXml(x);
    else throw new CodecError(`WellboreInterval: unexpected element ${x.name}`);
  }
  return {
    $type: "WellboreInterval",
    DepositionalEnvironment: v_DepositionalEnvironment,
    DepositionalSubEnvironment: v_DepositionalSubEnvironment,
    DepositionalSystemType: v_DepositionalSystemType,
    Name: v_Name,
    StartMd: v_StartMd,
    StopMd: v_StopMd,
    StartMarker: v_StartMarker,
    StopMarker: v_StopMarker,
    GeologicUnit: v_GeologicUnit,
    Lithology: v_Lithology,
  };
}

function LithologyDescription_toJson(o: m.LithologyDescription): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.LithologyType)) j.LithologyType = o.LithologyType;
  if (o.LithologyQualifier && o.LithologyQualifier.length) j.LithologyQualifier = o.LithologyQualifier.map((x) => x);
  if (rt.has(o.GrainSizeTop)) j.GrainSizeTop = o.GrainSizeTop;
  if (rt.has(o.GrainSizeBase)) j.GrainSizeBase = o.GrainSizeBase;
  if (rt.has(o.GrainSizeTrend)) j.GrainSizeTrend = o.GrainSizeTrend;
  if (rt.has(o.GrainSizeFunction)) j.GrainSizeFunction = DataObjectReference_toJson(o.GrainSizeFunction);
  if (o.Diagenesis && o.Diagenesis.length) j.Diagenesis = o.Diagenesis.map((x) => x);
  return j;
}

function LithologyDescription_fromJson(j0: unknown): m.LithologyDescription {
  const j = rt.jsonObject(j0, "LithologyDescription");
  return {
    $type: "LithologyDescription",
    LithologyType: rt.has(j.LithologyType) ? rt.jsonEnum(j.LithologyType, E_LithologyType, "LithologyType") as m.LithologyType : undefined,
    LithologyQualifier: rt.has(j.LithologyQualifier) ? rt.jsonList(j.LithologyQualifier).map((x) => rt.jsonEnum(x, E_LithologyQualifier, "LithologyQualifier") as m.LithologyQualifier) : [],
    GrainSizeTop: rt.has(j.GrainSizeTop) ? rt.jsonEnum(j.GrainSizeTop, E_GrainSizeClass, "GrainSizeClass") as m.GrainSizeClass : undefined,
    GrainSizeBase: rt.has(j.GrainSizeBase) ? rt.jsonEnum(j.GrainSizeBase, E_GrainSizeClass, "GrainSizeClass") as m.GrainSizeClass : undefined,
    GrainSizeTrend: rt.has(j.GrainSizeTrend) ? rt.jsonEnum(j.GrainSizeTrend, E_GrainSizeTrend, "GrainSizeTrend") as m.GrainSizeTrend : undefined,
    GrainSizeFunction: rt.has(j.GrainSizeFunction) ? DataObjectReference_fromJson(j.GrainSizeFunction) : undefined,
    Diagenesis: rt.has(j.Diagenesis) ? rt.jsonList(j.Diagenesis).map((x) => rt.jsonEnum(x, E_DiageneticProcess, "DiageneticProcess") as m.DiageneticProcess) : [],
  };
}

function LithologyDescription_toXml(o: m.LithologyDescription, el: XmlElement): void {
  if (rt.has(o.LithologyType)) { const x = o.LithologyType; el.child(NAMESPACES.resqml, "LithologyType").text = x; }
  for (const x of o.LithologyQualifier ?? []) el.child(NAMESPACES.resqml, "LithologyQualifier").text = x;
  if (rt.has(o.GrainSizeTop)) { const x = o.GrainSizeTop; el.child(NAMESPACES.resqml, "GrainSizeTop").text = x; }
  if (rt.has(o.GrainSizeBase)) { const x = o.GrainSizeBase; el.child(NAMESPACES.resqml, "GrainSizeBase").text = x; }
  if (rt.has(o.GrainSizeTrend)) { const x = o.GrainSizeTrend; el.child(NAMESPACES.resqml, "GrainSizeTrend").text = x; }
  if (rt.has(o.GrainSizeFunction)) { const x = o.GrainSizeFunction; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "GrainSizeFunction")); }
  for (const x of o.Diagenesis ?? []) el.child(NAMESPACES.resqml, "Diagenesis").text = x;
}

function LithologyDescription_fromXml(el: XmlElement): m.LithologyDescription {
  let v_LithologyType: m.LithologyType | undefined;
  const v_LithologyQualifier: m.LithologyQualifier[] = [];
  let v_GrainSizeTop: m.GrainSizeClass | undefined;
  let v_GrainSizeBase: m.GrainSizeClass | undefined;
  let v_GrainSizeTrend: m.GrainSizeTrend | undefined;
  let v_GrainSizeFunction: m.DataObjectReference | undefined;
  const v_Diagenesis: m.DiageneticProcess[] = [];
  for (const x of el.children) {
    if (x.name === "LithologyType") v_LithologyType = rt.textEnum(x.leafText(), E_LithologyType, "LithologyType") as m.LithologyType;
    else if (x.name === "LithologyQualifier") v_LithologyQualifier.push(rt.textEnum(x.leafText(), E_LithologyQualifier, "LithologyQualifier") as m.LithologyQualifier);
    else if (x.name === "GrainSizeTop") v_GrainSizeTop = rt.textEnum(x.leafText(), E_GrainSizeClass, "GrainSizeClass") as m.GrainSizeClass;
    else if (x.name === "GrainSizeBase") v_GrainSizeBase = rt.textEnum(x.leafText(), E_GrainSizeClass, "GrainSizeClass") as m.GrainSizeClass;
    else if (x.name === "GrainSizeTrend") v_GrainSizeTrend = rt.textEnum(x.leafText(), E_GrainSizeTrend, "GrainSizeTrend") as m.GrainSizeTrend;
    else if (x.name === "GrainSizeFunction") v_GrainSizeFunction = DataObjectReference_fromXml(x);
    else if (x.name === "Diagenesis") v_Diagenesis.push(rt.textEnum(x.leafText(), E_DiageneticProcess, "DiageneticProcess") as m.DiageneticProcess);
    else throw new CodecError(`LithologyDescription: unexpected element ${x.name}`);
  }
  return {
    $type: "LithologyDescription",
    LithologyType: v_LithologyType,
    LithologyQualifier: v_LithologyQualifier,
    GrainSizeTop: v_GrainSizeTop,
    GrainSizeBase: v_GrainSizeBase,
    GrainSizeTrend: v_GrainSizeTrend,
    GrainSizeFunction: v_GrainSizeFunction,
    Diagenesis: v_Diagenesis,
  };
}

function GeologicDescription_toJson(o: m.GeologicDescription): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.DepositionalEnvironment)) j.DepositionalEnvironment = o.DepositionalEnvironment;
  if (rt.has(o.DepositionalSubEnvironment)) j.DepositionalSubEnvironment = o.DepositionalSubEnvironment;
  if (rt.has(o.DepositionalSystemType)) j.DepositionalSystemType = o.DepositionalSystemType;
  if (rt.has(o.Lithology)) j.Lithology = LithologyDescription_toJson(o.Lithology);
  return j;
}

function GeologicDescription_fromJson(j0: unknown): m.GeologicDescription {
  const j = rt.jsonObject(j0, "GeologicDescription");
  return {
    $type: "GeologicDescription",
    DepositionalEnvironment: rt.has(j.DepositionalEnvironment) ? rt.jsonEnum(j.DepositionalEnvironment, E_DepositionalEnvironment, "DepositionalEnvironment") as m.DepositionalEnvironment : undefined,
    DepositionalSubEnvironment: rt.has(j.DepositionalSubEnvironment) ? rt.jsonEnum(j.DepositionalSubEnvironment, E_DepositionalSubEnvironment, "DepositionalSubEnvironment") as m.DepositionalSubEnvironment : undefined,
    DepositionalSystemType: rt.has(j.DepositionalSystemType) ? rt.jsonEnum(j.DepositionalSystemType, E_DepositionalSystemType, "DepositionalSystemType") as m.DepositionalSystemType : undefined,
    Lithology: rt.has(j.Lithology) ? LithologyDescription_fromJson(j.Lithology) : undefined,
  };
}

function GeologicDescription_toXml(o: m.GeologicDescription, el: XmlElement): void {
  if (rt.has(o.DepositionalEnvironment)) { const x = o.DepositionalEnvironment; el.child(NAMESPACES.resqml, "DepositionalEnvironment").text = x; }
  if (rt.has(o.DepositionalSubEnvironment)) { const x = o.DepositionalSubEnvironment; el.child(NAMESPACES.resqml, "DepositionalSubEnvironment").text = x; }
  if (rt.has(o.DepositionalSystemType)) { const x = o.DepositionalSystemType; el.child(NAMESPACES.resqml, "DepositionalSystemType").text = x; }
  if (rt.has(o.Lithology)) { const x = o.Lithology; LithologyDescription_toXml(x, el.child(NAMESPACES.resqml, "Lithology")); }
}

function GeologicDescription_fromXml(el: XmlElement): m.GeologicDescription {
  let v_DepositionalEnvironment: m.DepositionalEnvironment | undefined;
  let v_DepositionalSubEnvironment: m.DepositionalSubEnvironment | undefined;
  let v_DepositionalSystemType: m.DepositionalSystemType | undefined;
  let v_Lithology: m.LithologyDescription | undefined;
  for (const x of el.children) {
    if (x.name === "DepositionalEnvironment") v_DepositionalEnvironment = rt.textEnum(x.leafText(), E_DepositionalEnvironment, "DepositionalEnvironment") as m.DepositionalEnvironment;
    else if (x.name === "DepositionalSubEnvironment") v_DepositionalSubEnvironment = rt.textEnum(x.leafText(), E_DepositionalSubEnvironment, "DepositionalSubEnvironment") as m.DepositionalSubEnvironment;
    else if (x.name === "DepositionalSystemType") v_DepositionalSystemType = rt.textEnum(x.leafText(), E_DepositionalSystemType, "DepositionalSystemType") as m.DepositionalSystemType;
    else if (x.name === "Lithology") v_Lithology = LithologyDescription_fromXml(x);
    else throw new CodecError(`GeologicDescription: unexpected element ${x.name}`);
  }
  return {
    $type: "GeologicDescription",
    DepositionalEnvironment: v_DepositionalEnvironment,
    DepositionalSubEnvironment: v_DepositionalSubEnvironment,
    DepositionalSystemType: v_DepositionalSystemType,
    Lithology: v_Lithology,
  };
}

function ColumnFacet_toJson(o: m.ColumnFacet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Kind = rt.req(o.Kind, "ColumnFacet.Kind");
  j.Facet = rt.req(o.Facet, "ColumnFacet.Facet");
  return j;
}

function ColumnFacet_fromJson(j0: unknown): m.ColumnFacet {
  const j = rt.jsonObject(j0, "ColumnFacet");
  return {
    $type: "ColumnFacet",
    Kind: rt.jsonEnum(rt.get(j, "Kind", "ColumnFacet"), E_PropertyFacetKind, "PropertyFacetKind") as m.PropertyFacetKind,
    Facet: rt.jsonText(rt.get(j, "Facet", "ColumnFacet")),
  };
}

function ColumnFacet_toXml(o: m.ColumnFacet, el: XmlElement): void {
  { const x = rt.req(o.Kind, "ColumnFacet.Kind"); el.child(NAMESPACES.resqml, "Kind").text = x; }
  { const x = rt.req(o.Facet, "ColumnFacet.Facet"); el.child(NAMESPACES.resqml, "Facet").text = x; }
}

function ColumnFacet_fromXml(el: XmlElement): m.ColumnFacet {
  let v_Kind: m.PropertyFacetKind | undefined;
  let v_Facet: string | undefined;
  for (const x of el.children) {
    if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_PropertyFacetKind, "PropertyFacetKind") as m.PropertyFacetKind;
    else if (x.name === "Facet") v_Facet = x.leafText();
    else throw new CodecError(`ColumnFacet: unexpected element ${x.name}`);
  }
  return {
    $type: "ColumnFacet",
    Kind: rt.req(v_Kind, "ColumnFacet.Kind"),
    Facet: rt.req(v_Facet, "ColumnFacet.Facet"),
  };
}

function TableColumn_toJson(o: m.TableColumn): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Title)) j.Title = o.Title;
  if (rt.has(o.Description)) j.Description = o.Description;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  if (rt.has(o.PropertyKind)) j.PropertyKind = DataObjectReference_toJson(o.PropertyKind);
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  if (rt.has(o.SaturationFunction)) j.SaturationFunction = SaturationFunction_toJson(o.SaturationFunction);
  if (o.ArrayParts && o.ArrayParts.length) j.ArrayParts = o.ArrayParts.map((x) => DataArrayPart_toJson(x));
  if (rt.has(o.Distribution)) j.Distribution = Distribution_toJson(o.Distribution);
  if (o.Facet && o.Facet.length) j.Facet = o.Facet.map((x) => ColumnFacet_toJson(x));
  if (rt.has(o.ValueCountPerRow)) j.ValueCountPerRow = o.ValueCountPerRow;
  return j;
}

function TableColumn_fromJson(j0: unknown): m.TableColumn {
  const j = rt.jsonObject(j0, "TableColumn");
  return {
    $type: "TableColumn",
    Title: rt.has(j.Title) ? rt.jsonText(j.Title) : undefined,
    Description: rt.has(j.Description) ? rt.jsonText(j.Description) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    PropertyKind: rt.has(j.PropertyKind) ? DataObjectReference_fromJson(j.PropertyKind) : undefined,
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
    SaturationFunction: rt.has(j.SaturationFunction) ? SaturationFunction_fromJson(j.SaturationFunction) : undefined,
    ArrayParts: rt.has(j.ArrayParts) ? rt.jsonList(j.ArrayParts).map((x) => DataArrayPart_fromJson(x)) : [],
    Distribution: rt.has(j.Distribution) ? Distribution_fromJson(j.Distribution) : undefined,
    Facet: rt.has(j.Facet) ? rt.jsonList(j.Facet).map((x) => ColumnFacet_fromJson(x)) : [],
    ValueCountPerRow: rt.has(j.ValueCountPerRow) ? rt.jsonInteger(j.ValueCountPerRow) : undefined,
  };
}

function TableColumn_toXml(o: m.TableColumn, el: XmlElement): void {
  if (rt.has(o.Title)) { const x = o.Title; el.child(NAMESPACES.resqml, "Title").text = x; }
  if (rt.has(o.Description)) { const x = o.Description; el.child(NAMESPACES.resqml, "Description").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  if (rt.has(o.PropertyKind)) { const x = o.PropertyKind; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "PropertyKind")); }
  if (rt.has(o.Uom)) { const x = o.Uom; el.child(NAMESPACES.resqml, "Uom").text = x; }
  if (rt.has(o.SaturationFunction)) { const x = o.SaturationFunction; SaturationFunction_toXml(x, el.child(NAMESPACES.resqml, "SaturationFunction")); }
  for (const x of o.ArrayParts ?? []) DataArrayPart_toXml(x, el.child(NAMESPACES.resqml, "ArrayParts"));
  if (rt.has(o.Distribution)) { const x = o.Distribution; Distribution_toXml(x, el.child(NAMESPACES.resqml, "Distribution")); }
  for (const x of o.Facet ?? []) ColumnFacet_toXml(x, el.child(NAMESPACES.resqml, "Facet"));
  if (rt.has(o.ValueCountPerRow)) { const x = o.ValueCountPerRow; el.child(NAMESPACES.resqml, "ValueCountPerRow").text = rt.formatInteger(x); }
}

function TableColumn_fromXml(el: XmlElement): m.TableColumn {
  let v_Title: string | undefined;
  let v_Description: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_PropertyKind: m.DataObjectReference | undefined;
  let v_Uom: string | undefined;
  let v_SaturationFunction: m.SaturationFunction | undefined;
  const v_ArrayParts: m.DataArrayPart[] = [];
  let v_Distribution: m.Distribution | undefined;
  const v_Facet: m.ColumnFacet[] = [];
  let v_ValueCountPerRow: number | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Description") v_Description = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "PropertyKind") v_PropertyKind = DataObjectReference_fromXml(x);
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "SaturationFunction") v_SaturationFunction = SaturationFunction_fromXml(x);
    else if (x.name === "ArrayParts") v_ArrayParts.push(DataArrayPart_fromXml(x));
    else if (x.name === "Distribution") v_Distribution = Distribution_fromXml(x);
    else if (x.name === "Facet") v_Facet.push(ColumnFacet_fromXml(x));
    else if (x.name === "ValueCountPerRow") v_ValueCountPerRow = rt.parseInteger(x.leafText());
    else throw new CodecError(`TableColumn: unexpected element ${x.name}`);
  }
  return {
    $type: "TableColumn",
    Title: v_Title,
    Description: v_Description,
    Aliases: v_Aliases,
    PropertyKind: v_PropertyKind,
    Uom: v_Uom,
    SaturationFunction: v_SaturationFunction,
    ArrayParts: v_ArrayParts,
    Distribution: v_Distribution,
    Facet: v_Facet,
    ValueCountPerRow: v_ValueCountPerRow,
  };
}

function Table_toJson(o: m.Table): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "Table.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "Table.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "Table.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (rt.has(o.TableType)) j.TableType = o.TableType;
  if (o.KeyColumn && o.KeyColumn.length) j.KeyColumn = o.KeyColumn.map((x) => TableColumn_toJson(x));
  if (o.Column && o.Column.length) j.Column = o.Column.map((x) => TableColumn_toJson(x));
  if (rt.has(o.FluidCharacterization)) j.FluidCharacterization = DataObjectReference_toJson(o.FluidCharacterization);
  return j;
}

function Table_fromJson(j0: unknown): m.Table {
  const j = rt.jsonObject(j0, "Table");
  return {
    $type: "Table",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "Table")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "Table")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "Table")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    TableType: rt.has(j.TableType) ? rt.jsonEnum(j.TableType, E_TableType, "TableType") as m.TableType : undefined,
    KeyColumn: rt.has(j.KeyColumn) ? rt.jsonList(j.KeyColumn).map((x) => TableColumn_fromJson(x)) : [],
    Column: rt.has(j.Column) ? rt.jsonList(j.Column).map((x) => TableColumn_fromJson(x)) : [],
    FluidCharacterization: rt.has(j.FluidCharacterization) ? DataObjectReference_fromJson(j.FluidCharacterization) : undefined,
  };
}

function Table_toXml(o: m.Table, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "Table.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "Table.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "Table.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  if (rt.has(o.TableType)) { const x = o.TableType; el.child(NAMESPACES.resqml, "TableType").text = x; }
  for (const x of o.KeyColumn ?? []) TableColumn_toXml(x, el.child(NAMESPACES.resqml, "KeyColumn"));
  for (const x of o.Column ?? []) TableColumn_toXml(x, el.child(NAMESPACES.resqml, "Column"));
  if (rt.has(o.FluidCharacterization)) { const x = o.FluidCharacterization; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "FluidCharacterization")); }
}

function Table_fromXml(el: XmlElement): m.Table {
  const v_Uuid: string = rt.req(el.get("uuid"), "Table.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "Table.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_TableType: m.TableType | undefined;
  const v_KeyColumn: m.TableColumn[] = [];
  const v_Column: m.TableColumn[] = [];
  let v_FluidCharacterization: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "TableType") v_TableType = rt.textEnum(x.leafText(), E_TableType, "TableType") as m.TableType;
    else if (x.name === "KeyColumn") v_KeyColumn.push(TableColumn_fromXml(x));
    else if (x.name === "Column") v_Column.push(TableColumn_fromXml(x));
    else if (x.name === "FluidCharacterization") v_FluidCharacterization = DataObjectReference_fromXml(x);
    else throw new CodecError(`Table: unexpected element ${x.name}`);
  }
  return {
    $type: "Table",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "Table.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    TableType: v_TableType,
    KeyColumn: v_KeyColumn,
    Column: v_Column,
    FluidCharacterization: v_FluidCharacterization,
  };
}

function ExternalDataset_toJson(o: m.ExternalDataset): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ExternalDataset.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ExternalDataset.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ExternalDataset.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  j.Uri = rt.req(o.Uri, "ExternalDataset.Uri");
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  if (rt.has(o.MimeType)) j.MimeType = o.MimeType;
  if (rt.has(o.Checksum)) j.Checksum = o.Checksum;
  if (rt.has(o.ChecksumAlgorithm)) j.ChecksumAlgorithm = o.ChecksumAlgorithm;
  if (rt.has(o.SizeInBytes)) j.SizeInBytes = o.SizeInBytes;
  if (rt.has(o.DatasetId)) j.DatasetId = o.DatasetId;
  return j;
}

function ExternalDataset_fromJson(j0: unknown): m.ExternalDataset {
  const j = rt.jsonObject(j0, "ExternalDataset");
  return {
    $type: "ExternalDataset",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ExternalDataset")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ExternalDataset")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ExternalDataset")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Uri: rt.jsonText(rt.get(j, "Uri", "ExternalDataset")),
    Kind: rt.has(j.Kind) ? rt.jsonEnum(j.Kind, E_ExternalResourceKind, "ExternalResourceKind") as m.ExternalResourceKind : undefined,
    MimeType: rt.has(j.MimeType) ? rt.jsonText(j.MimeType) : undefined,
    Checksum: rt.has(j.Checksum) ? rt.jsonText(j.Checksum) : undefined,
    ChecksumAlgorithm: rt.has(j.ChecksumAlgorithm) ? rt.jsonText(j.ChecksumAlgorithm) : undefined,
    SizeInBytes: rt.has(j.SizeInBytes) ? rt.jsonInteger(j.SizeInBytes) : undefined,
    DatasetId: rt.has(j.DatasetId) ? rt.jsonText(j.DatasetId) : undefined,
  };
}

function ExternalDataset_toXml(o: m.ExternalDataset, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ExternalDataset.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ExternalDataset.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ExternalDataset.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  { const x = rt.req(o.Uri, "ExternalDataset.Uri"); el.child(NAMESPACES.resqml, "Uri").text = x; }
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.resqml, "Kind").text = x; }
  if (rt.has(o.MimeType)) { const x = o.MimeType; el.child(NAMESPACES.resqml, "MimeType").text = x; }
  if (rt.has(o.Checksum)) { const x = o.Checksum; el.child(NAMESPACES.resqml, "Checksum").text = x; }
  if (rt.has(o.ChecksumAlgorithm)) { const x = o.ChecksumAlgorithm; el.child(NAMESPACES.resqml, "ChecksumAlgorithm").text = x; }
  if (rt.has(o.SizeInBytes)) { const x = o.SizeInBytes; el.child(NAMESPACES.resqml, "SizeInBytes").text = rt.formatInteger(x); }
  if (rt.has(o.DatasetId)) { const x = o.DatasetId; el.child(NAMESPACES.resqml, "DatasetId").text = x; }
}

function ExternalDataset_fromXml(el: XmlElement): m.ExternalDataset {
  const v_Uuid: string = rt.req(el.get("uuid"), "ExternalDataset.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ExternalDataset.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_Uri: string | undefined;
  let v_Kind: m.ExternalResourceKind | undefined;
  let v_MimeType: string | undefined;
  let v_Checksum: string | undefined;
  let v_ChecksumAlgorithm: string | undefined;
  let v_SizeInBytes: number | undefined;
  let v_DatasetId: string | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Uri") v_Uri = x.leafText();
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_ExternalResourceKind, "ExternalResourceKind") as m.ExternalResourceKind;
    else if (x.name === "MimeType") v_MimeType = x.leafText();
    else if (x.name === "Checksum") v_Checksum = x.leafText();
    else if (x.name === "ChecksumAlgorithm") v_ChecksumAlgorithm = x.leafText();
    else if (x.name === "SizeInBytes") v_SizeInBytes = rt.parseInteger(x.leafText());
    else if (x.name === "DatasetId") v_DatasetId = x.leafText();
    else throw new CodecError(`ExternalDataset: unexpected element ${x.name}`);
  }
  return {
    $type: "ExternalDataset",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ExternalDataset.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Uri: rt.req(v_Uri, "ExternalDataset.Uri"),
    Kind: v_Kind,
    MimeType: v_MimeType,
    Checksum: v_Checksum,
    ChecksumAlgorithm: v_ChecksumAlgorithm,
    SizeInBytes: v_SizeInBytes,
    DatasetId: v_DatasetId,
  };
}

function Activity_toJson(o: m.Activity): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "Activity.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "Activity.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "Activity.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.Parent)) j.Parent = DataObjectReference_toJson(o.Parent);
  j.ActivityDescriptor = DataObjectReference_toJson(rt.req(o.ActivityDescriptor, "Activity.ActivityDescriptor"));
  if (o.Parameter && o.Parameter.length) j.Parameter = o.Parameter.map((x) => AbstractActivityParameter_toJson(x));
  return j;
}

function Activity_fromJson(j0: unknown): m.Activity {
  const j = rt.jsonObject(j0, "Activity");
  return {
    $type: "Activity",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "Activity")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "Activity")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "Activity")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Parent: rt.has(j.Parent) ? DataObjectReference_fromJson(j.Parent) : undefined,
    ActivityDescriptor: DataObjectReference_fromJson(rt.get(j, "ActivityDescriptor", "Activity")),
    Parameter: rt.has(j.Parameter) ? rt.jsonList(j.Parameter).map((x) => AbstractActivityParameter_fromJson(x)) : [],
  };
}

function Activity_toXml(o: m.Activity, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "Activity.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "Activity.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "Activity.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.Parent)) { const x = o.Parent; DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "Parent")); }
  { const x = rt.req(o.ActivityDescriptor, "Activity.ActivityDescriptor"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "ActivityDescriptor")); }
  for (const x of o.Parameter ?? []) AbstractActivityParameter_toXml(x, el.child(NAMESPACES.eml, "Parameter"));
}

function Activity_fromXml(el: XmlElement): m.Activity {
  const v_Uuid: string = rt.req(el.get("uuid"), "Activity.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "Activity.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_Parent: m.DataObjectReference | undefined;
  let v_ActivityDescriptor: m.DataObjectReference | undefined;
  const v_Parameter: m.AbstractActivityParameter[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Parent") v_Parent = DataObjectReference_fromXml(x);
    else if (x.name === "ActivityDescriptor") v_ActivityDescriptor = DataObjectReference_fromXml(x);
    else if (x.name === "Parameter") v_Parameter.push(AbstractActivityParameter_fromXml(x));
    else throw new CodecError(`Activity: unexpected element ${x.name}`);
  }
  return {
    $type: "Activity",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "Activity.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Parent: v_Parent,
    ActivityDescriptor: rt.req(v_ActivityDescriptor, "Activity.ActivityDescriptor"),
    Parameter: v_Parameter,
  };
}

function ActivityTemplate_toJson(o: m.ActivityTemplate): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ActivityTemplate.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ActivityTemplate.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ActivityTemplate.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (o.Parameter && o.Parameter.length) j.Parameter = o.Parameter.map((x) => ParameterTemplate_toJson(x));
  return j;
}

function ActivityTemplate_fromJson(j0: unknown): m.ActivityTemplate {
  const j = rt.jsonObject(j0, "ActivityTemplate");
  return {
    $type: "ActivityTemplate",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ActivityTemplate")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ActivityTemplate")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ActivityTemplate")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Parameter: rt.has(j.Parameter) ? rt.jsonList(j.Parameter).map((x) => ParameterTemplate_fromJson(x)) : [],
  };
}

function ActivityTemplate_toXml(o: m.ActivityTemplate, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ActivityTemplate.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ActivityTemplate.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ActivityTemplate.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  for (const x of o.Parameter ?? []) ParameterTemplate_toXml(x, el.child(NAMESPACES.eml, "Parameter"));
}

function ActivityTemplate_fromXml(el: XmlElement): m.ActivityTemplate {
  const v_Uuid: string = rt.req(el.get("uuid"), "ActivityTemplate.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ActivityTemplate.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  const v_Parameter: m.ParameterTemplate[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Parameter") v_Parameter.push(ParameterTemplate_fromXml(x));
    else throw new CodecError(`ActivityTemplate: unexpected element ${x.name}`);
  }
  return {
    $type: "ActivityTemplate",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ActivityTemplate.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Parameter: v_Parameter,
  };
}

function AuthorityQualifiedName_toJson(o: m.AuthorityQualifiedName): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Authority = rt.req(o.Authority, "AuthorityQualifiedName.Authority");
  if (rt.has(o.Code)) j.Code = o.Code;
  j.Value = rt.req(o.Value, "AuthorityQualifiedName.Value");
  return j;
}

function AuthorityQualifiedName_fromJson(j0: unknown): m.AuthorityQualifiedName {
  const j = rt.jsonObject(j0, "AuthorityQualifiedName");
  return {
    $type: "AuthorityQualifiedName",
    Authority: rt.jsonText(rt.get(j, "Authority", "AuthorityQualifiedName")),
    Code: rt.has(j.Code) ? rt.jsonText(j.Code) : undefined,
    Value: rt.jsonText(rt.get(j, "Value", "AuthorityQualifiedName")),
  };
}

function AuthorityQualifiedName_toXml(o: m.AuthorityQualifiedName, el: XmlElement): void {
  el.set("authority", rt.req(o.Authority, "AuthorityQualifiedName.Authority"));
  if (rt.has(o.Code)) el.set("code", o.Code);
  el.text = rt.req(o.Value, "AuthorityQualifiedName.Value");
}

function AuthorityQualifiedName_fromXml(el: XmlElement): m.AuthorityQualifiedName {
  const v_Authority: string = rt.req(el.get("authority"), "AuthorityQualifiedName.authority");
  const a_Code = el.get("code");
  const v_Code: string | undefined = a_Code !== null ? a_Code : undefined;
  const v_Value: string = el.leafText();
  return {
    $type: "AuthorityQualifiedName",
    Authority: v_Authority,
    Code: v_Code,
    Value: v_Value,
  };
}

function BooleanArrayFromIndexArray_toJson(o: m.BooleanArrayFromIndexArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => BooleanArrayStatistics_toJson(x));
  j.Count = rt.req(o.Count, "BooleanArrayFromIndexArray.Count");
  j.Indices = AbstractIntegerArray_toJson(rt.req(o.Indices, "BooleanArrayFromIndexArray.Indices"));
  j.IndexIsTrue = rt.req(o.IndexIsTrue, "BooleanArrayFromIndexArray.IndexIsTrue");
  j.CountPerValue = rt.req(o.CountPerValue, "BooleanArrayFromIndexArray.CountPerValue");
  return j;
}

function BooleanArrayFromIndexArray_fromJson(j0: unknown): m.BooleanArrayFromIndexArray {
  const j = rt.jsonObject(j0, "BooleanArrayFromIndexArray");
  return {
    $type: "BooleanArrayFromIndexArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => BooleanArrayStatistics_fromJson(x)) : [],
    Count: rt.jsonInteger(rt.get(j, "Count", "BooleanArrayFromIndexArray")),
    Indices: AbstractIntegerArray_fromJson(rt.get(j, "Indices", "BooleanArrayFromIndexArray")),
    IndexIsTrue: rt.jsonBoolean(rt.get(j, "IndexIsTrue", "BooleanArrayFromIndexArray")),
    CountPerValue: rt.jsonInteger(rt.get(j, "CountPerValue", "BooleanArrayFromIndexArray")),
  };
}

function BooleanArrayFromIndexArray_toXml(o: m.BooleanArrayFromIndexArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) BooleanArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.Count, "BooleanArrayFromIndexArray.Count"); el.child(NAMESPACES.eml, "Count").text = rt.formatInteger(x); }
  { const x = rt.req(o.Indices, "BooleanArrayFromIndexArray.Indices"); AbstractIntegerArray_toXml(x, el.child(NAMESPACES.eml, "Indices")); }
  { const x = rt.req(o.IndexIsTrue, "BooleanArrayFromIndexArray.IndexIsTrue"); el.child(NAMESPACES.eml, "IndexIsTrue").text = rt.formatBoolean(x); }
  { const x = rt.req(o.CountPerValue, "BooleanArrayFromIndexArray.CountPerValue"); el.child(NAMESPACES.eml, "CountPerValue").text = rt.formatInteger(x); }
}

function BooleanArrayFromIndexArray_fromXml(el: XmlElement): m.BooleanArrayFromIndexArray {
  const v_Statistics: m.BooleanArrayStatistics[] = [];
  let v_Count: number | undefined;
  let v_Indices: m.AbstractIntegerArray | undefined;
  let v_IndexIsTrue: boolean | undefined;
  let v_CountPerValue: number | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(BooleanArrayStatistics_fromXml(x));
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else if (x.name === "Indices") v_Indices = AbstractIntegerArray_fromXml(x);
    else if (x.name === "IndexIsTrue") v_IndexIsTrue = rt.parseBoolean(x.leafText());
    else if (x.name === "CountPerValue") v_CountPerValue = rt.parseInteger(x.leafText());
    else throw new CodecError(`BooleanArrayFromIndexArray: unexpected element ${x.name}`);
  }
  return {
    $type: "BooleanArrayFromIndexArray",
    Statistics: v_Statistics,
    Count: rt.req(v_Count, "BooleanArrayFromIndexArray.Count"),
    Indices: rt.req(v_Indices, "BooleanArrayFromIndexArray.Indices"),
    IndexIsTrue: rt.req(v_IndexIsTrue, "BooleanArrayFromIndexArray.IndexIsTrue"),
    CountPerValue: rt.req(v_CountPerValue, "BooleanArrayFromIndexArray.CountPerValue"),
  };
}

function BooleanArrayStatistics_toJson(o: m.BooleanArrayStatistics): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.ModePercentage)) j.ModePercentage = o.ModePercentage;
  if (rt.has(o.ValuesMode)) j.ValuesMode = o.ValuesMode;
  return j;
}

function BooleanArrayStatistics_fromJson(j0: unknown): m.BooleanArrayStatistics {
  const j = rt.jsonObject(j0, "BooleanArrayStatistics");
  return {
    $type: "BooleanArrayStatistics",
    ModePercentage: rt.has(j.ModePercentage) ? rt.jsonDouble(j.ModePercentage) : undefined,
    ValuesMode: rt.has(j.ValuesMode) ? rt.jsonBoolean(j.ValuesMode) : undefined,
  };
}

function BooleanArrayStatistics_toXml(o: m.BooleanArrayStatistics, el: XmlElement): void {
  if (rt.has(o.ModePercentage)) { const x = o.ModePercentage; el.child(NAMESPACES.eml, "ModePercentage").text = rt.formatDouble(x); }
  if (rt.has(o.ValuesMode)) { const x = o.ValuesMode; el.child(NAMESPACES.eml, "ValuesMode").text = rt.formatBoolean(x); }
}

function BooleanArrayStatistics_fromXml(el: XmlElement): m.BooleanArrayStatistics {
  let v_ModePercentage: number | undefined;
  let v_ValuesMode: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "ModePercentage") v_ModePercentage = rt.parseDouble(x.leafText());
    else if (x.name === "ValuesMode") v_ValuesMode = rt.parseBoolean(x.leafText());
    else throw new CodecError(`BooleanArrayStatistics: unexpected element ${x.name}`);
  }
  return {
    $type: "BooleanArrayStatistics",
    ModePercentage: v_ModePercentage,
    ValuesMode: v_ValuesMode,
  };
}

function BooleanConstantArray_toJson(o: m.BooleanConstantArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => BooleanArrayStatistics_toJson(x));
  j.Value = rt.req(o.Value, "BooleanConstantArray.Value");
  j.Count = rt.req(o.Count, "BooleanConstantArray.Count");
  return j;
}

function BooleanConstantArray_fromJson(j0: unknown): m.BooleanConstantArray {
  const j = rt.jsonObject(j0, "BooleanConstantArray");
  return {
    $type: "BooleanConstantArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => BooleanArrayStatistics_fromJson(x)) : [],
    Value: rt.jsonBoolean(rt.get(j, "Value", "BooleanConstantArray")),
    Count: rt.jsonInteger(rt.get(j, "Count", "BooleanConstantArray")),
  };
}

function BooleanConstantArray_toXml(o: m.BooleanConstantArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) BooleanArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.Value, "BooleanConstantArray.Value"); el.child(NAMESPACES.eml, "Value").text = rt.formatBoolean(x); }
  { const x = rt.req(o.Count, "BooleanConstantArray.Count"); el.child(NAMESPACES.eml, "Count").text = rt.formatInteger(x); }
}

function BooleanConstantArray_fromXml(el: XmlElement): m.BooleanConstantArray {
  const v_Statistics: m.BooleanArrayStatistics[] = [];
  let v_Value: boolean | undefined;
  let v_Count: number | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(BooleanArrayStatistics_fromXml(x));
    else if (x.name === "Value") v_Value = rt.parseBoolean(x.leafText());
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else throw new CodecError(`BooleanConstantArray: unexpected element ${x.name}`);
  }
  return {
    $type: "BooleanConstantArray",
    Statistics: v_Statistics,
    Value: rt.req(v_Value, "BooleanConstantArray.Value"),
    Count: rt.req(v_Count, "BooleanConstantArray.Count"),
  };
}

function BooleanExternalArray_toJson(o: m.BooleanExternalArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => BooleanArrayStatistics_toJson(x));
  j.CountPerValue = rt.req(o.CountPerValue, "BooleanExternalArray.CountPerValue");
  j.Values = ExternalDataArray_toJson(rt.req(o.Values, "BooleanExternalArray.Values"));
  return j;
}

function BooleanExternalArray_fromJson(j0: unknown): m.BooleanExternalArray {
  const j = rt.jsonObject(j0, "BooleanExternalArray");
  return {
    $type: "BooleanExternalArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => BooleanArrayStatistics_fromJson(x)) : [],
    CountPerValue: rt.jsonInteger(rt.get(j, "CountPerValue", "BooleanExternalArray")),
    Values: ExternalDataArray_fromJson(rt.get(j, "Values", "BooleanExternalArray")),
  };
}

function BooleanExternalArray_toXml(o: m.BooleanExternalArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) BooleanArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.CountPerValue, "BooleanExternalArray.CountPerValue"); el.child(NAMESPACES.eml, "CountPerValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.Values, "BooleanExternalArray.Values"); ExternalDataArray_toXml(x, el.child(NAMESPACES.eml, "Values")); }
}

function BooleanExternalArray_fromXml(el: XmlElement): m.BooleanExternalArray {
  const v_Statistics: m.BooleanArrayStatistics[] = [];
  let v_CountPerValue: number | undefined;
  let v_Values: m.ExternalDataArray | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(BooleanArrayStatistics_fromXml(x));
    else if (x.name === "CountPerValue") v_CountPerValue = rt.parseInteger(x.leafText());
    else if (x.name === "Values") v_Values = ExternalDataArray_fromXml(x);
    else throw new CodecError(`BooleanExternalArray: unexpected element ${x.name}`);
  }
  return {
    $type: "BooleanExternalArray",
    Statistics: v_Statistics,
    CountPerValue: rt.req(v_CountPerValue, "BooleanExternalArray.CountPerValue"),
    Values: rt.req(v_Values, "BooleanExternalArray.Values"),
  };
}

function BooleanXmlArray_toJson(o: m.BooleanXmlArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => BooleanArrayStatistics_toJson(x));
  j.CountPerValue = rt.req(o.CountPerValue, "BooleanXmlArray.CountPerValue");
  j.Values = rt.req(o.Values, "BooleanXmlArray.Values");
  return j;
}

function BooleanXmlArray_fromJson(j0: unknown): m.BooleanXmlArray {
  const j = rt.jsonObject(j0, "BooleanXmlArray");
  return {
    $type: "BooleanXmlArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => BooleanArrayStatistics_fromJson(x)) : [],
    CountPerValue: rt.jsonInteger(rt.get(j, "CountPerValue", "BooleanXmlArray")),
    Values: rt.jsonText(rt.get(j, "Values", "BooleanXmlArray")),
  };
}

function BooleanXmlArray_toXml(o: m.BooleanXmlArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) BooleanArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.CountPerValue, "BooleanXmlArray.CountPerValue"); el.child(NAMESPACES.eml, "CountPerValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.Values, "BooleanXmlArray.Values"); el.child(NAMESPACES.eml, "Values").text = x; }
}

function BooleanXmlArray_fromXml(el: XmlElement): m.BooleanXmlArray {
  const v_Statistics: m.BooleanArrayStatistics[] = [];
  let v_CountPerValue: number | undefined;
  let v_Values: string | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(BooleanArrayStatistics_fromXml(x));
    else if (x.name === "CountPerValue") v_CountPerValue = rt.parseInteger(x.leafText());
    else if (x.name === "Values") v_Values = x.leafText();
    else throw new CodecError(`BooleanXmlArray: unexpected element ${x.name}`);
  }
  return {
    $type: "BooleanXmlArray",
    Statistics: v_Statistics,
    CountPerValue: rt.req(v_CountPerValue, "BooleanXmlArray.CountPerValue"),
    Values: rt.req(v_Values, "BooleanXmlArray.Values"),
  };
}

function Citation_toJson(o: m.Citation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "Citation.Title");
  j.Originator = rt.req(o.Originator, "Citation.Originator");
  j.Creation = rt.req(o.Creation, "Citation.Creation");
  j.Format = rt.req(o.Format, "Citation.Format");
  if (rt.has(o.Editor)) j.Editor = o.Editor;
  if (rt.has(o.LastUpdate)) j.LastUpdate = o.LastUpdate;
  if (rt.has(o.Description)) j.Description = o.Description;
  if (o.EditorHistory && o.EditorHistory.length) j.EditorHistory = o.EditorHistory.map((x) => x);
  if (rt.has(o.DescriptiveKeywords)) j.DescriptiveKeywords = o.DescriptiveKeywords;
  return j;
}

function Citation_fromJson(j0: unknown): m.Citation {
  const j = rt.jsonObject(j0, "Citation");
  return {
    $type: "Citation",
    Title: rt.jsonText(rt.get(j, "Title", "Citation")),
    Originator: rt.jsonText(rt.get(j, "Originator", "Citation")),
    Creation: rt.jsonText(rt.get(j, "Creation", "Citation")),
    Format: rt.jsonText(rt.get(j, "Format", "Citation")),
    Editor: rt.has(j.Editor) ? rt.jsonText(j.Editor) : undefined,
    LastUpdate: rt.has(j.LastUpdate) ? rt.jsonText(j.LastUpdate) : undefined,
    Description: rt.has(j.Description) ? rt.jsonText(j.Description) : undefined,
    EditorHistory: rt.has(j.EditorHistory) ? rt.jsonList(j.EditorHistory).map((x) => rt.jsonText(x)) : [],
    DescriptiveKeywords: rt.has(j.DescriptiveKeywords) ? rt.jsonText(j.DescriptiveKeywords) : undefined,
  };
}

function Citation_toXml(o: m.Citation, el: XmlElement): void {
  { const x = rt.req(o.Title, "Citation.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  { const x = rt.req(o.Originator, "Citation.Originator"); el.child(NAMESPACES.eml, "Originator").text = x; }
  { const x = rt.req(o.Creation, "Citation.Creation"); el.child(NAMESPACES.eml, "Creation").text = x; }
  { const x = rt.req(o.Format, "Citation.Format"); el.child(NAMESPACES.eml, "Format").text = x; }
  if (rt.has(o.Editor)) { const x = o.Editor; el.child(NAMESPACES.eml, "Editor").text = x; }
  if (rt.has(o.LastUpdate)) { const x = o.LastUpdate; el.child(NAMESPACES.eml, "LastUpdate").text = x; }
  if (rt.has(o.Description)) { const x = o.Description; el.child(NAMESPACES.eml, "Description").text = x; }
  for (const x of o.EditorHistory ?? []) el.child(NAMESPACES.eml, "EditorHistory").text = x;
  if (rt.has(o.DescriptiveKeywords)) { const x = o.DescriptiveKeywords; el.child(NAMESPACES.eml, "DescriptiveKeywords").text = x; }
}

function Citation_fromXml(el: XmlElement): m.Citation {
  let v_Title: string | undefined;
  let v_Originator: string | undefined;
  let v_Creation: string | undefined;
  let v_Format: string | undefined;
  let v_Editor: string | undefined;
  let v_LastUpdate: string | undefined;
  let v_Description: string | undefined;
  const v_EditorHistory: string[] = [];
  let v_DescriptiveKeywords: string | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Originator") v_Originator = x.leafText();
    else if (x.name === "Creation") v_Creation = x.leafText();
    else if (x.name === "Format") v_Format = x.leafText();
    else if (x.name === "Editor") v_Editor = x.leafText();
    else if (x.name === "LastUpdate") v_LastUpdate = x.leafText();
    else if (x.name === "Description") v_Description = x.leafText();
    else if (x.name === "EditorHistory") v_EditorHistory.push(x.leafText());
    else if (x.name === "DescriptiveKeywords") v_DescriptiveKeywords = x.leafText();
    else throw new CodecError(`Citation: unexpected element ${x.name}`);
  }
  return {
    $type: "Citation",
    Title: rt.req(v_Title, "Citation.Title"),
    Originator: rt.req(v_Originator, "Citation.Originator"),
    Creation: rt.req(v_Creation, "Citation.Creation"),
    Format: rt.req(v_Format, "Citation.Format"),
    Editor: v_Editor,
    LastUpdate: v_LastUpdate,
    Description: v_Description,
    EditorHistory: v_EditorHistory,
    DescriptiveKeywords: v_DescriptiveKeywords,
  };
}

function CollectionsToDataobjectsAssociationSet_toJson(o: m.CollectionsToDataobjectsAssociationSet): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "CollectionsToDataobjectsAssociationSet.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "CollectionsToDataobjectsAssociationSet.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "CollectionsToDataobjectsAssociationSet.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (o.SingleCollectionAssociation && o.SingleCollectionAssociation.length) j.SingleCollectionAssociation = o.SingleCollectionAssociation.map((x) => SingleCollectionAssociation_toJson(x));
  return j;
}

function CollectionsToDataobjectsAssociationSet_fromJson(j0: unknown): m.CollectionsToDataobjectsAssociationSet {
  const j = rt.jsonObject(j0, "CollectionsToDataobjectsAssociationSet");
  return {
    $type: "CollectionsToDataobjectsAssociationSet",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "CollectionsToDataobjectsAssociationSet")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "CollectionsToDataobjectsAssociationSet")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "CollectionsToDataobjectsAssociationSet")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    SingleCollectionAssociation: rt.has(j.SingleCollectionAssociation) ? rt.jsonList(j.SingleCollectionAssociation).map((x) => SingleCollectionAssociation_fromJson(x)) : [],
  };
}

function CollectionsToDataobjectsAssociationSet_toXml(o: m.CollectionsToDataobjectsAssociationSet, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "CollectionsToDataobjectsAssociationSet.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "CollectionsToDataobjectsAssociationSet.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "CollectionsToDataobjectsAssociationSet.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  for (const x of o.SingleCollectionAssociation ?? []) SingleCollectionAssociation_toXml(x, el.child(NAMESPACES.eml, "SingleCollectionAssociation"));
}

function CollectionsToDataobjectsAssociationSet_fromXml(el: XmlElement): m.CollectionsToDataobjectsAssociationSet {
  const v_Uuid: string = rt.req(el.get("uuid"), "CollectionsToDataobjectsAssociationSet.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "CollectionsToDataobjectsAssociationSet.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  const v_SingleCollectionAssociation: m.SingleCollectionAssociation[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "SingleCollectionAssociation") v_SingleCollectionAssociation.push(SingleCollectionAssociation_fromXml(x));
    else throw new CodecError(`CollectionsToDataobjectsAssociationSet: unexpected element ${x.name}`);
  }
  return {
    $type: "CollectionsToDataobjectsAssociationSet",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "CollectionsToDataobjectsAssociationSet.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    SingleCollectionAssociation: v_SingleCollectionAssociation,
  };
}

function CustomData_toJson(o: m.CustomData): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Any) Object.assign(j, rt.openMembers(o.Any));
  return j;
}

function CustomData_fromJson(j0: unknown): m.CustomData {
  const j = rt.jsonObject(j0, "CustomData");
  return {
    $type: "CustomData",
    Any: rt.openMembers(j),
  };
}

function CustomData_toXml(o: m.CustomData, el: XmlElement): void {
  if (o.Any) rt.openFromJson(el, o.Any);
}

function CustomData_fromXml(el: XmlElement): m.CustomData {
  const v_Any: Record<string, unknown> = {};
  for (const x of el.children) {
    rt.openAdd(v_Any, x);
  }
  return {
    $type: "CustomData",
    Any: v_Any,
  };
}

function DataObjectParameter_toJson(o: m.DataObjectParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "DataObjectParameter.Title");
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Selection)) j.Selection = o.Selection;
  j.IsUncertain = rt.req(o.IsUncertain, "DataObjectParameter.IsUncertain");
  if (o.Key && o.Key.length) j.Key = o.Key.map((x) => AbstractParameterKey_toJson(x));
  j.DataObject = DataObjectReference_toJson(rt.req(o.DataObject, "DataObjectParameter.DataObject"));
  return j;
}

function DataObjectParameter_fromJson(j0: unknown): m.DataObjectParameter {
  const j = rt.jsonObject(j0, "DataObjectParameter");
  return {
    $type: "DataObjectParameter",
    Title: rt.jsonText(rt.get(j, "Title", "DataObjectParameter")),
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Selection: rt.has(j.Selection) ? rt.jsonText(j.Selection) : undefined,
    IsUncertain: rt.jsonBoolean(rt.get(j, "IsUncertain", "DataObjectParameter")),
    Key: rt.has(j.Key) ? rt.jsonList(j.Key).map((x) => AbstractParameterKey_fromJson(x)) : [],
    DataObject: DataObjectReference_fromJson(rt.get(j, "DataObject", "DataObjectParameter")),
  };
}

function DataObjectParameter_toXml(o: m.DataObjectParameter, el: XmlElement): void {
  { const x = rt.req(o.Title, "DataObjectParameter.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Selection)) { const x = o.Selection; el.child(NAMESPACES.eml, "Selection").text = x; }
  { const x = rt.req(o.IsUncertain, "DataObjectParameter.IsUncertain"); el.child(NAMESPACES.eml, "IsUncertain").text = rt.formatBoolean(x); }
  for (const x of o.Key ?? []) AbstractParameterKey_toXml(x, el.child(NAMESPACES.eml, "Key"));
  { const x = rt.req(o.DataObject, "DataObjectParameter.DataObject"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "DataObject")); }
}

function DataObjectParameter_fromXml(el: XmlElement): m.DataObjectParameter {
  let v_Title: string | undefined;
  let v_Index: number | undefined;
  let v_Selection: string | undefined;
  let v_IsUncertain: boolean | undefined;
  const v_Key: m.AbstractParameterKey[] = [];
  let v_DataObject: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Selection") v_Selection = x.leafText();
    else if (x.name === "IsUncertain") v_IsUncertain = rt.parseBoolean(x.leafText());
    else if (x.name === "Key") v_Key.push(AbstractParameterKey_fromXml(x));
    else if (x.name === "DataObject") v_DataObject = DataObjectReference_fromXml(x);
    else throw new CodecError(`DataObjectParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "DataObjectParameter",
    Title: rt.req(v_Title, "DataObjectParameter.Title"),
    Index: v_Index,
    Selection: v_Selection,
    IsUncertain: rt.req(v_IsUncertain, "DataObjectParameter.IsUncertain"),
    Key: v_Key,
    DataObject: rt.req(v_DataObject, "DataObjectParameter.DataObject"),
  };
}

function DataObjectReference_toJson(o: m.DataObjectReference): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "DataObjectReference.Uuid");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  j.QualifiedType = rt.req(o.QualifiedType, "DataObjectReference.QualifiedType");
  j.Title = rt.req(o.Title, "DataObjectReference.Title");
  if (rt.has(o.EnergisticsUri)) j.EnergisticsUri = o.EnergisticsUri;
  if (o.LocatorUrl && o.LocatorUrl.length) j.LocatorUrl = o.LocatorUrl.map((x) => x);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  return j;
}

function DataObjectReference_fromJson(j0: unknown): m.DataObjectReference {
  const j = rt.jsonObject(j0, "DataObjectReference");
  return {
    $type: "DataObjectReference",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "DataObjectReference")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    QualifiedType: rt.jsonText(rt.get(j, "QualifiedType", "DataObjectReference")),
    Title: rt.jsonText(rt.get(j, "Title", "DataObjectReference")),
    EnergisticsUri: rt.has(j.EnergisticsUri) ? rt.jsonText(j.EnergisticsUri) : undefined,
    LocatorUrl: rt.has(j.LocatorUrl) ? rt.jsonList(j.LocatorUrl).map((x) => rt.jsonText(x)) : [],
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
  };
}

function DataObjectReference_toXml(o: m.DataObjectReference, el: XmlElement): void {
  { const x = rt.req(o.Uuid, "DataObjectReference.Uuid"); el.child(NAMESPACES.eml, "Uuid").text = x; }
  if (rt.has(o.ObjectVersion)) { const x = o.ObjectVersion; el.child(NAMESPACES.eml, "ObjectVersion").text = x; }
  { const x = rt.req(o.QualifiedType, "DataObjectReference.QualifiedType"); el.child(NAMESPACES.eml, "QualifiedType").text = x; }
  { const x = rt.req(o.Title, "DataObjectReference.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.EnergisticsUri)) { const x = o.EnergisticsUri; el.child(NAMESPACES.eml, "EnergisticsUri").text = x; }
  for (const x of o.LocatorUrl ?? []) el.child(NAMESPACES.eml, "LocatorUrl").text = x;
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
}

function DataObjectReference_fromXml(el: XmlElement): m.DataObjectReference {
  let v_Uuid: string | undefined;
  let v_ObjectVersion: string | undefined;
  let v_QualifiedType: string | undefined;
  let v_Title: string | undefined;
  let v_EnergisticsUri: string | undefined;
  const v_LocatorUrl: string[] = [];
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  for (const x of el.children) {
    if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "ObjectVersion") v_ObjectVersion = x.leafText();
    else if (x.name === "QualifiedType") v_QualifiedType = x.leafText();
    else if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "EnergisticsUri") v_EnergisticsUri = x.leafText();
    else if (x.name === "LocatorUrl") v_LocatorUrl.push(x.leafText());
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else throw new CodecError(`DataObjectReference: unexpected element ${x.name}`);
  }
  return {
    $type: "DataObjectReference",
    Uuid: rt.req(v_Uuid, "DataObjectReference.Uuid"),
    ObjectVersion: v_ObjectVersion,
    QualifiedType: rt.req(v_QualifiedType, "DataObjectReference.QualifiedType"),
    Title: rt.req(v_Title, "DataObjectReference.Title"),
    EnergisticsUri: v_EnergisticsUri,
    LocatorUrl: v_LocatorUrl,
    ExtensionNameValue: v_ExtensionNameValue,
  };
}

function DataobjectCollection_toJson(o: m.DataobjectCollection): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "DataobjectCollection.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "DataobjectCollection.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "DataobjectCollection.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.Kind)) j.Kind = o.Kind;
  if (rt.has(o.HomogeneousDatatype)) j.HomogeneousDatatype = o.HomogeneousDatatype;
  return j;
}

function DataobjectCollection_fromJson(j0: unknown): m.DataobjectCollection {
  const j = rt.jsonObject(j0, "DataobjectCollection");
  return {
    $type: "DataobjectCollection",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "DataobjectCollection")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "DataobjectCollection")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "DataobjectCollection")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Kind: rt.has(j.Kind) ? rt.jsonText(j.Kind) : undefined,
    HomogeneousDatatype: rt.has(j.HomogeneousDatatype) ? rt.jsonBoolean(j.HomogeneousDatatype) : undefined,
  };
}

function DataobjectCollection_toXml(o: m.DataobjectCollection, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "DataobjectCollection.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "DataobjectCollection.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "DataobjectCollection.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.Kind)) { const x = o.Kind; el.child(NAMESPACES.eml, "Kind").text = x; }
  if (rt.has(o.HomogeneousDatatype)) { const x = o.HomogeneousDatatype; el.child(NAMESPACES.eml, "HomogeneousDatatype").text = rt.formatBoolean(x); }
}

function DataobjectCollection_fromXml(el: XmlElement): m.DataobjectCollection {
  const v_Uuid: string = rt.req(el.get("uuid"), "DataobjectCollection.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "DataobjectCollection.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_Kind: string | undefined;
  let v_HomogeneousDatatype: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Kind") v_Kind = x.leafText();
    else if (x.name === "HomogeneousDatatype") v_HomogeneousDatatype = rt.parseBoolean(x.leafText());
    else throw new CodecError(`DataobjectCollection: unexpected element ${x.name}`);
  }
  return {
    $type: "DataobjectCollection",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "DataobjectCollection.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Kind: v_Kind,
    HomogeneousDatatype: v_HomogeneousDatatype,
  };
}

function DoubleParameterKey_toJson(o: m.DoubleParameterKey): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Value = rt.req(o.Value, "DoubleParameterKey.Value");
  j.Uom = rt.req(o.Uom, "DoubleParameterKey.Uom");
  if (rt.has(o.CustomUnitDictionary)) j.CustomUnitDictionary = DataObjectReference_toJson(o.CustomUnitDictionary);
  return j;
}

function DoubleParameterKey_fromJson(j0: unknown): m.DoubleParameterKey {
  const j = rt.jsonObject(j0, "DoubleParameterKey");
  return {
    $type: "DoubleParameterKey",
    Value: rt.jsonDouble(rt.get(j, "Value", "DoubleParameterKey")),
    Uom: rt.jsonText(rt.get(j, "Uom", "DoubleParameterKey")),
    CustomUnitDictionary: rt.has(j.CustomUnitDictionary) ? DataObjectReference_fromJson(j.CustomUnitDictionary) : undefined,
  };
}

function DoubleParameterKey_toXml(o: m.DoubleParameterKey, el: XmlElement): void {
  { const x = rt.req(o.Value, "DoubleParameterKey.Value"); el.child(NAMESPACES.eml, "Value").text = rt.formatDouble(x); }
  { const x = rt.req(o.Uom, "DoubleParameterKey.Uom"); el.child(NAMESPACES.eml, "Uom").text = x; }
  if (rt.has(o.CustomUnitDictionary)) { const x = o.CustomUnitDictionary; DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "CustomUnitDictionary")); }
}

function DoubleParameterKey_fromXml(el: XmlElement): m.DoubleParameterKey {
  let v_Value: number | undefined;
  let v_Uom: string | undefined;
  let v_CustomUnitDictionary: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Value") v_Value = rt.parseDouble(x.leafText());
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "CustomUnitDictionary") v_CustomUnitDictionary = DataObjectReference_fromXml(x);
    else throw new CodecError(`DoubleParameterKey: unexpected element ${x.name}`);
  }
  return {
    $type: "DoubleParameterKey",
    Value: rt.req(v_Value, "DoubleParameterKey.Value"),
    Uom: rt.req(v_Uom, "DoubleParameterKey.Uom"),
    CustomUnitDictionary: v_CustomUnitDictionary,
  };
}

function DoubleQuantityParameter_toJson(o: m.DoubleQuantityParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "DoubleQuantityParameter.Title");
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Selection)) j.Selection = o.Selection;
  j.IsUncertain = rt.req(o.IsUncertain, "DoubleQuantityParameter.IsUncertain");
  if (o.Key && o.Key.length) j.Key = o.Key.map((x) => AbstractParameterKey_toJson(x));
  j.Value = rt.req(o.Value, "DoubleQuantityParameter.Value");
  j.Uom = rt.req(o.Uom, "DoubleQuantityParameter.Uom");
  if (rt.has(o.CustomUnitDictionary)) j.CustomUnitDictionary = DataObjectReference_toJson(o.CustomUnitDictionary);
  return j;
}

function DoubleQuantityParameter_fromJson(j0: unknown): m.DoubleQuantityParameter {
  const j = rt.jsonObject(j0, "DoubleQuantityParameter");
  return {
    $type: "DoubleQuantityParameter",
    Title: rt.jsonText(rt.get(j, "Title", "DoubleQuantityParameter")),
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Selection: rt.has(j.Selection) ? rt.jsonText(j.Selection) : undefined,
    IsUncertain: rt.jsonBoolean(rt.get(j, "IsUncertain", "DoubleQuantityParameter")),
    Key: rt.has(j.Key) ? rt.jsonList(j.Key).map((x) => AbstractParameterKey_fromJson(x)) : [],
    Value: rt.jsonDouble(rt.get(j, "Value", "DoubleQuantityParameter")),
    Uom: rt.jsonText(rt.get(j, "Uom", "DoubleQuantityParameter")),
    CustomUnitDictionary: rt.has(j.CustomUnitDictionary) ? DataObjectReference_fromJson(j.CustomUnitDictionary) : undefined,
  };
}

function DoubleQuantityParameter_toXml(o: m.DoubleQuantityParameter, el: XmlElement): void {
  { const x = rt.req(o.Title, "DoubleQuantityParameter.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Selection)) { const x = o.Selection; el.child(NAMESPACES.eml, "Selection").text = x; }
  { const x = rt.req(o.IsUncertain, "DoubleQuantityParameter.IsUncertain"); el.child(NAMESPACES.eml, "IsUncertain").text = rt.formatBoolean(x); }
  for (const x of o.Key ?? []) AbstractParameterKey_toXml(x, el.child(NAMESPACES.eml, "Key"));
  { const x = rt.req(o.Value, "DoubleQuantityParameter.Value"); el.child(NAMESPACES.eml, "Value").text = rt.formatDouble(x); }
  { const x = rt.req(o.Uom, "DoubleQuantityParameter.Uom"); el.child(NAMESPACES.eml, "Uom").text = x; }
  if (rt.has(o.CustomUnitDictionary)) { const x = o.CustomUnitDictionary; DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "CustomUnitDictionary")); }
}

function DoubleQuantityParameter_fromXml(el: XmlElement): m.DoubleQuantityParameter {
  let v_Title: string | undefined;
  let v_Index: number | undefined;
  let v_Selection: string | undefined;
  let v_IsUncertain: boolean | undefined;
  const v_Key: m.AbstractParameterKey[] = [];
  let v_Value: number | undefined;
  let v_Uom: string | undefined;
  let v_CustomUnitDictionary: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Selection") v_Selection = x.leafText();
    else if (x.name === "IsUncertain") v_IsUncertain = rt.parseBoolean(x.leafText());
    else if (x.name === "Key") v_Key.push(AbstractParameterKey_fromXml(x));
    else if (x.name === "Value") v_Value = rt.parseDouble(x.leafText());
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "CustomUnitDictionary") v_CustomUnitDictionary = DataObjectReference_fromXml(x);
    else throw new CodecError(`DoubleQuantityParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "DoubleQuantityParameter",
    Title: rt.req(v_Title, "DoubleQuantityParameter.Title"),
    Index: v_Index,
    Selection: v_Selection,
    IsUncertain: rt.req(v_IsUncertain, "DoubleQuantityParameter.IsUncertain"),
    Key: v_Key,
    Value: rt.req(v_Value, "DoubleQuantityParameter.Value"),
    Uom: rt.req(v_Uom, "DoubleQuantityParameter.Uom"),
    CustomUnitDictionary: v_CustomUnitDictionary,
  };
}

function ExtensionNameValue_toJson(o: m.ExtensionNameValue): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Name = rt.req(o.Name, "ExtensionNameValue.Name");
  j.Value = StringMeasure_toJson(rt.req(o.Value, "ExtensionNameValue.Value"));
  if (rt.has(o.MeasureClass)) j.MeasureClass = o.MeasureClass;
  if (rt.has(o.DTim)) j.DTim = o.DTim;
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Description)) j.Description = o.Description;
  return j;
}

function ExtensionNameValue_fromJson(j0: unknown): m.ExtensionNameValue {
  const j = rt.jsonObject(j0, "ExtensionNameValue");
  return {
    $type: "ExtensionNameValue",
    Name: rt.jsonText(rt.get(j, "Name", "ExtensionNameValue")),
    Value: StringMeasure_fromJson(rt.get(j, "Value", "ExtensionNameValue")),
    MeasureClass: rt.has(j.MeasureClass) ? rt.jsonEnum(j.MeasureClass, E_MeasureClass, "MeasureClass") as m.MeasureClass : undefined,
    DTim: rt.has(j.DTim) ? rt.jsonText(j.DTim) : undefined,
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Description: rt.has(j.Description) ? rt.jsonText(j.Description) : undefined,
  };
}

function ExtensionNameValue_toXml(o: m.ExtensionNameValue, el: XmlElement): void {
  { const x = rt.req(o.Name, "ExtensionNameValue.Name"); el.child(NAMESPACES.eml, "Name").text = x; }
  { const x = rt.req(o.Value, "ExtensionNameValue.Value"); StringMeasure_toXml(x, el.child(NAMESPACES.eml, "Value")); }
  if (rt.has(o.MeasureClass)) { const x = o.MeasureClass; el.child(NAMESPACES.eml, "MeasureClass").text = x; }
  if (rt.has(o.DTim)) { const x = o.DTim; el.child(NAMESPACES.eml, "DTim").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Description)) { const x = o.Description; el.child(NAMESPACES.eml, "Description").text = x; }
}

function ExtensionNameValue_fromXml(el: XmlElement): m.ExtensionNameValue {
  let v_Name: string | undefined;
  let v_Value: m.StringMeasure | undefined;
  let v_MeasureClass: m.MeasureClass | undefined;
  let v_DTim: string | undefined;
  let v_Index: number | undefined;
  let v_Description: string | undefined;
  for (const x of el.children) {
    if (x.name === "Name") v_Name = x.leafText();
    else if (x.name === "Value") v_Value = StringMeasure_fromXml(x);
    else if (x.name === "MeasureClass") v_MeasureClass = rt.textEnum(x.leafText(), E_MeasureClass, "MeasureClass") as m.MeasureClass;
    else if (x.name === "DTim") v_DTim = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Description") v_Description = x.leafText();
    else throw new CodecError(`ExtensionNameValue: unexpected element ${x.name}`);
  }
  return {
    $type: "ExtensionNameValue",
    Name: rt.req(v_Name, "ExtensionNameValue.Name"),
    Value: rt.req(v_Value, "ExtensionNameValue.Value"),
    MeasureClass: v_MeasureClass,
    DTim: v_DTim,
    Index: v_Index,
    Description: v_Description,
  };
}

function ExternalDataArray_toJson(o: m.ExternalDataArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.ExternalDataArrayPart && o.ExternalDataArrayPart.length) j.ExternalDataArrayPart = o.ExternalDataArrayPart.map((x) => ExternalDataArrayPart_toJson(x));
  return j;
}

function ExternalDataArray_fromJson(j0: unknown): m.ExternalDataArray {
  const j = rt.jsonObject(j0, "ExternalDataArray");
  return {
    $type: "ExternalDataArray",
    ExternalDataArrayPart: rt.has(j.ExternalDataArrayPart) ? rt.jsonList(j.ExternalDataArrayPart).map((x) => ExternalDataArrayPart_fromJson(x)) : [],
  };
}

function ExternalDataArray_toXml(o: m.ExternalDataArray, el: XmlElement): void {
  for (const x of o.ExternalDataArrayPart ?? []) ExternalDataArrayPart_toXml(x, el.child(NAMESPACES.eml, "ExternalDataArrayPart"));
}

function ExternalDataArray_fromXml(el: XmlElement): m.ExternalDataArray {
  const v_ExternalDataArrayPart: m.ExternalDataArrayPart[] = [];
  for (const x of el.children) {
    if (x.name === "ExternalDataArrayPart") v_ExternalDataArrayPart.push(ExternalDataArrayPart_fromXml(x));
    else throw new CodecError(`ExternalDataArray: unexpected element ${x.name}`);
  }
  return {
    $type: "ExternalDataArray",
    ExternalDataArrayPart: v_ExternalDataArrayPart,
  };
}

function ExternalDataArrayPart_toJson(o: m.ExternalDataArrayPart): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Count && o.Count.length) j.Count = o.Count.map((x) => x);
  j.PathInExternalFile = rt.req(o.PathInExternalFile, "ExternalDataArrayPart.PathInExternalFile");
  if (o.StartIndex && o.StartIndex.length) j.StartIndex = o.StartIndex.map((x) => x);
  j.URI = rt.req(o.URI, "ExternalDataArrayPart.URI");
  if (rt.has(o.MimeType)) j.MimeType = o.MimeType;
  return j;
}

function ExternalDataArrayPart_fromJson(j0: unknown): m.ExternalDataArrayPart {
  const j = rt.jsonObject(j0, "ExternalDataArrayPart");
  return {
    $type: "ExternalDataArrayPart",
    Count: rt.has(j.Count) ? rt.jsonList(j.Count).map((x) => rt.jsonInteger(x)) : [],
    PathInExternalFile: rt.jsonText(rt.get(j, "PathInExternalFile", "ExternalDataArrayPart")),
    StartIndex: rt.has(j.StartIndex) ? rt.jsonList(j.StartIndex).map((x) => rt.jsonInteger(x)) : [],
    URI: rt.jsonText(rt.get(j, "URI", "ExternalDataArrayPart")),
    MimeType: rt.has(j.MimeType) ? rt.jsonText(j.MimeType) : undefined,
  };
}

function ExternalDataArrayPart_toXml(o: m.ExternalDataArrayPart, el: XmlElement): void {
  for (const x of o.Count ?? []) el.child(NAMESPACES.eml, "Count").text = rt.formatInteger(x);
  { const x = rt.req(o.PathInExternalFile, "ExternalDataArrayPart.PathInExternalFile"); el.child(NAMESPACES.eml, "PathInExternalFile").text = x; }
  for (const x of o.StartIndex ?? []) el.child(NAMESPACES.eml, "StartIndex").text = rt.formatInteger(x);
  { const x = rt.req(o.URI, "ExternalDataArrayPart.URI"); el.child(NAMESPACES.eml, "URI").text = x; }
  if (rt.has(o.MimeType)) { const x = o.MimeType; el.child(NAMESPACES.eml, "MimeType").text = x; }
}

function ExternalDataArrayPart_fromXml(el: XmlElement): m.ExternalDataArrayPart {
  const v_Count: number[] = [];
  let v_PathInExternalFile: string | undefined;
  const v_StartIndex: number[] = [];
  let v_URI: string | undefined;
  let v_MimeType: string | undefined;
  for (const x of el.children) {
    if (x.name === "Count") v_Count.push(rt.parseInteger(x.leafText()));
    else if (x.name === "PathInExternalFile") v_PathInExternalFile = x.leafText();
    else if (x.name === "StartIndex") v_StartIndex.push(rt.parseInteger(x.leafText()));
    else if (x.name === "URI") v_URI = x.leafText();
    else if (x.name === "MimeType") v_MimeType = x.leafText();
    else throw new CodecError(`ExternalDataArrayPart: unexpected element ${x.name}`);
  }
  return {
    $type: "ExternalDataArrayPart",
    Count: v_Count,
    PathInExternalFile: rt.req(v_PathInExternalFile, "ExternalDataArrayPart.PathInExternalFile"),
    StartIndex: v_StartIndex,
    URI: rt.req(v_URI, "ExternalDataArrayPart.URI"),
    MimeType: v_MimeType,
  };
}

function FloatingPointArrayStatistics_toJson(o: m.FloatingPointArrayStatistics): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.ValidValueCount)) j.ValidValueCount = o.ValidValueCount;
  if (rt.has(o.MinimumValue)) j.MinimumValue = o.MinimumValue;
  if (rt.has(o.MaximumValue)) j.MaximumValue = o.MaximumValue;
  if (rt.has(o.ValuesMean)) j.ValuesMean = o.ValuesMean;
  if (rt.has(o.ValuesMedian)) j.ValuesMedian = o.ValuesMedian;
  if (rt.has(o.ValuesMode)) j.ValuesMode = o.ValuesMode;
  if (rt.has(o.ModePercentage)) j.ModePercentage = o.ModePercentage;
  if (rt.has(o.ValuesStandardDeviation)) j.ValuesStandardDeviation = o.ValuesStandardDeviation;
  return j;
}

function FloatingPointArrayStatistics_fromJson(j0: unknown): m.FloatingPointArrayStatistics {
  const j = rt.jsonObject(j0, "FloatingPointArrayStatistics");
  return {
    $type: "FloatingPointArrayStatistics",
    ValidValueCount: rt.has(j.ValidValueCount) ? rt.jsonInteger(j.ValidValueCount) : undefined,
    MinimumValue: rt.has(j.MinimumValue) ? rt.jsonDouble(j.MinimumValue) : undefined,
    MaximumValue: rt.has(j.MaximumValue) ? rt.jsonDouble(j.MaximumValue) : undefined,
    ValuesMean: rt.has(j.ValuesMean) ? rt.jsonDouble(j.ValuesMean) : undefined,
    ValuesMedian: rt.has(j.ValuesMedian) ? rt.jsonDouble(j.ValuesMedian) : undefined,
    ValuesMode: rt.has(j.ValuesMode) ? rt.jsonDouble(j.ValuesMode) : undefined,
    ModePercentage: rt.has(j.ModePercentage) ? rt.jsonDouble(j.ModePercentage) : undefined,
    ValuesStandardDeviation: rt.has(j.ValuesStandardDeviation) ? rt.jsonDouble(j.ValuesStandardDeviation) : undefined,
  };
}

function FloatingPointArrayStatistics_toXml(o: m.FloatingPointArrayStatistics, el: XmlElement): void {
  if (rt.has(o.ValidValueCount)) { const x = o.ValidValueCount; el.child(NAMESPACES.eml, "ValidValueCount").text = rt.formatInteger(x); }
  if (rt.has(o.MinimumValue)) { const x = o.MinimumValue; el.child(NAMESPACES.eml, "MinimumValue").text = rt.formatDouble(x); }
  if (rt.has(o.MaximumValue)) { const x = o.MaximumValue; el.child(NAMESPACES.eml, "MaximumValue").text = rt.formatDouble(x); }
  if (rt.has(o.ValuesMean)) { const x = o.ValuesMean; el.child(NAMESPACES.eml, "ValuesMean").text = rt.formatDouble(x); }
  if (rt.has(o.ValuesMedian)) { const x = o.ValuesMedian; el.child(NAMESPACES.eml, "ValuesMedian").text = rt.formatDouble(x); }
  if (rt.has(o.ValuesMode)) { const x = o.ValuesMode; el.child(NAMESPACES.eml, "ValuesMode").text = rt.formatDouble(x); }
  if (rt.has(o.ModePercentage)) { const x = o.ModePercentage; el.child(NAMESPACES.eml, "ModePercentage").text = rt.formatDouble(x); }
  if (rt.has(o.ValuesStandardDeviation)) { const x = o.ValuesStandardDeviation; el.child(NAMESPACES.eml, "ValuesStandardDeviation").text = rt.formatDouble(x); }
}

function FloatingPointArrayStatistics_fromXml(el: XmlElement): m.FloatingPointArrayStatistics {
  let v_ValidValueCount: number | undefined;
  let v_MinimumValue: number | undefined;
  let v_MaximumValue: number | undefined;
  let v_ValuesMean: number | undefined;
  let v_ValuesMedian: number | undefined;
  let v_ValuesMode: number | undefined;
  let v_ModePercentage: number | undefined;
  let v_ValuesStandardDeviation: number | undefined;
  for (const x of el.children) {
    if (x.name === "ValidValueCount") v_ValidValueCount = rt.parseInteger(x.leafText());
    else if (x.name === "MinimumValue") v_MinimumValue = rt.parseDouble(x.leafText());
    else if (x.name === "MaximumValue") v_MaximumValue = rt.parseDouble(x.leafText());
    else if (x.name === "ValuesMean") v_ValuesMean = rt.parseDouble(x.leafText());
    else if (x.name === "ValuesMedian") v_ValuesMedian = rt.parseDouble(x.leafText());
    else if (x.name === "ValuesMode") v_ValuesMode = rt.parseDouble(x.leafText());
    else if (x.name === "ModePercentage") v_ModePercentage = rt.parseDouble(x.leafText());
    else if (x.name === "ValuesStandardDeviation") v_ValuesStandardDeviation = rt.parseDouble(x.leafText());
    else throw new CodecError(`FloatingPointArrayStatistics: unexpected element ${x.name}`);
  }
  return {
    $type: "FloatingPointArrayStatistics",
    ValidValueCount: v_ValidValueCount,
    MinimumValue: v_MinimumValue,
    MaximumValue: v_MaximumValue,
    ValuesMean: v_ValuesMean,
    ValuesMedian: v_ValuesMedian,
    ValuesMode: v_ValuesMode,
    ModePercentage: v_ModePercentage,
    ValuesStandardDeviation: v_ValuesStandardDeviation,
  };
}

function GeologicTime_toJson(o: m.GeologicTime): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.AgeOffsetAttribute)) j.AgeOffsetAttribute = o.AgeOffsetAttribute;
  j.DateTime = rt.req(o.DateTime, "GeologicTime.DateTime");
  return j;
}

function GeologicTime_fromJson(j0: unknown): m.GeologicTime {
  const j = rt.jsonObject(j0, "GeologicTime");
  return {
    $type: "GeologicTime",
    AgeOffsetAttribute: rt.has(j.AgeOffsetAttribute) ? rt.jsonInteger(j.AgeOffsetAttribute) : undefined,
    DateTime: rt.jsonText(rt.get(j, "DateTime", "GeologicTime")),
  };
}

function GeologicTime_toXml(o: m.GeologicTime, el: XmlElement): void {
  if (rt.has(o.AgeOffsetAttribute)) { const x = o.AgeOffsetAttribute; el.child(NAMESPACES.eml, "AgeOffsetAttribute").text = rt.formatInteger(x); }
  { const x = rt.req(o.DateTime, "GeologicTime.DateTime"); el.child(NAMESPACES.eml, "DateTime").text = x; }
}

function GeologicTime_fromXml(el: XmlElement): m.GeologicTime {
  let v_AgeOffsetAttribute: number | undefined;
  let v_DateTime: string | undefined;
  for (const x of el.children) {
    if (x.name === "AgeOffsetAttribute") v_AgeOffsetAttribute = rt.parseInteger(x.leafText());
    else if (x.name === "DateTime") v_DateTime = x.leafText();
    else throw new CodecError(`GeologicTime: unexpected element ${x.name}`);
  }
  return {
    $type: "GeologicTime",
    AgeOffsetAttribute: v_AgeOffsetAttribute,
    DateTime: rt.req(v_DateTime, "GeologicTime.DateTime"),
  };
}

function HorizontalAxes_toJson(o: m.HorizontalAxes): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Direction1 = rt.req(o.Direction1, "HorizontalAxes.Direction1");
  j.Direction2 = rt.req(o.Direction2, "HorizontalAxes.Direction2");
  j.Uom = rt.req(o.Uom, "HorizontalAxes.Uom");
  j.IsTime = rt.req(o.IsTime, "HorizontalAxes.IsTime");
  return j;
}

function HorizontalAxes_fromJson(j0: unknown): m.HorizontalAxes {
  const j = rt.jsonObject(j0, "HorizontalAxes");
  return {
    $type: "HorizontalAxes",
    Direction1: rt.jsonEnum(rt.get(j, "Direction1", "HorizontalAxes"), E_AxisDirectionKind, "AxisDirectionKind") as m.AxisDirectionKind,
    Direction2: rt.jsonEnum(rt.get(j, "Direction2", "HorizontalAxes"), E_AxisDirectionKind, "AxisDirectionKind") as m.AxisDirectionKind,
    Uom: rt.jsonText(rt.get(j, "Uom", "HorizontalAxes")),
    IsTime: rt.jsonBoolean(rt.get(j, "IsTime", "HorizontalAxes")),
  };
}

function HorizontalAxes_toXml(o: m.HorizontalAxes, el: XmlElement): void {
  { const x = rt.req(o.Direction1, "HorizontalAxes.Direction1"); el.child(NAMESPACES.eml, "Direction1").text = x; }
  { const x = rt.req(o.Direction2, "HorizontalAxes.Direction2"); el.child(NAMESPACES.eml, "Direction2").text = x; }
  { const x = rt.req(o.Uom, "HorizontalAxes.Uom"); el.child(NAMESPACES.eml, "Uom").text = x; }
  { const x = rt.req(o.IsTime, "HorizontalAxes.IsTime"); el.child(NAMESPACES.eml, "IsTime").text = rt.formatBoolean(x); }
}

function HorizontalAxes_fromXml(el: XmlElement): m.HorizontalAxes {
  let v_Direction1: m.AxisDirectionKind | undefined;
  let v_Direction2: m.AxisDirectionKind | undefined;
  let v_Uom: string | undefined;
  let v_IsTime: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Direction1") v_Direction1 = rt.textEnum(x.leafText(), E_AxisDirectionKind, "AxisDirectionKind") as m.AxisDirectionKind;
    else if (x.name === "Direction2") v_Direction2 = rt.textEnum(x.leafText(), E_AxisDirectionKind, "AxisDirectionKind") as m.AxisDirectionKind;
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "IsTime") v_IsTime = rt.parseBoolean(x.leafText());
    else throw new CodecError(`HorizontalAxes: unexpected element ${x.name}`);
  }
  return {
    $type: "HorizontalAxes",
    Direction1: rt.req(v_Direction1, "HorizontalAxes.Direction1"),
    Direction2: rt.req(v_Direction2, "HorizontalAxes.Direction2"),
    Uom: rt.req(v_Uom, "HorizontalAxes.Uom"),
    IsTime: rt.req(v_IsTime, "HorizontalAxes.IsTime"),
  };
}

function IntegerArrayFromBooleanMaskArray_toJson(o: m.IntegerArrayFromBooleanMaskArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => IntegerArrayStatistics_toJson(x));
  j.CountPerValue = rt.req(o.CountPerValue, "IntegerArrayFromBooleanMaskArray.CountPerValue");
  j.Mask = AbstractBooleanArray_toJson(rt.req(o.Mask, "IntegerArrayFromBooleanMaskArray.Mask"));
  return j;
}

function IntegerArrayFromBooleanMaskArray_fromJson(j0: unknown): m.IntegerArrayFromBooleanMaskArray {
  const j = rt.jsonObject(j0, "IntegerArrayFromBooleanMaskArray");
  return {
    $type: "IntegerArrayFromBooleanMaskArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => IntegerArrayStatistics_fromJson(x)) : [],
    CountPerValue: rt.jsonInteger(rt.get(j, "CountPerValue", "IntegerArrayFromBooleanMaskArray")),
    Mask: AbstractBooleanArray_fromJson(rt.get(j, "Mask", "IntegerArrayFromBooleanMaskArray")),
  };
}

function IntegerArrayFromBooleanMaskArray_toXml(o: m.IntegerArrayFromBooleanMaskArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.CountPerValue, "IntegerArrayFromBooleanMaskArray.CountPerValue"); el.child(NAMESPACES.eml, "CountPerValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.Mask, "IntegerArrayFromBooleanMaskArray.Mask"); AbstractBooleanArray_toXml(x, el.child(NAMESPACES.eml, "Mask")); }
}

function IntegerArrayFromBooleanMaskArray_fromXml(el: XmlElement): m.IntegerArrayFromBooleanMaskArray {
  const v_Statistics: m.IntegerArrayStatistics[] = [];
  let v_CountPerValue: number | undefined;
  let v_Mask: m.AbstractBooleanArray | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(IntegerArrayStatistics_fromXml(x));
    else if (x.name === "CountPerValue") v_CountPerValue = rt.parseInteger(x.leafText());
    else if (x.name === "Mask") v_Mask = AbstractBooleanArray_fromXml(x);
    else throw new CodecError(`IntegerArrayFromBooleanMaskArray: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerArrayFromBooleanMaskArray",
    Statistics: v_Statistics,
    CountPerValue: rt.req(v_CountPerValue, "IntegerArrayFromBooleanMaskArray.CountPerValue"),
    Mask: rt.req(v_Mask, "IntegerArrayFromBooleanMaskArray.Mask"),
  };
}

function IntegerArrayStatistics_toJson(o: m.IntegerArrayStatistics): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.ValidValueCount)) j.ValidValueCount = o.ValidValueCount;
  if (rt.has(o.MinimumValue)) j.MinimumValue = o.MinimumValue;
  if (rt.has(o.MaximumValue)) j.MaximumValue = o.MaximumValue;
  if (rt.has(o.ValuesMedian)) j.ValuesMedian = o.ValuesMedian;
  if (rt.has(o.ValuesMode)) j.ValuesMode = o.ValuesMode;
  if (rt.has(o.ModePercentage)) j.ModePercentage = o.ModePercentage;
  return j;
}

function IntegerArrayStatistics_fromJson(j0: unknown): m.IntegerArrayStatistics {
  const j = rt.jsonObject(j0, "IntegerArrayStatistics");
  return {
    $type: "IntegerArrayStatistics",
    ValidValueCount: rt.has(j.ValidValueCount) ? rt.jsonInteger(j.ValidValueCount) : undefined,
    MinimumValue: rt.has(j.MinimumValue) ? rt.jsonInteger(j.MinimumValue) : undefined,
    MaximumValue: rt.has(j.MaximumValue) ? rt.jsonInteger(j.MaximumValue) : undefined,
    ValuesMedian: rt.has(j.ValuesMedian) ? rt.jsonInteger(j.ValuesMedian) : undefined,
    ValuesMode: rt.has(j.ValuesMode) ? rt.jsonInteger(j.ValuesMode) : undefined,
    ModePercentage: rt.has(j.ModePercentage) ? rt.jsonDouble(j.ModePercentage) : undefined,
  };
}

function IntegerArrayStatistics_toXml(o: m.IntegerArrayStatistics, el: XmlElement): void {
  if (rt.has(o.ValidValueCount)) { const x = o.ValidValueCount; el.child(NAMESPACES.eml, "ValidValueCount").text = rt.formatInteger(x); }
  if (rt.has(o.MinimumValue)) { const x = o.MinimumValue; el.child(NAMESPACES.eml, "MinimumValue").text = rt.formatInteger(x); }
  if (rt.has(o.MaximumValue)) { const x = o.MaximumValue; el.child(NAMESPACES.eml, "MaximumValue").text = rt.formatInteger(x); }
  if (rt.has(o.ValuesMedian)) { const x = o.ValuesMedian; el.child(NAMESPACES.eml, "ValuesMedian").text = rt.formatInteger(x); }
  if (rt.has(o.ValuesMode)) { const x = o.ValuesMode; el.child(NAMESPACES.eml, "ValuesMode").text = rt.formatInteger(x); }
  if (rt.has(o.ModePercentage)) { const x = o.ModePercentage; el.child(NAMESPACES.eml, "ModePercentage").text = rt.formatDouble(x); }
}

function IntegerArrayStatistics_fromXml(el: XmlElement): m.IntegerArrayStatistics {
  let v_ValidValueCount: number | undefined;
  let v_MinimumValue: number | undefined;
  let v_MaximumValue: number | undefined;
  let v_ValuesMedian: number | undefined;
  let v_ValuesMode: number | undefined;
  let v_ModePercentage: number | undefined;
  for (const x of el.children) {
    if (x.name === "ValidValueCount") v_ValidValueCount = rt.parseInteger(x.leafText());
    else if (x.name === "MinimumValue") v_MinimumValue = rt.parseInteger(x.leafText());
    else if (x.name === "MaximumValue") v_MaximumValue = rt.parseInteger(x.leafText());
    else if (x.name === "ValuesMedian") v_ValuesMedian = rt.parseInteger(x.leafText());
    else if (x.name === "ValuesMode") v_ValuesMode = rt.parseInteger(x.leafText());
    else if (x.name === "ModePercentage") v_ModePercentage = rt.parseDouble(x.leafText());
    else throw new CodecError(`IntegerArrayStatistics: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerArrayStatistics",
    ValidValueCount: v_ValidValueCount,
    MinimumValue: v_MinimumValue,
    MaximumValue: v_MaximumValue,
    ValuesMedian: v_ValuesMedian,
    ValuesMode: v_ValuesMode,
    ModePercentage: v_ModePercentage,
  };
}

function IntegerConstantArray_toJson(o: m.IntegerConstantArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => IntegerArrayStatistics_toJson(x));
  j.Value = rt.req(o.Value, "IntegerConstantArray.Value");
  j.Count = rt.req(o.Count, "IntegerConstantArray.Count");
  return j;
}

function IntegerConstantArray_fromJson(j0: unknown): m.IntegerConstantArray {
  const j = rt.jsonObject(j0, "IntegerConstantArray");
  return {
    $type: "IntegerConstantArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => IntegerArrayStatistics_fromJson(x)) : [],
    Value: rt.jsonInteger(rt.get(j, "Value", "IntegerConstantArray")),
    Count: rt.jsonInteger(rt.get(j, "Count", "IntegerConstantArray")),
  };
}

function IntegerConstantArray_toXml(o: m.IntegerConstantArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.Value, "IntegerConstantArray.Value"); el.child(NAMESPACES.eml, "Value").text = rt.formatInteger(x); }
  { const x = rt.req(o.Count, "IntegerConstantArray.Count"); el.child(NAMESPACES.eml, "Count").text = rt.formatInteger(x); }
}

function IntegerConstantArray_fromXml(el: XmlElement): m.IntegerConstantArray {
  const v_Statistics: m.IntegerArrayStatistics[] = [];
  let v_Value: number | undefined;
  let v_Count: number | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(IntegerArrayStatistics_fromXml(x));
    else if (x.name === "Value") v_Value = rt.parseInteger(x.leafText());
    else if (x.name === "Count") v_Count = rt.parseInteger(x.leafText());
    else throw new CodecError(`IntegerConstantArray: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerConstantArray",
    Statistics: v_Statistics,
    Value: rt.req(v_Value, "IntegerConstantArray.Value"),
    Count: rt.req(v_Count, "IntegerConstantArray.Count"),
  };
}

function IntegerExternalArray_toJson(o: m.IntegerExternalArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => IntegerArrayStatistics_toJson(x));
  j.ArrayIntegerType = rt.req(o.ArrayIntegerType, "IntegerExternalArray.ArrayIntegerType");
  j.NullValue = rt.req(o.NullValue, "IntegerExternalArray.NullValue");
  j.CountPerValue = rt.req(o.CountPerValue, "IntegerExternalArray.CountPerValue");
  j.Values = ExternalDataArray_toJson(rt.req(o.Values, "IntegerExternalArray.Values"));
  return j;
}

function IntegerExternalArray_fromJson(j0: unknown): m.IntegerExternalArray {
  const j = rt.jsonObject(j0, "IntegerExternalArray");
  return {
    $type: "IntegerExternalArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => IntegerArrayStatistics_fromJson(x)) : [],
    ArrayIntegerType: rt.jsonEnum(rt.get(j, "ArrayIntegerType", "IntegerExternalArray"), E_IntegerType, "IntegerType") as m.IntegerType,
    NullValue: rt.jsonInteger(rt.get(j, "NullValue", "IntegerExternalArray")),
    CountPerValue: rt.jsonInteger(rt.get(j, "CountPerValue", "IntegerExternalArray")),
    Values: ExternalDataArray_fromJson(rt.get(j, "Values", "IntegerExternalArray")),
  };
}

function IntegerExternalArray_toXml(o: m.IntegerExternalArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.ArrayIntegerType, "IntegerExternalArray.ArrayIntegerType"); el.child(NAMESPACES.eml, "ArrayIntegerType").text = x; }
  { const x = rt.req(o.NullValue, "IntegerExternalArray.NullValue"); el.child(NAMESPACES.eml, "NullValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.CountPerValue, "IntegerExternalArray.CountPerValue"); el.child(NAMESPACES.eml, "CountPerValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.Values, "IntegerExternalArray.Values"); ExternalDataArray_toXml(x, el.child(NAMESPACES.eml, "Values")); }
}

function IntegerExternalArray_fromXml(el: XmlElement): m.IntegerExternalArray {
  const v_Statistics: m.IntegerArrayStatistics[] = [];
  let v_ArrayIntegerType: m.IntegerType | undefined;
  let v_NullValue: number | undefined;
  let v_CountPerValue: number | undefined;
  let v_Values: m.ExternalDataArray | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(IntegerArrayStatistics_fromXml(x));
    else if (x.name === "ArrayIntegerType") v_ArrayIntegerType = rt.textEnum(x.leafText(), E_IntegerType, "IntegerType") as m.IntegerType;
    else if (x.name === "NullValue") v_NullValue = rt.parseInteger(x.leafText());
    else if (x.name === "CountPerValue") v_CountPerValue = rt.parseInteger(x.leafText());
    else if (x.name === "Values") v_Values = ExternalDataArray_fromXml(x);
    else throw new CodecError(`IntegerExternalArray: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerExternalArray",
    Statistics: v_Statistics,
    ArrayIntegerType: rt.req(v_ArrayIntegerType, "IntegerExternalArray.ArrayIntegerType"),
    NullValue: rt.req(v_NullValue, "IntegerExternalArray.NullValue"),
    CountPerValue: rt.req(v_CountPerValue, "IntegerExternalArray.CountPerValue"),
    Values: rt.req(v_Values, "IntegerExternalArray.Values"),
  };
}

function IntegerLatticeArray_toJson(o: m.IntegerLatticeArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => IntegerArrayStatistics_toJson(x));
  j.StartValue = rt.req(o.StartValue, "IntegerLatticeArray.StartValue");
  if (o.Offset && o.Offset.length) j.Offset = o.Offset.map((x) => IntegerConstantArray_toJson(x));
  return j;
}

function IntegerLatticeArray_fromJson(j0: unknown): m.IntegerLatticeArray {
  const j = rt.jsonObject(j0, "IntegerLatticeArray");
  return {
    $type: "IntegerLatticeArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => IntegerArrayStatistics_fromJson(x)) : [],
    StartValue: rt.jsonInteger(rt.get(j, "StartValue", "IntegerLatticeArray")),
    Offset: rt.has(j.Offset) ? rt.jsonList(j.Offset).map((x) => IntegerConstantArray_fromJson(x)) : [],
  };
}

function IntegerLatticeArray_toXml(o: m.IntegerLatticeArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.StartValue, "IntegerLatticeArray.StartValue"); el.child(NAMESPACES.eml, "StartValue").text = rt.formatInteger(x); }
  for (const x of o.Offset ?? []) IntegerConstantArray_toXml(x, el.child(NAMESPACES.eml, "Offset"));
}

function IntegerLatticeArray_fromXml(el: XmlElement): m.IntegerLatticeArray {
  const v_Statistics: m.IntegerArrayStatistics[] = [];
  let v_StartValue: number | undefined;
  const v_Offset: m.IntegerConstantArray[] = [];
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(IntegerArrayStatistics_fromXml(x));
    else if (x.name === "StartValue") v_StartValue = rt.parseInteger(x.leafText());
    else if (x.name === "Offset") v_Offset.push(IntegerConstantArray_fromXml(x));
    else throw new CodecError(`IntegerLatticeArray: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerLatticeArray",
    Statistics: v_Statistics,
    StartValue: rt.req(v_StartValue, "IntegerLatticeArray.StartValue"),
    Offset: v_Offset,
  };
}

function IntegerParameterKey_toJson(o: m.IntegerParameterKey): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Value = rt.req(o.Value, "IntegerParameterKey.Value");
  return j;
}

function IntegerParameterKey_fromJson(j0: unknown): m.IntegerParameterKey {
  const j = rt.jsonObject(j0, "IntegerParameterKey");
  return {
    $type: "IntegerParameterKey",
    Value: rt.jsonInteger(rt.get(j, "Value", "IntegerParameterKey")),
  };
}

function IntegerParameterKey_toXml(o: m.IntegerParameterKey, el: XmlElement): void {
  { const x = rt.req(o.Value, "IntegerParameterKey.Value"); el.child(NAMESPACES.eml, "Value").text = rt.formatInteger(x); }
}

function IntegerParameterKey_fromXml(el: XmlElement): m.IntegerParameterKey {
  let v_Value: number | undefined;
  for (const x of el.children) {
    if (x.name === "Value") v_Value = rt.parseInteger(x.leafText());
    else throw new CodecError(`IntegerParameterKey: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerParameterKey",
    Value: rt.req(v_Value, "IntegerParameterKey.Value"),
  };
}

function IntegerQuantityParameter_toJson(o: m.IntegerQuantityParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "IntegerQuantityParameter.Title");
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Selection)) j.Selection = o.Selection;
  j.IsUncertain = rt.req(o.IsUncertain, "IntegerQuantityParameter.IsUncertain");
  if (o.Key && o.Key.length) j.Key = o.Key.map((x) => AbstractParameterKey_toJson(x));
  j.Value = rt.req(o.Value, "IntegerQuantityParameter.Value");
  return j;
}

function IntegerQuantityParameter_fromJson(j0: unknown): m.IntegerQuantityParameter {
  const j = rt.jsonObject(j0, "IntegerQuantityParameter");
  return {
    $type: "IntegerQuantityParameter",
    Title: rt.jsonText(rt.get(j, "Title", "IntegerQuantityParameter")),
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Selection: rt.has(j.Selection) ? rt.jsonText(j.Selection) : undefined,
    IsUncertain: rt.jsonBoolean(rt.get(j, "IsUncertain", "IntegerQuantityParameter")),
    Key: rt.has(j.Key) ? rt.jsonList(j.Key).map((x) => AbstractParameterKey_fromJson(x)) : [],
    Value: rt.jsonInteger(rt.get(j, "Value", "IntegerQuantityParameter")),
  };
}

function IntegerQuantityParameter_toXml(o: m.IntegerQuantityParameter, el: XmlElement): void {
  { const x = rt.req(o.Title, "IntegerQuantityParameter.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Selection)) { const x = o.Selection; el.child(NAMESPACES.eml, "Selection").text = x; }
  { const x = rt.req(o.IsUncertain, "IntegerQuantityParameter.IsUncertain"); el.child(NAMESPACES.eml, "IsUncertain").text = rt.formatBoolean(x); }
  for (const x of o.Key ?? []) AbstractParameterKey_toXml(x, el.child(NAMESPACES.eml, "Key"));
  { const x = rt.req(o.Value, "IntegerQuantityParameter.Value"); el.child(NAMESPACES.eml, "Value").text = rt.formatInteger(x); }
}

function IntegerQuantityParameter_fromXml(el: XmlElement): m.IntegerQuantityParameter {
  let v_Title: string | undefined;
  let v_Index: number | undefined;
  let v_Selection: string | undefined;
  let v_IsUncertain: boolean | undefined;
  const v_Key: m.AbstractParameterKey[] = [];
  let v_Value: number | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Selection") v_Selection = x.leafText();
    else if (x.name === "IsUncertain") v_IsUncertain = rt.parseBoolean(x.leafText());
    else if (x.name === "Key") v_Key.push(AbstractParameterKey_fromXml(x));
    else if (x.name === "Value") v_Value = rt.parseInteger(x.leafText());
    else throw new CodecError(`IntegerQuantityParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerQuantityParameter",
    Title: rt.req(v_Title, "IntegerQuantityParameter.Title"),
    Index: v_Index,
    Selection: v_Selection,
    IsUncertain: rt.req(v_IsUncertain, "IntegerQuantityParameter.IsUncertain"),
    Key: v_Key,
    Value: rt.req(v_Value, "IntegerQuantityParameter.Value"),
  };
}

function IntegerXmlArray_toJson(o: m.IntegerXmlArray): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.Statistics && o.Statistics.length) j.Statistics = o.Statistics.map((x) => IntegerArrayStatistics_toJson(x));
  j.CountPerValue = rt.req(o.CountPerValue, "IntegerXmlArray.CountPerValue");
  j.NullValue = rt.req(o.NullValue, "IntegerXmlArray.NullValue");
  j.Values = rt.req(o.Values, "IntegerXmlArray.Values");
  return j;
}

function IntegerXmlArray_fromJson(j0: unknown): m.IntegerXmlArray {
  const j = rt.jsonObject(j0, "IntegerXmlArray");
  return {
    $type: "IntegerXmlArray",
    Statistics: rt.has(j.Statistics) ? rt.jsonList(j.Statistics).map((x) => IntegerArrayStatistics_fromJson(x)) : [],
    CountPerValue: rt.jsonInteger(rt.get(j, "CountPerValue", "IntegerXmlArray")),
    NullValue: rt.jsonInteger(rt.get(j, "NullValue", "IntegerXmlArray")),
    Values: rt.jsonText(rt.get(j, "Values", "IntegerXmlArray")),
  };
}

function IntegerXmlArray_toXml(o: m.IntegerXmlArray, el: XmlElement): void {
  for (const x of o.Statistics ?? []) IntegerArrayStatistics_toXml(x, el.child(NAMESPACES.eml, "Statistics"));
  { const x = rt.req(o.CountPerValue, "IntegerXmlArray.CountPerValue"); el.child(NAMESPACES.eml, "CountPerValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.NullValue, "IntegerXmlArray.NullValue"); el.child(NAMESPACES.eml, "NullValue").text = rt.formatInteger(x); }
  { const x = rt.req(o.Values, "IntegerXmlArray.Values"); el.child(NAMESPACES.eml, "Values").text = x; }
}

function IntegerXmlArray_fromXml(el: XmlElement): m.IntegerXmlArray {
  const v_Statistics: m.IntegerArrayStatistics[] = [];
  let v_CountPerValue: number | undefined;
  let v_NullValue: number | undefined;
  let v_Values: string | undefined;
  for (const x of el.children) {
    if (x.name === "Statistics") v_Statistics.push(IntegerArrayStatistics_fromXml(x));
    else if (x.name === "CountPerValue") v_CountPerValue = rt.parseInteger(x.leafText());
    else if (x.name === "NullValue") v_NullValue = rt.parseInteger(x.leafText());
    else if (x.name === "Values") v_Values = x.leafText();
    else throw new CodecError(`IntegerXmlArray: unexpected element ${x.name}`);
  }
  return {
    $type: "IntegerXmlArray",
    Statistics: v_Statistics,
    CountPerValue: rt.req(v_CountPerValue, "IntegerXmlArray.CountPerValue"),
    NullValue: rt.req(v_NullValue, "IntegerXmlArray.NullValue"),
    Values: rt.req(v_Values, "IntegerXmlArray.Values"),
  };
}

function LocalEngineering2dCrs_toJson(o: m.LocalEngineering2dCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "LocalEngineering2dCrs.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "LocalEngineering2dCrs.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "LocalEngineering2dCrs.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  j.Azimuth = measureToJson(rt.req(o.Azimuth, "LocalEngineering2dCrs.Azimuth"));
  j.AzimuthReference = rt.req(o.AzimuthReference, "LocalEngineering2dCrs.AzimuthReference");
  j.OriginProjectedCoordinate1 = rt.req(o.OriginProjectedCoordinate1, "LocalEngineering2dCrs.OriginProjectedCoordinate1");
  j.OriginProjectedCoordinate2 = rt.req(o.OriginProjectedCoordinate2, "LocalEngineering2dCrs.OriginProjectedCoordinate2");
  j.HorizontalAxes = HorizontalAxes_toJson(rt.req(o.HorizontalAxes, "LocalEngineering2dCrs.HorizontalAxes"));
  j.OriginProjectedCrs = ProjectedCrs_toJson(rt.req(o.OriginProjectedCrs, "LocalEngineering2dCrs.OriginProjectedCrs"));
  return j;
}

function LocalEngineering2dCrs_fromJson(j0: unknown): m.LocalEngineering2dCrs {
  const j = rt.jsonObject(j0, "LocalEngineering2dCrs");
  return {
    $type: "LocalEngineering2dCrs",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "LocalEngineering2dCrs")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "LocalEngineering2dCrs")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "LocalEngineering2dCrs")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Azimuth: measureFromJson(rt.get(j, "Azimuth", "LocalEngineering2dCrs")),
    AzimuthReference: rt.jsonEnum(rt.get(j, "AzimuthReference", "LocalEngineering2dCrs"), E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind,
    OriginProjectedCoordinate1: rt.jsonDouble(rt.get(j, "OriginProjectedCoordinate1", "LocalEngineering2dCrs")),
    OriginProjectedCoordinate2: rt.jsonDouble(rt.get(j, "OriginProjectedCoordinate2", "LocalEngineering2dCrs")),
    HorizontalAxes: HorizontalAxes_fromJson(rt.get(j, "HorizontalAxes", "LocalEngineering2dCrs")),
    OriginProjectedCrs: ProjectedCrs_fromJson(rt.get(j, "OriginProjectedCrs", "LocalEngineering2dCrs")),
  };
}

function LocalEngineering2dCrs_toXml(o: m.LocalEngineering2dCrs, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "LocalEngineering2dCrs.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "LocalEngineering2dCrs.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "LocalEngineering2dCrs.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  { const x = rt.req(o.Azimuth, "LocalEngineering2dCrs.Azimuth"); measureToXml(x, el.child(NAMESPACES.eml, "Azimuth")); }
  { const x = rt.req(o.AzimuthReference, "LocalEngineering2dCrs.AzimuthReference"); el.child(NAMESPACES.eml, "AzimuthReference").text = x; }
  { const x = rt.req(o.OriginProjectedCoordinate1, "LocalEngineering2dCrs.OriginProjectedCoordinate1"); el.child(NAMESPACES.eml, "OriginProjectedCoordinate1").text = rt.formatDouble(x); }
  { const x = rt.req(o.OriginProjectedCoordinate2, "LocalEngineering2dCrs.OriginProjectedCoordinate2"); el.child(NAMESPACES.eml, "OriginProjectedCoordinate2").text = rt.formatDouble(x); }
  { const x = rt.req(o.HorizontalAxes, "LocalEngineering2dCrs.HorizontalAxes"); HorizontalAxes_toXml(x, el.child(NAMESPACES.eml, "HorizontalAxes")); }
  { const x = rt.req(o.OriginProjectedCrs, "LocalEngineering2dCrs.OriginProjectedCrs"); ProjectedCrs_toXml(x, el.child(NAMESPACES.eml, "OriginProjectedCrs")); }
}

function LocalEngineering2dCrs_fromXml(el: XmlElement): m.LocalEngineering2dCrs {
  const v_Uuid: string = rt.req(el.get("uuid"), "LocalEngineering2dCrs.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "LocalEngineering2dCrs.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_Azimuth: m.Measure | undefined;
  let v_AzimuthReference: m.NorthReferenceKind | undefined;
  let v_OriginProjectedCoordinate1: number | undefined;
  let v_OriginProjectedCoordinate2: number | undefined;
  let v_HorizontalAxes: m.HorizontalAxes | undefined;
  let v_OriginProjectedCrs: m.ProjectedCrs | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Azimuth") v_Azimuth = measureFromXml(x);
    else if (x.name === "AzimuthReference") v_AzimuthReference = rt.textEnum(x.leafText(), E_NorthReferenceKind, "NorthReferenceKind") as m.NorthReferenceKind;
    else if (x.name === "OriginProjectedCoordinate1") v_OriginProjectedCoordinate1 = rt.parseDouble(x.leafText());
    else if (x.name === "OriginProjectedCoordinate2") v_OriginProjectedCoordinate2 = rt.parseDouble(x.leafText());
    else if (x.name === "HorizontalAxes") v_HorizontalAxes = HorizontalAxes_fromXml(x);
    else if (x.name === "OriginProjectedCrs") v_OriginProjectedCrs = ProjectedCrs_fromXml(x);
    else throw new CodecError(`LocalEngineering2dCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "LocalEngineering2dCrs",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "LocalEngineering2dCrs.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Azimuth: rt.req(v_Azimuth, "LocalEngineering2dCrs.Azimuth"),
    AzimuthReference: rt.req(v_AzimuthReference, "LocalEngineering2dCrs.AzimuthReference"),
    OriginProjectedCoordinate1: rt.req(v_OriginProjectedCoordinate1, "LocalEngineering2dCrs.OriginProjectedCoordinate1"),
    OriginProjectedCoordinate2: rt.req(v_OriginProjectedCoordinate2, "LocalEngineering2dCrs.OriginProjectedCoordinate2"),
    HorizontalAxes: rt.req(v_HorizontalAxes, "LocalEngineering2dCrs.HorizontalAxes"),
    OriginProjectedCrs: rt.req(v_OriginProjectedCrs, "LocalEngineering2dCrs.OriginProjectedCrs"),
  };
}

function LocalEngineeringCompoundCrs_toJson(o: m.LocalEngineeringCompoundCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "LocalEngineeringCompoundCrs.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "LocalEngineeringCompoundCrs.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "LocalEngineeringCompoundCrs.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  j.VerticalCrs = DataObjectReference_toJson(rt.req(o.VerticalCrs, "LocalEngineeringCompoundCrs.VerticalCrs"));
  j.OriginVerticalCoordinate = rt.req(o.OriginVerticalCoordinate, "LocalEngineeringCompoundCrs.OriginVerticalCoordinate");
  j.VerticalAxis = VerticalAxis_toJson(rt.req(o.VerticalAxis, "LocalEngineeringCompoundCrs.VerticalAxis"));
  if (rt.has(o.OriginUncertaintyVectorAtOneSigma)) j.OriginUncertaintyVectorAtOneSigma = Vector_toJson(o.OriginUncertaintyVectorAtOneSigma);
  j.LocalEngineering2dCrs = DataObjectReference_toJson(rt.req(o.LocalEngineering2dCrs, "LocalEngineeringCompoundCrs.LocalEngineering2dCrs"));
  return j;
}

function LocalEngineeringCompoundCrs_fromJson(j0: unknown): m.LocalEngineeringCompoundCrs {
  const j = rt.jsonObject(j0, "LocalEngineeringCompoundCrs");
  return {
    $type: "LocalEngineeringCompoundCrs",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "LocalEngineeringCompoundCrs")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "LocalEngineeringCompoundCrs")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "LocalEngineeringCompoundCrs")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    VerticalCrs: DataObjectReference_fromJson(rt.get(j, "VerticalCrs", "LocalEngineeringCompoundCrs")),
    OriginVerticalCoordinate: rt.jsonDouble(rt.get(j, "OriginVerticalCoordinate", "LocalEngineeringCompoundCrs")),
    VerticalAxis: VerticalAxis_fromJson(rt.get(j, "VerticalAxis", "LocalEngineeringCompoundCrs")),
    OriginUncertaintyVectorAtOneSigma: rt.has(j.OriginUncertaintyVectorAtOneSigma) ? Vector_fromJson(j.OriginUncertaintyVectorAtOneSigma) : undefined,
    LocalEngineering2dCrs: DataObjectReference_fromJson(rt.get(j, "LocalEngineering2dCrs", "LocalEngineeringCompoundCrs")),
  };
}

function LocalEngineeringCompoundCrs_toXml(o: m.LocalEngineeringCompoundCrs, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "LocalEngineeringCompoundCrs.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "LocalEngineeringCompoundCrs.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "LocalEngineeringCompoundCrs.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  { const x = rt.req(o.VerticalCrs, "LocalEngineeringCompoundCrs.VerticalCrs"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "VerticalCrs")); }
  { const x = rt.req(o.OriginVerticalCoordinate, "LocalEngineeringCompoundCrs.OriginVerticalCoordinate"); el.child(NAMESPACES.eml, "OriginVerticalCoordinate").text = rt.formatDouble(x); }
  { const x = rt.req(o.VerticalAxis, "LocalEngineeringCompoundCrs.VerticalAxis"); VerticalAxis_toXml(x, el.child(NAMESPACES.eml, "VerticalAxis")); }
  if (rt.has(o.OriginUncertaintyVectorAtOneSigma)) { const x = o.OriginUncertaintyVectorAtOneSigma; Vector_toXml(x, el.child(NAMESPACES.eml, "OriginUncertaintyVectorAtOneSigma")); }
  { const x = rt.req(o.LocalEngineering2dCrs, "LocalEngineeringCompoundCrs.LocalEngineering2dCrs"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "LocalEngineering2dCrs")); }
}

function LocalEngineeringCompoundCrs_fromXml(el: XmlElement): m.LocalEngineeringCompoundCrs {
  const v_Uuid: string = rt.req(el.get("uuid"), "LocalEngineeringCompoundCrs.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "LocalEngineeringCompoundCrs.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_VerticalCrs: m.DataObjectReference | undefined;
  let v_OriginVerticalCoordinate: number | undefined;
  let v_VerticalAxis: m.VerticalAxis | undefined;
  let v_OriginUncertaintyVectorAtOneSigma: m.Vector | undefined;
  let v_LocalEngineering2dCrs: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "VerticalCrs") v_VerticalCrs = DataObjectReference_fromXml(x);
    else if (x.name === "OriginVerticalCoordinate") v_OriginVerticalCoordinate = rt.parseDouble(x.leafText());
    else if (x.name === "VerticalAxis") v_VerticalAxis = VerticalAxis_fromXml(x);
    else if (x.name === "OriginUncertaintyVectorAtOneSigma") v_OriginUncertaintyVectorAtOneSigma = Vector_fromXml(x);
    else if (x.name === "LocalEngineering2dCrs") v_LocalEngineering2dCrs = DataObjectReference_fromXml(x);
    else throw new CodecError(`LocalEngineeringCompoundCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "LocalEngineeringCompoundCrs",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "LocalEngineeringCompoundCrs.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    VerticalCrs: rt.req(v_VerticalCrs, "LocalEngineeringCompoundCrs.VerticalCrs"),
    OriginVerticalCoordinate: rt.req(v_OriginVerticalCoordinate, "LocalEngineeringCompoundCrs.OriginVerticalCoordinate"),
    VerticalAxis: rt.req(v_VerticalAxis, "LocalEngineeringCompoundCrs.VerticalAxis"),
    OriginUncertaintyVectorAtOneSigma: v_OriginUncertaintyVectorAtOneSigma,
    LocalEngineering2dCrs: rt.req(v_LocalEngineering2dCrs, "LocalEngineeringCompoundCrs.LocalEngineering2dCrs"),
  };
}

function OSDUIntegration_toJson(o: m.OSDUIntegration): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.LineageAssertions && o.LineageAssertions.length) j.LineageAssertions = o.LineageAssertions.map((x) => OSDULineageAssertion_toJson(x));
  if (o.OwnerGroup && o.OwnerGroup.length) j.OwnerGroup = o.OwnerGroup.map((x) => x);
  if (o.ViewerGroup && o.ViewerGroup.length) j.ViewerGroup = o.ViewerGroup.map((x) => x);
  if (o.LegalTags && o.LegalTags.length) j.LegalTags = o.LegalTags.map((x) => x);
  if (rt.has(o.OSDUGeoJSON)) j.OSDUGeoJSON = o.OSDUGeoJSON;
  if (rt.has(o.WGS84Latitude)) j.WGS84Latitude = measureToJson(o.WGS84Latitude);
  if (rt.has(o.WGS84Longitude)) j.WGS84Longitude = measureToJson(o.WGS84Longitude);
  if (rt.has(o.WGS84LocationMetadata)) j.WGS84LocationMetadata = OSDUSpatialLocationIntegration_toJson(o.WGS84LocationMetadata);
  if (rt.has(o.Field)) j.Field = o.Field;
  if (rt.has(o.Country)) j.Country = o.Country;
  if (rt.has(o.State)) j.State = o.State;
  if (rt.has(o.County)) j.County = o.County;
  if (rt.has(o.City)) j.City = o.City;
  if (rt.has(o.Region)) j.Region = o.Region;
  if (rt.has(o.District)) j.District = o.District;
  if (rt.has(o.Block)) j.Block = o.Block;
  if (rt.has(o.Prospect)) j.Prospect = o.Prospect;
  if (rt.has(o.Play)) j.Play = o.Play;
  if (rt.has(o.Basin)) j.Basin = o.Basin;
  return j;
}

function OSDUIntegration_fromJson(j0: unknown): m.OSDUIntegration {
  const j = rt.jsonObject(j0, "OSDUIntegration");
  return {
    $type: "OSDUIntegration",
    LineageAssertions: rt.has(j.LineageAssertions) ? rt.jsonList(j.LineageAssertions).map((x) => OSDULineageAssertion_fromJson(x)) : [],
    OwnerGroup: rt.has(j.OwnerGroup) ? rt.jsonList(j.OwnerGroup).map((x) => rt.jsonText(x)) : [],
    ViewerGroup: rt.has(j.ViewerGroup) ? rt.jsonList(j.ViewerGroup).map((x) => rt.jsonText(x)) : [],
    LegalTags: rt.has(j.LegalTags) ? rt.jsonList(j.LegalTags).map((x) => rt.jsonText(x)) : [],
    OSDUGeoJSON: rt.has(j.OSDUGeoJSON) ? rt.jsonText(j.OSDUGeoJSON) : undefined,
    WGS84Latitude: rt.has(j.WGS84Latitude) ? measureFromJson(j.WGS84Latitude) : undefined,
    WGS84Longitude: rt.has(j.WGS84Longitude) ? measureFromJson(j.WGS84Longitude) : undefined,
    WGS84LocationMetadata: rt.has(j.WGS84LocationMetadata) ? OSDUSpatialLocationIntegration_fromJson(j.WGS84LocationMetadata) : undefined,
    Field: rt.has(j.Field) ? rt.jsonText(j.Field) : undefined,
    Country: rt.has(j.Country) ? rt.jsonText(j.Country) : undefined,
    State: rt.has(j.State) ? rt.jsonText(j.State) : undefined,
    County: rt.has(j.County) ? rt.jsonText(j.County) : undefined,
    City: rt.has(j.City) ? rt.jsonText(j.City) : undefined,
    Region: rt.has(j.Region) ? rt.jsonText(j.Region) : undefined,
    District: rt.has(j.District) ? rt.jsonText(j.District) : undefined,
    Block: rt.has(j.Block) ? rt.jsonText(j.Block) : undefined,
    Prospect: rt.has(j.Prospect) ? rt.jsonText(j.Prospect) : undefined,
    Play: rt.has(j.Play) ? rt.jsonText(j.Play) : undefined,
    Basin: rt.has(j.Basin) ? rt.jsonText(j.Basin) : undefined,
  };
}

function OSDUIntegration_toXml(o: m.OSDUIntegration, el: XmlElement): void {
  for (const x of o.LineageAssertions ?? []) OSDULineageAssertion_toXml(x, el.child(NAMESPACES.eml, "LineageAssertions"));
  for (const x of o.OwnerGroup ?? []) el.child(NAMESPACES.eml, "OwnerGroup").text = x;
  for (const x of o.ViewerGroup ?? []) el.child(NAMESPACES.eml, "ViewerGroup").text = x;
  for (const x of o.LegalTags ?? []) el.child(NAMESPACES.eml, "LegalTags").text = x;
  if (rt.has(o.OSDUGeoJSON)) { const x = o.OSDUGeoJSON; el.child(NAMESPACES.eml, "OSDUGeoJSON").text = x; }
  if (rt.has(o.WGS84Latitude)) { const x = o.WGS84Latitude; measureToXml(x, el.child(NAMESPACES.eml, "WGS84Latitude")); }
  if (rt.has(o.WGS84Longitude)) { const x = o.WGS84Longitude; measureToXml(x, el.child(NAMESPACES.eml, "WGS84Longitude")); }
  if (rt.has(o.WGS84LocationMetadata)) { const x = o.WGS84LocationMetadata; OSDUSpatialLocationIntegration_toXml(x, el.child(NAMESPACES.eml, "WGS84LocationMetadata")); }
  if (rt.has(o.Field)) { const x = o.Field; el.child(NAMESPACES.eml, "Field").text = x; }
  if (rt.has(o.Country)) { const x = o.Country; el.child(NAMESPACES.eml, "Country").text = x; }
  if (rt.has(o.State)) { const x = o.State; el.child(NAMESPACES.eml, "State").text = x; }
  if (rt.has(o.County)) { const x = o.County; el.child(NAMESPACES.eml, "County").text = x; }
  if (rt.has(o.City)) { const x = o.City; el.child(NAMESPACES.eml, "City").text = x; }
  if (rt.has(o.Region)) { const x = o.Region; el.child(NAMESPACES.eml, "Region").text = x; }
  if (rt.has(o.District)) { const x = o.District; el.child(NAMESPACES.eml, "District").text = x; }
  if (rt.has(o.Block)) { const x = o.Block; el.child(NAMESPACES.eml, "Block").text = x; }
  if (rt.has(o.Prospect)) { const x = o.Prospect; el.child(NAMESPACES.eml, "Prospect").text = x; }
  if (rt.has(o.Play)) { const x = o.Play; el.child(NAMESPACES.eml, "Play").text = x; }
  if (rt.has(o.Basin)) { const x = o.Basin; el.child(NAMESPACES.eml, "Basin").text = x; }
}

function OSDUIntegration_fromXml(el: XmlElement): m.OSDUIntegration {
  const v_LineageAssertions: m.OSDULineageAssertion[] = [];
  const v_OwnerGroup: string[] = [];
  const v_ViewerGroup: string[] = [];
  const v_LegalTags: string[] = [];
  let v_OSDUGeoJSON: string | undefined;
  let v_WGS84Latitude: m.Measure | undefined;
  let v_WGS84Longitude: m.Measure | undefined;
  let v_WGS84LocationMetadata: m.OSDUSpatialLocationIntegration | undefined;
  let v_Field: string | undefined;
  let v_Country: string | undefined;
  let v_State: string | undefined;
  let v_County: string | undefined;
  let v_City: string | undefined;
  let v_Region: string | undefined;
  let v_District: string | undefined;
  let v_Block: string | undefined;
  let v_Prospect: string | undefined;
  let v_Play: string | undefined;
  let v_Basin: string | undefined;
  for (const x of el.children) {
    if (x.name === "LineageAssertions") v_LineageAssertions.push(OSDULineageAssertion_fromXml(x));
    else if (x.name === "OwnerGroup") v_OwnerGroup.push(x.leafText());
    else if (x.name === "ViewerGroup") v_ViewerGroup.push(x.leafText());
    else if (x.name === "LegalTags") v_LegalTags.push(x.leafText());
    else if (x.name === "OSDUGeoJSON") v_OSDUGeoJSON = x.leafText();
    else if (x.name === "WGS84Latitude") v_WGS84Latitude = measureFromXml(x);
    else if (x.name === "WGS84Longitude") v_WGS84Longitude = measureFromXml(x);
    else if (x.name === "WGS84LocationMetadata") v_WGS84LocationMetadata = OSDUSpatialLocationIntegration_fromXml(x);
    else if (x.name === "Field") v_Field = x.leafText();
    else if (x.name === "Country") v_Country = x.leafText();
    else if (x.name === "State") v_State = x.leafText();
    else if (x.name === "County") v_County = x.leafText();
    else if (x.name === "City") v_City = x.leafText();
    else if (x.name === "Region") v_Region = x.leafText();
    else if (x.name === "District") v_District = x.leafText();
    else if (x.name === "Block") v_Block = x.leafText();
    else if (x.name === "Prospect") v_Prospect = x.leafText();
    else if (x.name === "Play") v_Play = x.leafText();
    else if (x.name === "Basin") v_Basin = x.leafText();
    else throw new CodecError(`OSDUIntegration: unexpected element ${x.name}`);
  }
  return {
    $type: "OSDUIntegration",
    LineageAssertions: v_LineageAssertions,
    OwnerGroup: v_OwnerGroup,
    ViewerGroup: v_ViewerGroup,
    LegalTags: v_LegalTags,
    OSDUGeoJSON: v_OSDUGeoJSON,
    WGS84Latitude: v_WGS84Latitude,
    WGS84Longitude: v_WGS84Longitude,
    WGS84LocationMetadata: v_WGS84LocationMetadata,
    Field: v_Field,
    Country: v_Country,
    State: v_State,
    County: v_County,
    City: v_City,
    Region: v_Region,
    District: v_District,
    Block: v_Block,
    Prospect: v_Prospect,
    Play: v_Play,
    Basin: v_Basin,
  };
}

function OSDULineageAssertion_toJson(o: m.OSDULineageAssertion): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.ID = rt.req(o.ID, "OSDULineageAssertion.ID");
  j.LineageRelationshipKind = rt.req(o.LineageRelationshipKind, "OSDULineageAssertion.LineageRelationshipKind");
  return j;
}

function OSDULineageAssertion_fromJson(j0: unknown): m.OSDULineageAssertion {
  const j = rt.jsonObject(j0, "OSDULineageAssertion");
  return {
    $type: "OSDULineageAssertion",
    ID: rt.jsonText(rt.get(j, "ID", "OSDULineageAssertion")),
    LineageRelationshipKind: rt.jsonEnum(rt.get(j, "LineageRelationshipKind", "OSDULineageAssertion"), E_OSDULineageRelationshipKind, "OSDULineageRelationshipKind") as m.OSDULineageRelationshipKind,
  };
}

function OSDULineageAssertion_toXml(o: m.OSDULineageAssertion, el: XmlElement): void {
  { const x = rt.req(o.ID, "OSDULineageAssertion.ID"); el.child(NAMESPACES.eml, "ID").text = x; }
  { const x = rt.req(o.LineageRelationshipKind, "OSDULineageAssertion.LineageRelationshipKind"); el.child(NAMESPACES.eml, "LineageRelationshipKind").text = x; }
}

function OSDULineageAssertion_fromXml(el: XmlElement): m.OSDULineageAssertion {
  let v_ID: string | undefined;
  let v_LineageRelationshipKind: m.OSDULineageRelationshipKind | undefined;
  for (const x of el.children) {
    if (x.name === "ID") v_ID = x.leafText();
    else if (x.name === "LineageRelationshipKind") v_LineageRelationshipKind = rt.textEnum(x.leafText(), E_OSDULineageRelationshipKind, "OSDULineageRelationshipKind") as m.OSDULineageRelationshipKind;
    else throw new CodecError(`OSDULineageAssertion: unexpected element ${x.name}`);
  }
  return {
    $type: "OSDULineageAssertion",
    ID: rt.req(v_ID, "OSDULineageAssertion.ID"),
    LineageRelationshipKind: rt.req(v_LineageRelationshipKind, "OSDULineageAssertion.LineageRelationshipKind"),
  };
}

function OSDUSpatialLocationIntegration_toJson(o: m.OSDUSpatialLocationIntegration): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.SpatialLocationCoordinatesDate)) j.SpatialLocationCoordinatesDate = o.SpatialLocationCoordinatesDate;
  if (rt.has(o.QuantitativeAccuracyBand)) j.QuantitativeAccuracyBand = o.QuantitativeAccuracyBand;
  if (rt.has(o.QualitativeSpatialAccuracyType)) j.QualitativeSpatialAccuracyType = o.QualitativeSpatialAccuracyType;
  if (rt.has(o.CoordinateQualityCheckPerformedBy)) j.CoordinateQualityCheckPerformedBy = o.CoordinateQualityCheckPerformedBy;
  if (rt.has(o.CoordinateQualityCheckDateTime)) j.CoordinateQualityCheckDateTime = o.CoordinateQualityCheckDateTime;
  if (o.CoordinateQualityCheckRemark && o.CoordinateQualityCheckRemark.length) j.CoordinateQualityCheckRemark = o.CoordinateQualityCheckRemark.map((x) => x);
  if (o.AppliedOperation && o.AppliedOperation.length) j.AppliedOperation = o.AppliedOperation.map((x) => x);
  return j;
}

function OSDUSpatialLocationIntegration_fromJson(j0: unknown): m.OSDUSpatialLocationIntegration {
  const j = rt.jsonObject(j0, "OSDUSpatialLocationIntegration");
  return {
    $type: "OSDUSpatialLocationIntegration",
    SpatialLocationCoordinatesDate: rt.has(j.SpatialLocationCoordinatesDate) ? rt.jsonText(j.SpatialLocationCoordinatesDate) : undefined,
    QuantitativeAccuracyBand: rt.has(j.QuantitativeAccuracyBand) ? rt.jsonText(j.QuantitativeAccuracyBand) : undefined,
    QualitativeSpatialAccuracyType: rt.has(j.QualitativeSpatialAccuracyType) ? rt.jsonText(j.QualitativeSpatialAccuracyType) : undefined,
    CoordinateQualityCheckPerformedBy: rt.has(j.CoordinateQualityCheckPerformedBy) ? rt.jsonText(j.CoordinateQualityCheckPerformedBy) : undefined,
    CoordinateQualityCheckDateTime: rt.has(j.CoordinateQualityCheckDateTime) ? rt.jsonText(j.CoordinateQualityCheckDateTime) : undefined,
    CoordinateQualityCheckRemark: rt.has(j.CoordinateQualityCheckRemark) ? rt.jsonList(j.CoordinateQualityCheckRemark).map((x) => rt.jsonText(x)) : [],
    AppliedOperation: rt.has(j.AppliedOperation) ? rt.jsonList(j.AppliedOperation).map((x) => rt.jsonText(x)) : [],
  };
}

function OSDUSpatialLocationIntegration_toXml(o: m.OSDUSpatialLocationIntegration, el: XmlElement): void {
  if (rt.has(o.SpatialLocationCoordinatesDate)) { const x = o.SpatialLocationCoordinatesDate; el.child(NAMESPACES.eml, "SpatialLocationCoordinatesDate").text = x; }
  if (rt.has(o.QuantitativeAccuracyBand)) { const x = o.QuantitativeAccuracyBand; el.child(NAMESPACES.eml, "QuantitativeAccuracyBand").text = x; }
  if (rt.has(o.QualitativeSpatialAccuracyType)) { const x = o.QualitativeSpatialAccuracyType; el.child(NAMESPACES.eml, "QualitativeSpatialAccuracyType").text = x; }
  if (rt.has(o.CoordinateQualityCheckPerformedBy)) { const x = o.CoordinateQualityCheckPerformedBy; el.child(NAMESPACES.eml, "CoordinateQualityCheckPerformedBy").text = x; }
  if (rt.has(o.CoordinateQualityCheckDateTime)) { const x = o.CoordinateQualityCheckDateTime; el.child(NAMESPACES.eml, "CoordinateQualityCheckDateTime").text = x; }
  for (const x of o.CoordinateQualityCheckRemark ?? []) el.child(NAMESPACES.eml, "CoordinateQualityCheckRemark").text = x;
  for (const x of o.AppliedOperation ?? []) el.child(NAMESPACES.eml, "AppliedOperation").text = x;
}

function OSDUSpatialLocationIntegration_fromXml(el: XmlElement): m.OSDUSpatialLocationIntegration {
  let v_SpatialLocationCoordinatesDate: string | undefined;
  let v_QuantitativeAccuracyBand: string | undefined;
  let v_QualitativeSpatialAccuracyType: string | undefined;
  let v_CoordinateQualityCheckPerformedBy: string | undefined;
  let v_CoordinateQualityCheckDateTime: string | undefined;
  const v_CoordinateQualityCheckRemark: string[] = [];
  const v_AppliedOperation: string[] = [];
  for (const x of el.children) {
    if (x.name === "SpatialLocationCoordinatesDate") v_SpatialLocationCoordinatesDate = x.leafText();
    else if (x.name === "QuantitativeAccuracyBand") v_QuantitativeAccuracyBand = x.leafText();
    else if (x.name === "QualitativeSpatialAccuracyType") v_QualitativeSpatialAccuracyType = x.leafText();
    else if (x.name === "CoordinateQualityCheckPerformedBy") v_CoordinateQualityCheckPerformedBy = x.leafText();
    else if (x.name === "CoordinateQualityCheckDateTime") v_CoordinateQualityCheckDateTime = x.leafText();
    else if (x.name === "CoordinateQualityCheckRemark") v_CoordinateQualityCheckRemark.push(x.leafText());
    else if (x.name === "AppliedOperation") v_AppliedOperation.push(x.leafText());
    else throw new CodecError(`OSDUSpatialLocationIntegration: unexpected element ${x.name}`);
  }
  return {
    $type: "OSDUSpatialLocationIntegration",
    SpatialLocationCoordinatesDate: v_SpatialLocationCoordinatesDate,
    QuantitativeAccuracyBand: v_QuantitativeAccuracyBand,
    QualitativeSpatialAccuracyType: v_QualitativeSpatialAccuracyType,
    CoordinateQualityCheckPerformedBy: v_CoordinateQualityCheckPerformedBy,
    CoordinateQualityCheckDateTime: v_CoordinateQualityCheckDateTime,
    CoordinateQualityCheckRemark: v_CoordinateQualityCheckRemark,
    AppliedOperation: v_AppliedOperation,
  };
}

function ObjectAlias_toJson(o: m.ObjectAlias): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Authority = rt.req(o.Authority, "ObjectAlias.Authority");
  j.Identifier = rt.req(o.Identifier, "ObjectAlias.Identifier");
  if (rt.has(o.IdentifierKind)) j.IdentifierKind = o.IdentifierKind;
  if (rt.has(o.Description)) j.Description = o.Description;
  if (rt.has(o.EffectiveDateTime)) j.EffectiveDateTime = o.EffectiveDateTime;
  if (rt.has(o.TerminationDateTime)) j.TerminationDateTime = o.TerminationDateTime;
  return j;
}

function ObjectAlias_fromJson(j0: unknown): m.ObjectAlias {
  const j = rt.jsonObject(j0, "ObjectAlias");
  return {
    $type: "ObjectAlias",
    Authority: rt.jsonText(rt.get(j, "Authority", "ObjectAlias")),
    Identifier: rt.jsonText(rt.get(j, "Identifier", "ObjectAlias")),
    IdentifierKind: rt.has(j.IdentifierKind) ? rt.jsonText(j.IdentifierKind) : undefined,
    Description: rt.has(j.Description) ? rt.jsonText(j.Description) : undefined,
    EffectiveDateTime: rt.has(j.EffectiveDateTime) ? rt.jsonText(j.EffectiveDateTime) : undefined,
    TerminationDateTime: rt.has(j.TerminationDateTime) ? rt.jsonText(j.TerminationDateTime) : undefined,
  };
}

function ObjectAlias_toXml(o: m.ObjectAlias, el: XmlElement): void {
  el.set("authority", rt.req(o.Authority, "ObjectAlias.Authority"));
  { const x = rt.req(o.Identifier, "ObjectAlias.Identifier"); el.child(NAMESPACES.eml, "Identifier").text = x; }
  if (rt.has(o.IdentifierKind)) { const x = o.IdentifierKind; el.child(NAMESPACES.eml, "IdentifierKind").text = x; }
  if (rt.has(o.Description)) { const x = o.Description; el.child(NAMESPACES.eml, "Description").text = x; }
  if (rt.has(o.EffectiveDateTime)) { const x = o.EffectiveDateTime; el.child(NAMESPACES.eml, "EffectiveDateTime").text = x; }
  if (rt.has(o.TerminationDateTime)) { const x = o.TerminationDateTime; el.child(NAMESPACES.eml, "TerminationDateTime").text = x; }
}

function ObjectAlias_fromXml(el: XmlElement): m.ObjectAlias {
  const v_Authority: string = rt.req(el.get("authority"), "ObjectAlias.authority");
  let v_Identifier: string | undefined;
  let v_IdentifierKind: string | undefined;
  let v_Description: string | undefined;
  let v_EffectiveDateTime: string | undefined;
  let v_TerminationDateTime: string | undefined;
  for (const x of el.children) {
    if (x.name === "Identifier") v_Identifier = x.leafText();
    else if (x.name === "IdentifierKind") v_IdentifierKind = x.leafText();
    else if (x.name === "Description") v_Description = x.leafText();
    else if (x.name === "EffectiveDateTime") v_EffectiveDateTime = x.leafText();
    else if (x.name === "TerminationDateTime") v_TerminationDateTime = x.leafText();
    else throw new CodecError(`ObjectAlias: unexpected element ${x.name}`);
  }
  return {
    $type: "ObjectAlias",
    Authority: v_Authority,
    Identifier: rt.req(v_Identifier, "ObjectAlias.Identifier"),
    IdentifierKind: v_IdentifierKind,
    Description: v_Description,
    EffectiveDateTime: v_EffectiveDateTime,
    TerminationDateTime: v_TerminationDateTime,
  };
}

function ObjectParameterKey_toJson(o: m.ObjectParameterKey): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.DataObject = DataObjectReference_toJson(rt.req(o.DataObject, "ObjectParameterKey.DataObject"));
  return j;
}

function ObjectParameterKey_fromJson(j0: unknown): m.ObjectParameterKey {
  const j = rt.jsonObject(j0, "ObjectParameterKey");
  return {
    $type: "ObjectParameterKey",
    DataObject: DataObjectReference_fromJson(rt.get(j, "DataObject", "ObjectParameterKey")),
  };
}

function ObjectParameterKey_toXml(o: m.ObjectParameterKey, el: XmlElement): void {
  { const x = rt.req(o.DataObject, "ObjectParameterKey.DataObject"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "DataObject")); }
}

function ObjectParameterKey_fromXml(el: XmlElement): m.ObjectParameterKey {
  let v_DataObject: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "DataObject") v_DataObject = DataObjectReference_fromXml(x);
    else throw new CodecError(`ObjectParameterKey: unexpected element ${x.name}`);
  }
  return {
    $type: "ObjectParameterKey",
    DataObject: rt.req(v_DataObject, "ObjectParameterKey.DataObject"),
  };
}

function ParameterTemplate_toJson(o: m.ParameterTemplate): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (o.AllowedKind && o.AllowedKind.length) j.AllowedKind = o.AllowedKind.map((x) => x);
  j.IsInput = rt.req(o.IsInput, "ParameterTemplate.IsInput");
  if (o.KeyConstraint && o.KeyConstraint.length) j.KeyConstraint = o.KeyConstraint.map((x) => x);
  j.IsOutput = rt.req(o.IsOutput, "ParameterTemplate.IsOutput");
  j.Title = rt.req(o.Title, "ParameterTemplate.Title");
  if (rt.has(o.DataObjectContentType)) j.DataObjectContentType = o.DataObjectContentType;
  j.MaxOccurs = rt.req(o.MaxOccurs, "ParameterTemplate.MaxOccurs");
  j.MinOccurs = rt.req(o.MinOccurs, "ParameterTemplate.MinOccurs");
  if (rt.has(o.Constraint)) j.Constraint = o.Constraint;
  if (o.DefaultValue && o.DefaultValue.length) j.DefaultValue = o.DefaultValue.map((x) => AbstractActivityParameter_toJson(x));
  return j;
}

function ParameterTemplate_fromJson(j0: unknown): m.ParameterTemplate {
  const j = rt.jsonObject(j0, "ParameterTemplate");
  return {
    $type: "ParameterTemplate",
    AllowedKind: rt.has(j.AllowedKind) ? rt.jsonList(j.AllowedKind).map((x) => rt.jsonEnum(x, E_ActivityParameterKind, "ActivityParameterKind") as m.ActivityParameterKind) : [],
    IsInput: rt.jsonBoolean(rt.get(j, "IsInput", "ParameterTemplate")),
    KeyConstraint: rt.has(j.KeyConstraint) ? rt.jsonList(j.KeyConstraint).map((x) => rt.jsonText(x)) : [],
    IsOutput: rt.jsonBoolean(rt.get(j, "IsOutput", "ParameterTemplate")),
    Title: rt.jsonText(rt.get(j, "Title", "ParameterTemplate")),
    DataObjectContentType: rt.has(j.DataObjectContentType) ? rt.jsonText(j.DataObjectContentType) : undefined,
    MaxOccurs: rt.jsonInteger(rt.get(j, "MaxOccurs", "ParameterTemplate")),
    MinOccurs: rt.jsonInteger(rt.get(j, "MinOccurs", "ParameterTemplate")),
    Constraint: rt.has(j.Constraint) ? rt.jsonText(j.Constraint) : undefined,
    DefaultValue: rt.has(j.DefaultValue) ? rt.jsonList(j.DefaultValue).map((x) => AbstractActivityParameter_fromJson(x)) : [],
  };
}

function ParameterTemplate_toXml(o: m.ParameterTemplate, el: XmlElement): void {
  for (const x of o.AllowedKind ?? []) el.child(NAMESPACES.eml, "AllowedKind").text = x;
  { const x = rt.req(o.IsInput, "ParameterTemplate.IsInput"); el.child(NAMESPACES.eml, "IsInput").text = rt.formatBoolean(x); }
  for (const x of o.KeyConstraint ?? []) el.child(NAMESPACES.eml, "KeyConstraint").text = x;
  { const x = rt.req(o.IsOutput, "ParameterTemplate.IsOutput"); el.child(NAMESPACES.eml, "IsOutput").text = rt.formatBoolean(x); }
  { const x = rt.req(o.Title, "ParameterTemplate.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.DataObjectContentType)) { const x = o.DataObjectContentType; el.child(NAMESPACES.eml, "DataObjectContentType").text = x; }
  { const x = rt.req(o.MaxOccurs, "ParameterTemplate.MaxOccurs"); el.child(NAMESPACES.eml, "MaxOccurs").text = rt.formatInteger(x); }
  { const x = rt.req(o.MinOccurs, "ParameterTemplate.MinOccurs"); el.child(NAMESPACES.eml, "MinOccurs").text = rt.formatInteger(x); }
  if (rt.has(o.Constraint)) { const x = o.Constraint; el.child(NAMESPACES.eml, "Constraint").text = x; }
  for (const x of o.DefaultValue ?? []) AbstractActivityParameter_toXml(x, el.child(NAMESPACES.eml, "DefaultValue"));
}

function ParameterTemplate_fromXml(el: XmlElement): m.ParameterTemplate {
  const v_AllowedKind: m.ActivityParameterKind[] = [];
  let v_IsInput: boolean | undefined;
  const v_KeyConstraint: string[] = [];
  let v_IsOutput: boolean | undefined;
  let v_Title: string | undefined;
  let v_DataObjectContentType: string | undefined;
  let v_MaxOccurs: number | undefined;
  let v_MinOccurs: number | undefined;
  let v_Constraint: string | undefined;
  const v_DefaultValue: m.AbstractActivityParameter[] = [];
  for (const x of el.children) {
    if (x.name === "AllowedKind") v_AllowedKind.push(rt.textEnum(x.leafText(), E_ActivityParameterKind, "ActivityParameterKind") as m.ActivityParameterKind);
    else if (x.name === "IsInput") v_IsInput = rt.parseBoolean(x.leafText());
    else if (x.name === "KeyConstraint") v_KeyConstraint.push(x.leafText());
    else if (x.name === "IsOutput") v_IsOutput = rt.parseBoolean(x.leafText());
    else if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "DataObjectContentType") v_DataObjectContentType = x.leafText();
    else if (x.name === "MaxOccurs") v_MaxOccurs = rt.parseInteger(x.leafText());
    else if (x.name === "MinOccurs") v_MinOccurs = rt.parseInteger(x.leafText());
    else if (x.name === "Constraint") v_Constraint = x.leafText();
    else if (x.name === "DefaultValue") v_DefaultValue.push(AbstractActivityParameter_fromXml(x));
    else throw new CodecError(`ParameterTemplate: unexpected element ${x.name}`);
  }
  return {
    $type: "ParameterTemplate",
    AllowedKind: v_AllowedKind,
    IsInput: rt.req(v_IsInput, "ParameterTemplate.IsInput"),
    KeyConstraint: v_KeyConstraint,
    IsOutput: rt.req(v_IsOutput, "ParameterTemplate.IsOutput"),
    Title: rt.req(v_Title, "ParameterTemplate.Title"),
    DataObjectContentType: v_DataObjectContentType,
    MaxOccurs: rt.req(v_MaxOccurs, "ParameterTemplate.MaxOccurs"),
    MinOccurs: rt.req(v_MinOccurs, "ParameterTemplate.MinOccurs"),
    Constraint: v_Constraint,
    DefaultValue: v_DefaultValue,
  };
}

function ProjectedCrs_toJson(o: m.ProjectedCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ProjectedCrs.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ProjectedCrs.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ProjectedCrs.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  j.AxisOrder = rt.req(o.AxisOrder, "ProjectedCrs.AxisOrder");
  j.AbstractProjectedCrs = AbstractProjectedCrs_toJson(rt.req(o.AbstractProjectedCrs, "ProjectedCrs.AbstractProjectedCrs"));
  return j;
}

function ProjectedCrs_fromJson(j0: unknown): m.ProjectedCrs {
  const j = rt.jsonObject(j0, "ProjectedCrs");
  return {
    $type: "ProjectedCrs",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ProjectedCrs")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ProjectedCrs")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ProjectedCrs")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    AxisOrder: rt.jsonEnum(rt.get(j, "AxisOrder", "ProjectedCrs"), E_AxisOrder2d, "AxisOrder2d") as m.AxisOrder2d,
    AbstractProjectedCrs: AbstractProjectedCrs_fromJson(rt.get(j, "AbstractProjectedCrs", "ProjectedCrs")),
  };
}

function ProjectedCrs_toXml(o: m.ProjectedCrs, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ProjectedCrs.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ProjectedCrs.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  if (rt.has(o.Uom)) el.set("uom", o.Uom);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ProjectedCrs.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  { const x = rt.req(o.AxisOrder, "ProjectedCrs.AxisOrder"); el.child(NAMESPACES.eml, "AxisOrder").text = x; }
  { const x = rt.req(o.AbstractProjectedCrs, "ProjectedCrs.AbstractProjectedCrs"); AbstractProjectedCrs_toXml(x, el.child(NAMESPACES.eml, "AbstractProjectedCrs")); }
}

function ProjectedCrs_fromXml(el: XmlElement): m.ProjectedCrs {
  const v_Uuid: string = rt.req(el.get("uuid"), "ProjectedCrs.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ProjectedCrs.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const a_Uom = el.get("uom");
  const v_Uom: string | undefined = a_Uom !== null ? a_Uom : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_AxisOrder: m.AxisOrder2d | undefined;
  let v_AbstractProjectedCrs: m.AbstractProjectedCrs | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "AxisOrder") v_AxisOrder = rt.textEnum(x.leafText(), E_AxisOrder2d, "AxisOrder2d") as m.AxisOrder2d;
    else if (x.name === "AbstractProjectedCrs") v_AbstractProjectedCrs = AbstractProjectedCrs_fromXml(x);
    else throw new CodecError(`ProjectedCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "ProjectedCrs",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Uom: v_Uom,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ProjectedCrs.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    AxisOrder: rt.req(v_AxisOrder, "ProjectedCrs.AxisOrder"),
    AbstractProjectedCrs: rt.req(v_AbstractProjectedCrs, "ProjectedCrs.AbstractProjectedCrs"),
  };
}

function ProjectedEpsgCrs_toJson(o: m.ProjectedEpsgCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.EpsgCode = rt.req(o.EpsgCode, "ProjectedEpsgCrs.EpsgCode");
  return j;
}

function ProjectedEpsgCrs_fromJson(j0: unknown): m.ProjectedEpsgCrs {
  const j = rt.jsonObject(j0, "ProjectedEpsgCrs");
  return {
    $type: "ProjectedEpsgCrs",
    EpsgCode: rt.jsonInteger(rt.get(j, "EpsgCode", "ProjectedEpsgCrs")),
  };
}

function ProjectedEpsgCrs_toXml(o: m.ProjectedEpsgCrs, el: XmlElement): void {
  { const x = rt.req(o.EpsgCode, "ProjectedEpsgCrs.EpsgCode"); el.child(NAMESPACES.eml, "EpsgCode").text = rt.formatInteger(x); }
}

function ProjectedEpsgCrs_fromXml(el: XmlElement): m.ProjectedEpsgCrs {
  let v_EpsgCode: number | undefined;
  for (const x of el.children) {
    if (x.name === "EpsgCode") v_EpsgCode = rt.parseInteger(x.leafText());
    else throw new CodecError(`ProjectedEpsgCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "ProjectedEpsgCrs",
    EpsgCode: rt.req(v_EpsgCode, "ProjectedEpsgCrs.EpsgCode"),
  };
}

function ProjectedLocalAuthorityCrs_toJson(o: m.ProjectedLocalAuthorityCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.LocalAuthorityCrsName = AuthorityQualifiedName_toJson(rt.req(o.LocalAuthorityCrsName, "ProjectedLocalAuthorityCrs.LocalAuthorityCrsName"));
  return j;
}

function ProjectedLocalAuthorityCrs_fromJson(j0: unknown): m.ProjectedLocalAuthorityCrs {
  const j = rt.jsonObject(j0, "ProjectedLocalAuthorityCrs");
  return {
    $type: "ProjectedLocalAuthorityCrs",
    LocalAuthorityCrsName: AuthorityQualifiedName_fromJson(rt.get(j, "LocalAuthorityCrsName", "ProjectedLocalAuthorityCrs")),
  };
}

function ProjectedLocalAuthorityCrs_toXml(o: m.ProjectedLocalAuthorityCrs, el: XmlElement): void {
  { const x = rt.req(o.LocalAuthorityCrsName, "ProjectedLocalAuthorityCrs.LocalAuthorityCrsName"); AuthorityQualifiedName_toXml(x, el.child(NAMESPACES.eml, "LocalAuthorityCrsName")); }
}

function ProjectedLocalAuthorityCrs_fromXml(el: XmlElement): m.ProjectedLocalAuthorityCrs {
  let v_LocalAuthorityCrsName: m.AuthorityQualifiedName | undefined;
  for (const x of el.children) {
    if (x.name === "LocalAuthorityCrsName") v_LocalAuthorityCrsName = AuthorityQualifiedName_fromXml(x);
    else throw new CodecError(`ProjectedLocalAuthorityCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "ProjectedLocalAuthorityCrs",
    LocalAuthorityCrsName: rt.req(v_LocalAuthorityCrsName, "ProjectedLocalAuthorityCrs.LocalAuthorityCrsName"),
  };
}

function ProjectedUnknownCrs_toJson(o: m.ProjectedUnknownCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Unknown = rt.req(o.Unknown, "ProjectedUnknownCrs.Unknown");
  return j;
}

function ProjectedUnknownCrs_fromJson(j0: unknown): m.ProjectedUnknownCrs {
  const j = rt.jsonObject(j0, "ProjectedUnknownCrs");
  return {
    $type: "ProjectedUnknownCrs",
    Unknown: rt.jsonText(rt.get(j, "Unknown", "ProjectedUnknownCrs")),
  };
}

function ProjectedUnknownCrs_toXml(o: m.ProjectedUnknownCrs, el: XmlElement): void {
  { const x = rt.req(o.Unknown, "ProjectedUnknownCrs.Unknown"); el.child(NAMESPACES.eml, "Unknown").text = x; }
}

function ProjectedUnknownCrs_fromXml(el: XmlElement): m.ProjectedUnknownCrs {
  let v_Unknown: string | undefined;
  for (const x of el.children) {
    if (x.name === "Unknown") v_Unknown = x.leafText();
    else throw new CodecError(`ProjectedUnknownCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "ProjectedUnknownCrs",
    Unknown: rt.req(v_Unknown, "ProjectedUnknownCrs.Unknown"),
  };
}

function ProjectedWktCrs_toJson(o: m.ProjectedWktCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.WellKnownText = rt.req(o.WellKnownText, "ProjectedWktCrs.WellKnownText");
  return j;
}

function ProjectedWktCrs_fromJson(j0: unknown): m.ProjectedWktCrs {
  const j = rt.jsonObject(j0, "ProjectedWktCrs");
  return {
    $type: "ProjectedWktCrs",
    WellKnownText: rt.jsonText(rt.get(j, "WellKnownText", "ProjectedWktCrs")),
  };
}

function ProjectedWktCrs_toXml(o: m.ProjectedWktCrs, el: XmlElement): void {
  { const x = rt.req(o.WellKnownText, "ProjectedWktCrs.WellKnownText"); el.child(NAMESPACES.eml, "WellKnownText").text = x; }
}

function ProjectedWktCrs_fromXml(el: XmlElement): m.ProjectedWktCrs {
  let v_WellKnownText: string | undefined;
  for (const x of el.children) {
    if (x.name === "WellKnownText") v_WellKnownText = x.leafText();
    else throw new CodecError(`ProjectedWktCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "ProjectedWktCrs",
    WellKnownText: rt.req(v_WellKnownText, "ProjectedWktCrs.WellKnownText"),
  };
}

function PropertyKind_toJson(o: m.PropertyKind): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "PropertyKind.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "PropertyKind.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "PropertyKind.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  j.IsAbstract = rt.req(o.IsAbstract, "PropertyKind.IsAbstract");
  if (rt.has(o.DeprecationDate)) j.DeprecationDate = o.DeprecationDate;
  j.QuantityClass = rt.req(o.QuantityClass, "PropertyKind.QuantityClass");
  if (rt.has(o.Parent)) j.Parent = DataObjectReference_toJson(o.Parent);
  return j;
}

function PropertyKind_fromJson(j0: unknown): m.PropertyKind {
  const j = rt.jsonObject(j0, "PropertyKind");
  return {
    $type: "PropertyKind",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "PropertyKind")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "PropertyKind")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "PropertyKind")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    IsAbstract: rt.jsonBoolean(rt.get(j, "IsAbstract", "PropertyKind")),
    DeprecationDate: rt.has(j.DeprecationDate) ? rt.jsonText(j.DeprecationDate) : undefined,
    QuantityClass: rt.jsonText(rt.get(j, "QuantityClass", "PropertyKind")),
    Parent: rt.has(j.Parent) ? DataObjectReference_fromJson(j.Parent) : undefined,
  };
}

function PropertyKind_toXml(o: m.PropertyKind, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "PropertyKind.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "PropertyKind.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "PropertyKind.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  { const x = rt.req(o.IsAbstract, "PropertyKind.IsAbstract"); el.child(NAMESPACES.eml, "IsAbstract").text = rt.formatBoolean(x); }
  if (rt.has(o.DeprecationDate)) { const x = o.DeprecationDate; el.child(NAMESPACES.eml, "DeprecationDate").text = x; }
  { const x = rt.req(o.QuantityClass, "PropertyKind.QuantityClass"); el.child(NAMESPACES.eml, "QuantityClass").text = x; }
  if (rt.has(o.Parent)) { const x = o.Parent; DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "Parent")); }
}

function PropertyKind_fromXml(el: XmlElement): m.PropertyKind {
  const v_Uuid: string = rt.req(el.get("uuid"), "PropertyKind.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "PropertyKind.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_IsAbstract: boolean | undefined;
  let v_DeprecationDate: string | undefined;
  let v_QuantityClass: string | undefined;
  let v_Parent: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "IsAbstract") v_IsAbstract = rt.parseBoolean(x.leafText());
    else if (x.name === "DeprecationDate") v_DeprecationDate = x.leafText();
    else if (x.name === "QuantityClass") v_QuantityClass = x.leafText();
    else if (x.name === "Parent") v_Parent = DataObjectReference_fromXml(x);
    else throw new CodecError(`PropertyKind: unexpected element ${x.name}`);
  }
  return {
    $type: "PropertyKind",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "PropertyKind.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    IsAbstract: rt.req(v_IsAbstract, "PropertyKind.IsAbstract"),
    DeprecationDate: v_DeprecationDate,
    QuantityClass: rt.req(v_QuantityClass, "PropertyKind.QuantityClass"),
    Parent: v_Parent,
  };
}

function SingleCollectionAssociation_toJson(o: m.SingleCollectionAssociation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.HomogeneousDatatype)) j.HomogeneousDatatype = o.HomogeneousDatatype;
  if (o.Dataobject && o.Dataobject.length) j.Dataobject = o.Dataobject.map((x) => DataObjectReference_toJson(x));
  j.Collection = DataObjectReference_toJson(rt.req(o.Collection, "SingleCollectionAssociation.Collection"));
  return j;
}

function SingleCollectionAssociation_fromJson(j0: unknown): m.SingleCollectionAssociation {
  const j = rt.jsonObject(j0, "SingleCollectionAssociation");
  return {
    $type: "SingleCollectionAssociation",
    HomogeneousDatatype: rt.has(j.HomogeneousDatatype) ? rt.jsonBoolean(j.HomogeneousDatatype) : undefined,
    Dataobject: rt.has(j.Dataobject) ? rt.jsonList(j.Dataobject).map((x) => DataObjectReference_fromJson(x)) : [],
    Collection: DataObjectReference_fromJson(rt.get(j, "Collection", "SingleCollectionAssociation")),
  };
}

function SingleCollectionAssociation_toXml(o: m.SingleCollectionAssociation, el: XmlElement): void {
  if (rt.has(o.HomogeneousDatatype)) { const x = o.HomogeneousDatatype; el.child(NAMESPACES.eml, "HomogeneousDatatype").text = rt.formatBoolean(x); }
  for (const x of o.Dataobject ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "Dataobject"));
  { const x = rt.req(o.Collection, "SingleCollectionAssociation.Collection"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "Collection")); }
}

function SingleCollectionAssociation_fromXml(el: XmlElement): m.SingleCollectionAssociation {
  let v_HomogeneousDatatype: boolean | undefined;
  const v_Dataobject: m.DataObjectReference[] = [];
  let v_Collection: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "HomogeneousDatatype") v_HomogeneousDatatype = rt.parseBoolean(x.leafText());
    else if (x.name === "Dataobject") v_Dataobject.push(DataObjectReference_fromXml(x));
    else if (x.name === "Collection") v_Collection = DataObjectReference_fromXml(x);
    else throw new CodecError(`SingleCollectionAssociation: unexpected element ${x.name}`);
  }
  return {
    $type: "SingleCollectionAssociation",
    HomogeneousDatatype: v_HomogeneousDatatype,
    Dataobject: v_Dataobject,
    Collection: rt.req(v_Collection, "SingleCollectionAssociation.Collection"),
  };
}

function StringArrayStatistics_toJson(o: m.StringArrayStatistics): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.ModePercentage)) j.ModePercentage = o.ModePercentage;
  if (rt.has(o.ValuesMode)) j.ValuesMode = o.ValuesMode;
  return j;
}

function StringArrayStatistics_fromJson(j0: unknown): m.StringArrayStatistics {
  const j = rt.jsonObject(j0, "StringArrayStatistics");
  return {
    $type: "StringArrayStatistics",
    ModePercentage: rt.has(j.ModePercentage) ? rt.jsonDouble(j.ModePercentage) : undefined,
    ValuesMode: rt.has(j.ValuesMode) ? rt.jsonText(j.ValuesMode) : undefined,
  };
}

function StringArrayStatistics_toXml(o: m.StringArrayStatistics, el: XmlElement): void {
  if (rt.has(o.ModePercentage)) { const x = o.ModePercentage; el.child(NAMESPACES.eml, "ModePercentage").text = rt.formatDouble(x); }
  if (rt.has(o.ValuesMode)) { const x = o.ValuesMode; el.child(NAMESPACES.eml, "ValuesMode").text = x; }
}

function StringArrayStatistics_fromXml(el: XmlElement): m.StringArrayStatistics {
  let v_ModePercentage: number | undefined;
  let v_ValuesMode: string | undefined;
  for (const x of el.children) {
    if (x.name === "ModePercentage") v_ModePercentage = rt.parseDouble(x.leafText());
    else if (x.name === "ValuesMode") v_ValuesMode = x.leafText();
    else throw new CodecError(`StringArrayStatistics: unexpected element ${x.name}`);
  }
  return {
    $type: "StringArrayStatistics",
    ModePercentage: v_ModePercentage,
    ValuesMode: v_ValuesMode,
  };
}

function StringMeasure_toJson(o: m.StringMeasure): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Uom)) j.Uom = o.Uom;
  j.Value = rt.req(o.Value, "StringMeasure.Value");
  return j;
}

function StringMeasure_fromJson(j0: unknown): m.StringMeasure {
  const j = rt.jsonObject(j0, "StringMeasure");
  return {
    $type: "StringMeasure",
    Uom: rt.has(j.Uom) ? rt.jsonText(j.Uom) : undefined,
    Value: rt.jsonText(rt.get(j, "Value", "StringMeasure")),
  };
}

function StringMeasure_toXml(o: m.StringMeasure, el: XmlElement): void {
  if (rt.has(o.Uom)) el.set("uom", o.Uom);
  el.text = rt.req(o.Value, "StringMeasure.Value");
}

function StringMeasure_fromXml(el: XmlElement): m.StringMeasure {
  const a_Uom = el.get("uom");
  const v_Uom: string | undefined = a_Uom !== null ? a_Uom : undefined;
  const v_Value: string = el.leafText();
  return {
    $type: "StringMeasure",
    Uom: v_Uom,
    Value: v_Value,
  };
}

function StringParameter_toJson(o: m.StringParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "StringParameter.Title");
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Selection)) j.Selection = o.Selection;
  j.IsUncertain = rt.req(o.IsUncertain, "StringParameter.IsUncertain");
  if (o.Key && o.Key.length) j.Key = o.Key.map((x) => AbstractParameterKey_toJson(x));
  j.Value = rt.req(o.Value, "StringParameter.Value");
  return j;
}

function StringParameter_fromJson(j0: unknown): m.StringParameter {
  const j = rt.jsonObject(j0, "StringParameter");
  return {
    $type: "StringParameter",
    Title: rt.jsonText(rt.get(j, "Title", "StringParameter")),
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Selection: rt.has(j.Selection) ? rt.jsonText(j.Selection) : undefined,
    IsUncertain: rt.jsonBoolean(rt.get(j, "IsUncertain", "StringParameter")),
    Key: rt.has(j.Key) ? rt.jsonList(j.Key).map((x) => AbstractParameterKey_fromJson(x)) : [],
    Value: rt.jsonText(rt.get(j, "Value", "StringParameter")),
  };
}

function StringParameter_toXml(o: m.StringParameter, el: XmlElement): void {
  { const x = rt.req(o.Title, "StringParameter.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Selection)) { const x = o.Selection; el.child(NAMESPACES.eml, "Selection").text = x; }
  { const x = rt.req(o.IsUncertain, "StringParameter.IsUncertain"); el.child(NAMESPACES.eml, "IsUncertain").text = rt.formatBoolean(x); }
  for (const x of o.Key ?? []) AbstractParameterKey_toXml(x, el.child(NAMESPACES.eml, "Key"));
  { const x = rt.req(o.Value, "StringParameter.Value"); el.child(NAMESPACES.eml, "Value").text = x; }
}

function StringParameter_fromXml(el: XmlElement): m.StringParameter {
  let v_Title: string | undefined;
  let v_Index: number | undefined;
  let v_Selection: string | undefined;
  let v_IsUncertain: boolean | undefined;
  const v_Key: m.AbstractParameterKey[] = [];
  let v_Value: string | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Selection") v_Selection = x.leafText();
    else if (x.name === "IsUncertain") v_IsUncertain = rt.parseBoolean(x.leafText());
    else if (x.name === "Key") v_Key.push(AbstractParameterKey_fromXml(x));
    else if (x.name === "Value") v_Value = x.leafText();
    else throw new CodecError(`StringParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "StringParameter",
    Title: rt.req(v_Title, "StringParameter.Title"),
    Index: v_Index,
    Selection: v_Selection,
    IsUncertain: rt.req(v_IsUncertain, "StringParameter.IsUncertain"),
    Key: v_Key,
    Value: rt.req(v_Value, "StringParameter.Value"),
  };
}

function StringParameterKey_toJson(o: m.StringParameterKey): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Value = rt.req(o.Value, "StringParameterKey.Value");
  return j;
}

function StringParameterKey_fromJson(j0: unknown): m.StringParameterKey {
  const j = rt.jsonObject(j0, "StringParameterKey");
  return {
    $type: "StringParameterKey",
    Value: rt.jsonText(rt.get(j, "Value", "StringParameterKey")),
  };
}

function StringParameterKey_toXml(o: m.StringParameterKey, el: XmlElement): void {
  { const x = rt.req(o.Value, "StringParameterKey.Value"); el.child(NAMESPACES.eml, "Value").text = x; }
}

function StringParameterKey_fromXml(el: XmlElement): m.StringParameterKey {
  let v_Value: string | undefined;
  for (const x of el.children) {
    if (x.name === "Value") v_Value = x.leafText();
    else throw new CodecError(`StringParameterKey: unexpected element ${x.name}`);
  }
  return {
    $type: "StringParameterKey",
    Value: rt.req(v_Value, "StringParameterKey.Value"),
  };
}

function TimeIndex_toJson(o: m.TimeIndex): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Index = rt.req(o.Index, "TimeIndex.Index");
  j.TimeSeries = DataObjectReference_toJson(rt.req(o.TimeSeries, "TimeIndex.TimeSeries"));
  return j;
}

function TimeIndex_fromJson(j0: unknown): m.TimeIndex {
  const j = rt.jsonObject(j0, "TimeIndex");
  return {
    $type: "TimeIndex",
    Index: rt.jsonInteger(rt.get(j, "Index", "TimeIndex")),
    TimeSeries: DataObjectReference_fromJson(rt.get(j, "TimeSeries", "TimeIndex")),
  };
}

function TimeIndex_toXml(o: m.TimeIndex, el: XmlElement): void {
  { const x = rt.req(o.Index, "TimeIndex.Index"); el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  { const x = rt.req(o.TimeSeries, "TimeIndex.TimeSeries"); DataObjectReference_toXml(x, el.child(NAMESPACES.eml, "TimeSeries")); }
}

function TimeIndex_fromXml(el: XmlElement): m.TimeIndex {
  let v_Index: number | undefined;
  let v_TimeSeries: m.DataObjectReference | undefined;
  for (const x of el.children) {
    if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "TimeSeries") v_TimeSeries = DataObjectReference_fromXml(x);
    else throw new CodecError(`TimeIndex: unexpected element ${x.name}`);
  }
  return {
    $type: "TimeIndex",
    Index: rt.req(v_Index, "TimeIndex.Index"),
    TimeSeries: rt.req(v_TimeSeries, "TimeIndex.TimeSeries"),
  };
}

function TimeIndexParameter_toJson(o: m.TimeIndexParameter): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Title = rt.req(o.Title, "TimeIndexParameter.Title");
  if (rt.has(o.Index)) j.Index = o.Index;
  if (rt.has(o.Selection)) j.Selection = o.Selection;
  j.IsUncertain = rt.req(o.IsUncertain, "TimeIndexParameter.IsUncertain");
  if (o.Key && o.Key.length) j.Key = o.Key.map((x) => AbstractParameterKey_toJson(x));
  j.TimeIndex = TimeIndex_toJson(rt.req(o.TimeIndex, "TimeIndexParameter.TimeIndex"));
  return j;
}

function TimeIndexParameter_fromJson(j0: unknown): m.TimeIndexParameter {
  const j = rt.jsonObject(j0, "TimeIndexParameter");
  return {
    $type: "TimeIndexParameter",
    Title: rt.jsonText(rt.get(j, "Title", "TimeIndexParameter")),
    Index: rt.has(j.Index) ? rt.jsonInteger(j.Index) : undefined,
    Selection: rt.has(j.Selection) ? rt.jsonText(j.Selection) : undefined,
    IsUncertain: rt.jsonBoolean(rt.get(j, "IsUncertain", "TimeIndexParameter")),
    Key: rt.has(j.Key) ? rt.jsonList(j.Key).map((x) => AbstractParameterKey_fromJson(x)) : [],
    TimeIndex: TimeIndex_fromJson(rt.get(j, "TimeIndex", "TimeIndexParameter")),
  };
}

function TimeIndexParameter_toXml(o: m.TimeIndexParameter, el: XmlElement): void {
  { const x = rt.req(o.Title, "TimeIndexParameter.Title"); el.child(NAMESPACES.eml, "Title").text = x; }
  if (rt.has(o.Index)) { const x = o.Index; el.child(NAMESPACES.eml, "Index").text = rt.formatInteger(x); }
  if (rt.has(o.Selection)) { const x = o.Selection; el.child(NAMESPACES.eml, "Selection").text = x; }
  { const x = rt.req(o.IsUncertain, "TimeIndexParameter.IsUncertain"); el.child(NAMESPACES.eml, "IsUncertain").text = rt.formatBoolean(x); }
  for (const x of o.Key ?? []) AbstractParameterKey_toXml(x, el.child(NAMESPACES.eml, "Key"));
  { const x = rt.req(o.TimeIndex, "TimeIndexParameter.TimeIndex"); TimeIndex_toXml(x, el.child(NAMESPACES.eml, "TimeIndex")); }
}

function TimeIndexParameter_fromXml(el: XmlElement): m.TimeIndexParameter {
  let v_Title: string | undefined;
  let v_Index: number | undefined;
  let v_Selection: string | undefined;
  let v_IsUncertain: boolean | undefined;
  const v_Key: m.AbstractParameterKey[] = [];
  let v_TimeIndex: m.TimeIndex | undefined;
  for (const x of el.children) {
    if (x.name === "Title") v_Title = x.leafText();
    else if (x.name === "Index") v_Index = rt.parseInteger(x.leafText());
    else if (x.name === "Selection") v_Selection = x.leafText();
    else if (x.name === "IsUncertain") v_IsUncertain = rt.parseBoolean(x.leafText());
    else if (x.name === "Key") v_Key.push(AbstractParameterKey_fromXml(x));
    else if (x.name === "TimeIndex") v_TimeIndex = TimeIndex_fromXml(x);
    else throw new CodecError(`TimeIndexParameter: unexpected element ${x.name}`);
  }
  return {
    $type: "TimeIndexParameter",
    Title: rt.req(v_Title, "TimeIndexParameter.Title"),
    Index: v_Index,
    Selection: v_Selection,
    IsUncertain: rt.req(v_IsUncertain, "TimeIndexParameter.IsUncertain"),
    Key: v_Key,
    TimeIndex: rt.req(v_TimeIndex, "TimeIndexParameter.TimeIndex"),
  };
}

function TimeIndexParameterKey_toJson(o: m.TimeIndexParameterKey): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.TimeIndex = TimeIndex_toJson(rt.req(o.TimeIndex, "TimeIndexParameterKey.TimeIndex"));
  return j;
}

function TimeIndexParameterKey_fromJson(j0: unknown): m.TimeIndexParameterKey {
  const j = rt.jsonObject(j0, "TimeIndexParameterKey");
  return {
    $type: "TimeIndexParameterKey",
    TimeIndex: TimeIndex_fromJson(rt.get(j, "TimeIndex", "TimeIndexParameterKey")),
  };
}

function TimeIndexParameterKey_toXml(o: m.TimeIndexParameterKey, el: XmlElement): void {
  { const x = rt.req(o.TimeIndex, "TimeIndexParameterKey.TimeIndex"); TimeIndex_toXml(x, el.child(NAMESPACES.eml, "TimeIndex")); }
}

function TimeIndexParameterKey_fromXml(el: XmlElement): m.TimeIndexParameterKey {
  let v_TimeIndex: m.TimeIndex | undefined;
  for (const x of el.children) {
    if (x.name === "TimeIndex") v_TimeIndex = TimeIndex_fromXml(x);
    else throw new CodecError(`TimeIndexParameterKey: unexpected element ${x.name}`);
  }
  return {
    $type: "TimeIndexParameterKey",
    TimeIndex: rt.req(v_TimeIndex, "TimeIndexParameterKey.TimeIndex"),
  };
}

function TimeSeries_toJson(o: m.TimeSeries): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "TimeSeries.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "TimeSeries.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "TimeSeries.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (o.Time && o.Time.length) j.Time = o.Time.map((x) => GeologicTime_toJson(x));
  if (rt.has(o.TimeStep)) j.TimeStep = AbstractIntegerArray_toJson(o.TimeStep);
  if (rt.has(o.TimeSeriesParentage)) j.TimeSeriesParentage = TimeSeriesParentage_toJson(o.TimeSeriesParentage);
  return j;
}

function TimeSeries_fromJson(j0: unknown): m.TimeSeries {
  const j = rt.jsonObject(j0, "TimeSeries");
  return {
    $type: "TimeSeries",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "TimeSeries")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "TimeSeries")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "TimeSeries")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Time: rt.has(j.Time) ? rt.jsonList(j.Time).map((x) => GeologicTime_fromJson(x)) : [],
    TimeStep: rt.has(j.TimeStep) ? AbstractIntegerArray_fromJson(j.TimeStep) : undefined,
    TimeSeriesParentage: rt.has(j.TimeSeriesParentage) ? TimeSeriesParentage_fromJson(j.TimeSeriesParentage) : undefined,
  };
}

function TimeSeries_toXml(o: m.TimeSeries, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "TimeSeries.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "TimeSeries.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "TimeSeries.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  for (const x of o.Time ?? []) GeologicTime_toXml(x, el.child(NAMESPACES.eml, "Time"));
  if (rt.has(o.TimeStep)) { const x = o.TimeStep; AbstractIntegerArray_toXml(x, el.child(NAMESPACES.eml, "TimeStep")); }
  if (rt.has(o.TimeSeriesParentage)) { const x = o.TimeSeriesParentage; TimeSeriesParentage_toXml(x, el.child(NAMESPACES.eml, "TimeSeriesParentage")); }
}

function TimeSeries_fromXml(el: XmlElement): m.TimeSeries {
  const v_Uuid: string = rt.req(el.get("uuid"), "TimeSeries.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "TimeSeries.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  const v_Time: m.GeologicTime[] = [];
  let v_TimeStep: m.AbstractIntegerArray | undefined;
  let v_TimeSeriesParentage: m.TimeSeriesParentage | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Time") v_Time.push(GeologicTime_fromXml(x));
    else if (x.name === "TimeStep") v_TimeStep = AbstractIntegerArray_fromXml(x);
    else if (x.name === "TimeSeriesParentage") v_TimeSeriesParentage = TimeSeriesParentage_fromXml(x);
    else throw new CodecError(`TimeSeries: unexpected element ${x.name}`);
  }
  return {
    $type: "TimeSeries",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "TimeSeries.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Time: v_Time,
    TimeStep: v_TimeStep,
    TimeSeriesParentage: v_TimeSeriesParentage,
  };
}

function TimeSeriesParentage_toJson(o: m.TimeSeriesParentage): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.HasOverlap = rt.req(o.HasOverlap, "TimeSeriesParentage.HasOverlap");
  j.ParentTimeIndex = TimeIndex_toJson(rt.req(o.ParentTimeIndex, "TimeSeriesParentage.ParentTimeIndex"));
  return j;
}

function TimeSeriesParentage_fromJson(j0: unknown): m.TimeSeriesParentage {
  const j = rt.jsonObject(j0, "TimeSeriesParentage");
  return {
    $type: "TimeSeriesParentage",
    HasOverlap: rt.jsonBoolean(rt.get(j, "HasOverlap", "TimeSeriesParentage")),
    ParentTimeIndex: TimeIndex_fromJson(rt.get(j, "ParentTimeIndex", "TimeSeriesParentage")),
  };
}

function TimeSeriesParentage_toXml(o: m.TimeSeriesParentage, el: XmlElement): void {
  { const x = rt.req(o.HasOverlap, "TimeSeriesParentage.HasOverlap"); el.child(NAMESPACES.eml, "HasOverlap").text = rt.formatBoolean(x); }
  { const x = rt.req(o.ParentTimeIndex, "TimeSeriesParentage.ParentTimeIndex"); TimeIndex_toXml(x, el.child(NAMESPACES.eml, "ParentTimeIndex")); }
}

function TimeSeriesParentage_fromXml(el: XmlElement): m.TimeSeriesParentage {
  let v_HasOverlap: boolean | undefined;
  let v_ParentTimeIndex: m.TimeIndex | undefined;
  for (const x of el.children) {
    if (x.name === "HasOverlap") v_HasOverlap = rt.parseBoolean(x.leafText());
    else if (x.name === "ParentTimeIndex") v_ParentTimeIndex = TimeIndex_fromXml(x);
    else throw new CodecError(`TimeSeriesParentage: unexpected element ${x.name}`);
  }
  return {
    $type: "TimeSeriesParentage",
    HasOverlap: rt.req(v_HasOverlap, "TimeSeriesParentage.HasOverlap"),
    ParentTimeIndex: rt.req(v_ParentTimeIndex, "TimeSeriesParentage.ParentTimeIndex"),
  };
}

function Vector_toJson(o: m.Vector): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Component1 = rt.req(o.Component1, "Vector.Component1");
  j.Component2 = rt.req(o.Component2, "Vector.Component2");
  j.Component3 = rt.req(o.Component3, "Vector.Component3");
  return j;
}

function Vector_fromJson(j0: unknown): m.Vector {
  const j = rt.jsonObject(j0, "Vector");
  return {
    $type: "Vector",
    Component1: rt.jsonDouble(rt.get(j, "Component1", "Vector")),
    Component2: rt.jsonDouble(rt.get(j, "Component2", "Vector")),
    Component3: rt.jsonDouble(rt.get(j, "Component3", "Vector")),
  };
}

function Vector_toXml(o: m.Vector, el: XmlElement): void {
  { const x = rt.req(o.Component1, "Vector.Component1"); el.child(NAMESPACES.eml, "Component1").text = rt.formatDouble(x); }
  { const x = rt.req(o.Component2, "Vector.Component2"); el.child(NAMESPACES.eml, "Component2").text = rt.formatDouble(x); }
  { const x = rt.req(o.Component3, "Vector.Component3"); el.child(NAMESPACES.eml, "Component3").text = rt.formatDouble(x); }
}

function Vector_fromXml(el: XmlElement): m.Vector {
  let v_Component1: number | undefined;
  let v_Component2: number | undefined;
  let v_Component3: number | undefined;
  for (const x of el.children) {
    if (x.name === "Component1") v_Component1 = rt.parseDouble(x.leafText());
    else if (x.name === "Component2") v_Component2 = rt.parseDouble(x.leafText());
    else if (x.name === "Component3") v_Component3 = rt.parseDouble(x.leafText());
    else throw new CodecError(`Vector: unexpected element ${x.name}`);
  }
  return {
    $type: "Vector",
    Component1: rt.req(v_Component1, "Vector.Component1"),
    Component2: rt.req(v_Component2, "Vector.Component2"),
    Component3: rt.req(v_Component3, "Vector.Component3"),
  };
}

function VerticalAxis_toJson(o: m.VerticalAxis): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Direction = rt.req(o.Direction, "VerticalAxis.Direction");
  j.Uom = rt.req(o.Uom, "VerticalAxis.Uom");
  j.IsTime = rt.req(o.IsTime, "VerticalAxis.IsTime");
  return j;
}

function VerticalAxis_fromJson(j0: unknown): m.VerticalAxis {
  const j = rt.jsonObject(j0, "VerticalAxis");
  return {
    $type: "VerticalAxis",
    Direction: rt.jsonEnum(rt.get(j, "Direction", "VerticalAxis"), E_VerticalDirection, "VerticalDirection") as m.VerticalDirection,
    Uom: rt.jsonText(rt.get(j, "Uom", "VerticalAxis")),
    IsTime: rt.jsonBoolean(rt.get(j, "IsTime", "VerticalAxis")),
  };
}

function VerticalAxis_toXml(o: m.VerticalAxis, el: XmlElement): void {
  { const x = rt.req(o.Direction, "VerticalAxis.Direction"); el.child(NAMESPACES.eml, "Direction").text = x; }
  { const x = rt.req(o.Uom, "VerticalAxis.Uom"); el.child(NAMESPACES.eml, "Uom").text = x; }
  { const x = rt.req(o.IsTime, "VerticalAxis.IsTime"); el.child(NAMESPACES.eml, "IsTime").text = rt.formatBoolean(x); }
}

function VerticalAxis_fromXml(el: XmlElement): m.VerticalAxis {
  let v_Direction: m.VerticalDirection | undefined;
  let v_Uom: string | undefined;
  let v_IsTime: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Direction") v_Direction = rt.textEnum(x.leafText(), E_VerticalDirection, "VerticalDirection") as m.VerticalDirection;
    else if (x.name === "Uom") v_Uom = x.leafText();
    else if (x.name === "IsTime") v_IsTime = rt.parseBoolean(x.leafText());
    else throw new CodecError(`VerticalAxis: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalAxis",
    Direction: rt.req(v_Direction, "VerticalAxis.Direction"),
    Uom: rt.req(v_Uom, "VerticalAxis.Uom"),
    IsTime: rt.req(v_IsTime, "VerticalAxis.IsTime"),
  };
}

function VerticalCrs_toJson(o: m.VerticalCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "VerticalCrs.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "VerticalCrs.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  j.Uom = rt.req(o.Uom, "VerticalCrs.Uom");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "VerticalCrs.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  j.Direction = rt.req(o.Direction, "VerticalCrs.Direction");
  j.AbstractVerticalCrs = AbstractVerticalCrs_toJson(rt.req(o.AbstractVerticalCrs, "VerticalCrs.AbstractVerticalCrs"));
  return j;
}

function VerticalCrs_fromJson(j0: unknown): m.VerticalCrs {
  const j = rt.jsonObject(j0, "VerticalCrs");
  return {
    $type: "VerticalCrs",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "VerticalCrs")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "VerticalCrs")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Uom: rt.jsonText(rt.get(j, "Uom", "VerticalCrs")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "VerticalCrs")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    Direction: rt.jsonEnum(rt.get(j, "Direction", "VerticalCrs"), E_VerticalDirection, "VerticalDirection") as m.VerticalDirection,
    AbstractVerticalCrs: AbstractVerticalCrs_fromJson(rt.get(j, "AbstractVerticalCrs", "VerticalCrs")),
  };
}

function VerticalCrs_toXml(o: m.VerticalCrs, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "VerticalCrs.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "VerticalCrs.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  el.set("uom", rt.req(o.Uom, "VerticalCrs.Uom"));
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "VerticalCrs.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  { const x = rt.req(o.Direction, "VerticalCrs.Direction"); el.child(NAMESPACES.eml, "Direction").text = x; }
  { const x = rt.req(o.AbstractVerticalCrs, "VerticalCrs.AbstractVerticalCrs"); AbstractVerticalCrs_toXml(x, el.child(NAMESPACES.eml, "AbstractVerticalCrs")); }
}

function VerticalCrs_fromXml(el: XmlElement): m.VerticalCrs {
  const v_Uuid: string = rt.req(el.get("uuid"), "VerticalCrs.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "VerticalCrs.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Uom: string = rt.req(el.get("uom"), "VerticalCrs.uom");
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_Direction: m.VerticalDirection | undefined;
  let v_AbstractVerticalCrs: m.AbstractVerticalCrs | undefined;
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "Direction") v_Direction = rt.textEnum(x.leafText(), E_VerticalDirection, "VerticalDirection") as m.VerticalDirection;
    else if (x.name === "AbstractVerticalCrs") v_AbstractVerticalCrs = AbstractVerticalCrs_fromXml(x);
    else throw new CodecError(`VerticalCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalCrs",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Uom: v_Uom,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "VerticalCrs.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    Direction: rt.req(v_Direction, "VerticalCrs.Direction"),
    AbstractVerticalCrs: rt.req(v_AbstractVerticalCrs, "VerticalCrs.AbstractVerticalCrs"),
  };
}

function VerticalEpsgCrs_toJson(o: m.VerticalEpsgCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.EpsgCode = rt.req(o.EpsgCode, "VerticalEpsgCrs.EpsgCode");
  return j;
}

function VerticalEpsgCrs_fromJson(j0: unknown): m.VerticalEpsgCrs {
  const j = rt.jsonObject(j0, "VerticalEpsgCrs");
  return {
    $type: "VerticalEpsgCrs",
    EpsgCode: rt.jsonInteger(rt.get(j, "EpsgCode", "VerticalEpsgCrs")),
  };
}

function VerticalEpsgCrs_toXml(o: m.VerticalEpsgCrs, el: XmlElement): void {
  { const x = rt.req(o.EpsgCode, "VerticalEpsgCrs.EpsgCode"); el.child(NAMESPACES.eml, "EpsgCode").text = rt.formatInteger(x); }
}

function VerticalEpsgCrs_fromXml(el: XmlElement): m.VerticalEpsgCrs {
  let v_EpsgCode: number | undefined;
  for (const x of el.children) {
    if (x.name === "EpsgCode") v_EpsgCode = rt.parseInteger(x.leafText());
    else throw new CodecError(`VerticalEpsgCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalEpsgCrs",
    EpsgCode: rt.req(v_EpsgCode, "VerticalEpsgCrs.EpsgCode"),
  };
}

function VerticalLocalAuthorityCrs_toJson(o: m.VerticalLocalAuthorityCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.LocalAuthorityCrsName = AuthorityQualifiedName_toJson(rt.req(o.LocalAuthorityCrsName, "VerticalLocalAuthorityCrs.LocalAuthorityCrsName"));
  return j;
}

function VerticalLocalAuthorityCrs_fromJson(j0: unknown): m.VerticalLocalAuthorityCrs {
  const j = rt.jsonObject(j0, "VerticalLocalAuthorityCrs");
  return {
    $type: "VerticalLocalAuthorityCrs",
    LocalAuthorityCrsName: AuthorityQualifiedName_fromJson(rt.get(j, "LocalAuthorityCrsName", "VerticalLocalAuthorityCrs")),
  };
}

function VerticalLocalAuthorityCrs_toXml(o: m.VerticalLocalAuthorityCrs, el: XmlElement): void {
  { const x = rt.req(o.LocalAuthorityCrsName, "VerticalLocalAuthorityCrs.LocalAuthorityCrsName"); AuthorityQualifiedName_toXml(x, el.child(NAMESPACES.eml, "LocalAuthorityCrsName")); }
}

function VerticalLocalAuthorityCrs_fromXml(el: XmlElement): m.VerticalLocalAuthorityCrs {
  let v_LocalAuthorityCrsName: m.AuthorityQualifiedName | undefined;
  for (const x of el.children) {
    if (x.name === "LocalAuthorityCrsName") v_LocalAuthorityCrsName = AuthorityQualifiedName_fromXml(x);
    else throw new CodecError(`VerticalLocalAuthorityCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalLocalAuthorityCrs",
    LocalAuthorityCrsName: rt.req(v_LocalAuthorityCrsName, "VerticalLocalAuthorityCrs.LocalAuthorityCrsName"),
  };
}

function VerticalUnknownCrs_toJson(o: m.VerticalUnknownCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Unknown = rt.req(o.Unknown, "VerticalUnknownCrs.Unknown");
  return j;
}

function VerticalUnknownCrs_fromJson(j0: unknown): m.VerticalUnknownCrs {
  const j = rt.jsonObject(j0, "VerticalUnknownCrs");
  return {
    $type: "VerticalUnknownCrs",
    Unknown: rt.jsonText(rt.get(j, "Unknown", "VerticalUnknownCrs")),
  };
}

function VerticalUnknownCrs_toXml(o: m.VerticalUnknownCrs, el: XmlElement): void {
  { const x = rt.req(o.Unknown, "VerticalUnknownCrs.Unknown"); el.child(NAMESPACES.eml, "Unknown").text = x; }
}

function VerticalUnknownCrs_fromXml(el: XmlElement): m.VerticalUnknownCrs {
  let v_Unknown: string | undefined;
  for (const x of el.children) {
    if (x.name === "Unknown") v_Unknown = x.leafText();
    else throw new CodecError(`VerticalUnknownCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalUnknownCrs",
    Unknown: rt.req(v_Unknown, "VerticalUnknownCrs.Unknown"),
  };
}

function VerticalWktCrs_toJson(o: m.VerticalWktCrs): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.WellKnownText = rt.req(o.WellKnownText, "VerticalWktCrs.WellKnownText");
  return j;
}

function VerticalWktCrs_fromJson(j0: unknown): m.VerticalWktCrs {
  const j = rt.jsonObject(j0, "VerticalWktCrs");
  return {
    $type: "VerticalWktCrs",
    WellKnownText: rt.jsonText(rt.get(j, "WellKnownText", "VerticalWktCrs")),
  };
}

function VerticalWktCrs_toXml(o: m.VerticalWktCrs, el: XmlElement): void {
  { const x = rt.req(o.WellKnownText, "VerticalWktCrs.WellKnownText"); el.child(NAMESPACES.eml, "WellKnownText").text = x; }
}

function VerticalWktCrs_fromXml(el: XmlElement): m.VerticalWktCrs {
  let v_WellKnownText: string | undefined;
  for (const x of el.children) {
    if (x.name === "WellKnownText") v_WellKnownText = x.leafText();
    else throw new CodecError(`VerticalWktCrs: unexpected element ${x.name}`);
  }
  return {
    $type: "VerticalWktCrs",
    WellKnownText: rt.req(v_WellKnownText, "VerticalWktCrs.WellKnownText"),
  };
}

function Color_toJson(o: m.Color): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Red = rt.req(o.Red, "Color.Red");
  j.Green = rt.req(o.Green, "Color.Green");
  j.Blue = rt.req(o.Blue, "Color.Blue");
  if (rt.has(o.Alpha)) j.Alpha = o.Alpha;
  if (rt.has(o.Title)) j.Title = o.Title;
  return j;
}

function Color_fromJson(j0: unknown): m.Color {
  const j = rt.jsonObject(j0, "Color");
  return {
    $type: "Color",
    Red: rt.jsonDouble(rt.get(j, "Red", "Color")),
    Green: rt.jsonDouble(rt.get(j, "Green", "Color")),
    Blue: rt.jsonDouble(rt.get(j, "Blue", "Color")),
    Alpha: rt.has(j.Alpha) ? rt.jsonDouble(j.Alpha) : undefined,
    Title: rt.has(j.Title) ? rt.jsonText(j.Title) : undefined,
  };
}

function Color_toXml(o: m.Color, el: XmlElement): void {
  { const x = rt.req(o.Red, "Color.Red"); el.child(NAMESPACES.resqml, "Red").text = rt.formatDouble(x); }
  { const x = rt.req(o.Green, "Color.Green"); el.child(NAMESPACES.resqml, "Green").text = rt.formatDouble(x); }
  { const x = rt.req(o.Blue, "Color.Blue"); el.child(NAMESPACES.resqml, "Blue").text = rt.formatDouble(x); }
  if (rt.has(o.Alpha)) { const x = o.Alpha; el.child(NAMESPACES.resqml, "Alpha").text = rt.formatDouble(x); }
  if (rt.has(o.Title)) { const x = o.Title; el.child(NAMESPACES.resqml, "Title").text = x; }
}

function Color_fromXml(el: XmlElement): m.Color {
  let v_Red: number | undefined;
  let v_Green: number | undefined;
  let v_Blue: number | undefined;
  let v_Alpha: number | undefined;
  let v_Title: string | undefined;
  for (const x of el.children) {
    if (x.name === "Red") v_Red = rt.parseDouble(x.leafText());
    else if (x.name === "Green") v_Green = rt.parseDouble(x.leafText());
    else if (x.name === "Blue") v_Blue = rt.parseDouble(x.leafText());
    else if (x.name === "Alpha") v_Alpha = rt.parseDouble(x.leafText());
    else if (x.name === "Title") v_Title = x.leafText();
    else throw new CodecError(`Color: unexpected element ${x.name}`);
  }
  return {
    $type: "Color",
    Red: rt.req(v_Red, "Color.Red"),
    Green: rt.req(v_Green, "Color.Green"),
    Blue: rt.req(v_Blue, "Color.Blue"),
    Alpha: v_Alpha,
    Title: v_Title,
  };
}

function ColorMapEntry_toJson(o: m.ColorMapEntry): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Position = rt.req(o.Position, "ColorMapEntry.Position");
  j.Color = Color_toJson(rt.req(o.Color, "ColorMapEntry.Color"));
  return j;
}

function ColorMapEntry_fromJson(j0: unknown): m.ColorMapEntry {
  const j = rt.jsonObject(j0, "ColorMapEntry");
  return {
    $type: "ColorMapEntry",
    Position: rt.jsonDouble(rt.get(j, "Position", "ColorMapEntry")),
    Color: Color_fromJson(rt.get(j, "Color", "ColorMapEntry")),
  };
}

function ColorMapEntry_toXml(o: m.ColorMapEntry, el: XmlElement): void {
  { const x = rt.req(o.Position, "ColorMapEntry.Position"); el.child(NAMESPACES.resqml, "Position").text = rt.formatDouble(x); }
  { const x = rt.req(o.Color, "ColorMapEntry.Color"); Color_toXml(x, el.child(NAMESPACES.resqml, "Color")); }
}

function ColorMapEntry_fromXml(el: XmlElement): m.ColorMapEntry {
  let v_Position: number | undefined;
  let v_Color: m.Color | undefined;
  for (const x of el.children) {
    if (x.name === "Position") v_Position = rt.parseDouble(x.leafText());
    else if (x.name === "Color") v_Color = Color_fromXml(x);
    else throw new CodecError(`ColorMapEntry: unexpected element ${x.name}`);
  }
  return {
    $type: "ColorMapEntry",
    Position: rt.req(v_Position, "ColorMapEntry.Position"),
    Color: rt.req(v_Color, "ColorMapEntry.Color"),
  };
}

function ColorMap_toJson(o: m.ColorMap): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ColorMap.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "ColorMap.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "ColorMap.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  j.Kind = rt.req(o.Kind, "ColorMap.Kind");
  if (rt.has(o.InterpolationDomain)) j.InterpolationDomain = o.InterpolationDomain;
  if (rt.has(o.InterpolationMethod)) j.InterpolationMethod = o.InterpolationMethod;
  if (rt.has(o.NullColor)) j.NullColor = Color_toJson(o.NullColor);
  if (rt.has(o.AboveMaxColor)) j.AboveMaxColor = Color_toJson(o.AboveMaxColor);
  if (rt.has(o.BelowMinColor)) j.BelowMinColor = Color_toJson(o.BelowMinColor);
  if (o.Entry && o.Entry.length) j.Entry = o.Entry.map((x) => ColorMapEntry_toJson(x));
  return j;
}

function ColorMap_fromJson(j0: unknown): m.ColorMap {
  const j = rt.jsonObject(j0, "ColorMap");
  return {
    $type: "ColorMap",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ColorMap")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "ColorMap")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "ColorMap")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    Kind: rt.jsonEnum(rt.get(j, "Kind", "ColorMap"), E_ColorMapKind, "ColorMapKind") as m.ColorMapKind,
    InterpolationDomain: rt.has(j.InterpolationDomain) ? rt.jsonEnum(j.InterpolationDomain, E_ColorInterpolationDomain, "ColorInterpolationDomain") as m.ColorInterpolationDomain : undefined,
    InterpolationMethod: rt.has(j.InterpolationMethod) ? rt.jsonEnum(j.InterpolationMethod, E_ColorInterpolationMethod, "ColorInterpolationMethod") as m.ColorInterpolationMethod : undefined,
    NullColor: rt.has(j.NullColor) ? Color_fromJson(j.NullColor) : undefined,
    AboveMaxColor: rt.has(j.AboveMaxColor) ? Color_fromJson(j.AboveMaxColor) : undefined,
    BelowMinColor: rt.has(j.BelowMinColor) ? Color_fromJson(j.BelowMinColor) : undefined,
    Entry: rt.has(j.Entry) ? rt.jsonList(j.Entry).map((x) => ColorMapEntry_fromJson(x)) : [],
  };
}

function ColorMap_toXml(o: m.ColorMap, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "ColorMap.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "ColorMap.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "ColorMap.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  { const x = rt.req(o.Kind, "ColorMap.Kind"); el.child(NAMESPACES.resqml, "Kind").text = x; }
  if (rt.has(o.InterpolationDomain)) { const x = o.InterpolationDomain; el.child(NAMESPACES.resqml, "InterpolationDomain").text = x; }
  if (rt.has(o.InterpolationMethod)) { const x = o.InterpolationMethod; el.child(NAMESPACES.resqml, "InterpolationMethod").text = x; }
  if (rt.has(o.NullColor)) { const x = o.NullColor; Color_toXml(x, el.child(NAMESPACES.resqml, "NullColor")); }
  if (rt.has(o.AboveMaxColor)) { const x = o.AboveMaxColor; Color_toXml(x, el.child(NAMESPACES.resqml, "AboveMaxColor")); }
  if (rt.has(o.BelowMinColor)) { const x = o.BelowMinColor; Color_toXml(x, el.child(NAMESPACES.resqml, "BelowMinColor")); }
  for (const x of o.Entry ?? []) ColorMapEntry_toXml(x, el.child(NAMESPACES.resqml, "Entry"));
}

function ColorMap_fromXml(el: XmlElement): m.ColorMap {
  const v_Uuid: string = rt.req(el.get("uuid"), "ColorMap.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "ColorMap.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  let v_Kind: m.ColorMapKind | undefined;
  let v_InterpolationDomain: m.ColorInterpolationDomain | undefined;
  let v_InterpolationMethod: m.ColorInterpolationMethod | undefined;
  let v_NullColor: m.Color | undefined;
  let v_AboveMaxColor: m.Color | undefined;
  let v_BelowMinColor: m.Color | undefined;
  const v_Entry: m.ColorMapEntry[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "Kind") v_Kind = rt.textEnum(x.leafText(), E_ColorMapKind, "ColorMapKind") as m.ColorMapKind;
    else if (x.name === "InterpolationDomain") v_InterpolationDomain = rt.textEnum(x.leafText(), E_ColorInterpolationDomain, "ColorInterpolationDomain") as m.ColorInterpolationDomain;
    else if (x.name === "InterpolationMethod") v_InterpolationMethod = rt.textEnum(x.leafText(), E_ColorInterpolationMethod, "ColorInterpolationMethod") as m.ColorInterpolationMethod;
    else if (x.name === "NullColor") v_NullColor = Color_fromXml(x);
    else if (x.name === "AboveMaxColor") v_AboveMaxColor = Color_fromXml(x);
    else if (x.name === "BelowMinColor") v_BelowMinColor = Color_fromXml(x);
    else if (x.name === "Entry") v_Entry.push(ColorMapEntry_fromXml(x));
    else throw new CodecError(`ColorMap: unexpected element ${x.name}`);
  }
  return {
    $type: "ColorMap",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "ColorMap.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    Kind: rt.req(v_Kind, "ColorMap.Kind"),
    InterpolationDomain: v_InterpolationDomain,
    InterpolationMethod: v_InterpolationMethod,
    NullColor: v_NullColor,
    AboveMaxColor: v_AboveMaxColor,
    BelowMinColor: v_BelowMinColor,
    Entry: v_Entry,
  };
}

function ValueMapping_toJson(o: m.ValueMapping): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Property)) j.Property = DataObjectReference_toJson(o.Property);
  if (rt.has(o.ValueVectorIndex)) j.ValueVectorIndex = o.ValueVectorIndex;
  if (rt.has(o.MinValue)) j.MinValue = o.MinValue;
  if (rt.has(o.MaxValue)) j.MaxValue = o.MaxValue;
  if (rt.has(o.UseLogarithmicMapping)) j.UseLogarithmicMapping = o.UseLogarithmicMapping;
  if (rt.has(o.UseReverseMapping)) j.UseReverseMapping = o.UseReverseMapping;
  return j;
}

function ValueMapping_fromJson(j0: unknown): m.ValueMapping {
  const j = rt.jsonObject(j0, "ValueMapping");
  return {
    $type: "ValueMapping",
    Property: rt.has(j.Property) ? DataObjectReference_fromJson(j.Property) : undefined,
    ValueVectorIndex: rt.has(j.ValueVectorIndex) ? rt.jsonInteger(j.ValueVectorIndex) : undefined,
    MinValue: rt.has(j.MinValue) ? rt.jsonDouble(j.MinValue) : undefined,
    MaxValue: rt.has(j.MaxValue) ? rt.jsonDouble(j.MaxValue) : undefined,
    UseLogarithmicMapping: rt.has(j.UseLogarithmicMapping) ? rt.jsonBoolean(j.UseLogarithmicMapping) : undefined,
    UseReverseMapping: rt.has(j.UseReverseMapping) ? rt.jsonBoolean(j.UseReverseMapping) : undefined,
  };
}

function ValueMapping_toXml(o: m.ValueMapping, el: XmlElement): void {
  if (rt.has(o.Property)) { const x = o.Property; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Property")); }
  if (rt.has(o.ValueVectorIndex)) { const x = o.ValueVectorIndex; el.child(NAMESPACES.resqml, "ValueVectorIndex").text = rt.formatInteger(x); }
  if (rt.has(o.MinValue)) { const x = o.MinValue; el.child(NAMESPACES.resqml, "MinValue").text = rt.formatDouble(x); }
  if (rt.has(o.MaxValue)) { const x = o.MaxValue; el.child(NAMESPACES.resqml, "MaxValue").text = rt.formatDouble(x); }
  if (rt.has(o.UseLogarithmicMapping)) { const x = o.UseLogarithmicMapping; el.child(NAMESPACES.resqml, "UseLogarithmicMapping").text = rt.formatBoolean(x); }
  if (rt.has(o.UseReverseMapping)) { const x = o.UseReverseMapping; el.child(NAMESPACES.resqml, "UseReverseMapping").text = rt.formatBoolean(x); }
}

function ValueMapping_fromXml(el: XmlElement): m.ValueMapping {
  let v_Property: m.DataObjectReference | undefined;
  let v_ValueVectorIndex: number | undefined;
  let v_MinValue: number | undefined;
  let v_MaxValue: number | undefined;
  let v_UseLogarithmicMapping: boolean | undefined;
  let v_UseReverseMapping: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Property") v_Property = DataObjectReference_fromXml(x);
    else if (x.name === "ValueVectorIndex") v_ValueVectorIndex = rt.parseInteger(x.leafText());
    else if (x.name === "MinValue") v_MinValue = rt.parseDouble(x.leafText());
    else if (x.name === "MaxValue") v_MaxValue = rt.parseDouble(x.leafText());
    else if (x.name === "UseLogarithmicMapping") v_UseLogarithmicMapping = rt.parseBoolean(x.leafText());
    else if (x.name === "UseReverseMapping") v_UseReverseMapping = rt.parseBoolean(x.leafText());
    else throw new CodecError(`ValueMapping: unexpected element ${x.name}`);
  }
  return {
    $type: "ValueMapping",
    Property: v_Property,
    ValueVectorIndex: v_ValueVectorIndex,
    MinValue: v_MinValue,
    MaxValue: v_MaxValue,
    UseLogarithmicMapping: v_UseLogarithmicMapping,
    UseReverseMapping: v_UseReverseMapping,
  };
}

function ColorChannel_toJson(o: m.ColorChannel): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.ConstantColor)) j.ConstantColor = Color_toJson(o.ConstantColor);
  if (rt.has(o.ColorMap)) j.ColorMap = DataObjectReference_toJson(o.ColorMap);
  if (rt.has(o.Mapping)) j.Mapping = ValueMapping_toJson(o.Mapping);
  return j;
}

function ColorChannel_fromJson(j0: unknown): m.ColorChannel {
  const j = rt.jsonObject(j0, "ColorChannel");
  return {
    $type: "ColorChannel",
    ConstantColor: rt.has(j.ConstantColor) ? Color_fromJson(j.ConstantColor) : undefined,
    ColorMap: rt.has(j.ColorMap) ? DataObjectReference_fromJson(j.ColorMap) : undefined,
    Mapping: rt.has(j.Mapping) ? ValueMapping_fromJson(j.Mapping) : undefined,
  };
}

function ColorChannel_toXml(o: m.ColorChannel, el: XmlElement): void {
  if (rt.has(o.ConstantColor)) { const x = o.ConstantColor; Color_toXml(x, el.child(NAMESPACES.resqml, "ConstantColor")); }
  if (rt.has(o.ColorMap)) { const x = o.ColorMap; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "ColorMap")); }
  if (rt.has(o.Mapping)) { const x = o.Mapping; ValueMapping_toXml(x, el.child(NAMESPACES.resqml, "Mapping")); }
}

function ColorChannel_fromXml(el: XmlElement): m.ColorChannel {
  let v_ConstantColor: m.Color | undefined;
  let v_ColorMap: m.DataObjectReference | undefined;
  let v_Mapping: m.ValueMapping | undefined;
  for (const x of el.children) {
    if (x.name === "ConstantColor") v_ConstantColor = Color_fromXml(x);
    else if (x.name === "ColorMap") v_ColorMap = DataObjectReference_fromXml(x);
    else if (x.name === "Mapping") v_Mapping = ValueMapping_fromXml(x);
    else throw new CodecError(`ColorChannel: unexpected element ${x.name}`);
  }
  return {
    $type: "ColorChannel",
    ConstantColor: v_ConstantColor,
    ColorMap: v_ColorMap,
    Mapping: v_Mapping,
  };
}

function AlphaStop_toJson(o: m.AlphaStop): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Position = rt.req(o.Position, "AlphaStop.Position");
  j.Alpha = rt.req(o.Alpha, "AlphaStop.Alpha");
  return j;
}

function AlphaStop_fromJson(j0: unknown): m.AlphaStop {
  const j = rt.jsonObject(j0, "AlphaStop");
  return {
    $type: "AlphaStop",
    Position: rt.jsonDouble(rt.get(j, "Position", "AlphaStop")),
    Alpha: rt.jsonDouble(rt.get(j, "Alpha", "AlphaStop")),
  };
}

function AlphaStop_toXml(o: m.AlphaStop, el: XmlElement): void {
  { const x = rt.req(o.Position, "AlphaStop.Position"); el.child(NAMESPACES.resqml, "Position").text = rt.formatDouble(x); }
  { const x = rt.req(o.Alpha, "AlphaStop.Alpha"); el.child(NAMESPACES.resqml, "Alpha").text = rt.formatDouble(x); }
}

function AlphaStop_fromXml(el: XmlElement): m.AlphaStop {
  let v_Position: number | undefined;
  let v_Alpha: number | undefined;
  for (const x of el.children) {
    if (x.name === "Position") v_Position = rt.parseDouble(x.leafText());
    else if (x.name === "Alpha") v_Alpha = rt.parseDouble(x.leafText());
    else throw new CodecError(`AlphaStop: unexpected element ${x.name}`);
  }
  return {
    $type: "AlphaStop",
    Position: rt.req(v_Position, "AlphaStop.Position"),
    Alpha: rt.req(v_Alpha, "AlphaStop.Alpha"),
  };
}

function AlphaChannel_toJson(o: m.AlphaChannel): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Constant)) j.Constant = o.Constant;
  if (o.Stop && o.Stop.length) j.Stop = o.Stop.map((x) => AlphaStop_toJson(x));
  if (rt.has(o.Mapping)) j.Mapping = ValueMapping_toJson(o.Mapping);
  if (rt.has(o.OverwriteColorAlpha)) j.OverwriteColorAlpha = o.OverwriteColorAlpha;
  return j;
}

function AlphaChannel_fromJson(j0: unknown): m.AlphaChannel {
  const j = rt.jsonObject(j0, "AlphaChannel");
  return {
    $type: "AlphaChannel",
    Constant: rt.has(j.Constant) ? rt.jsonDouble(j.Constant) : undefined,
    Stop: rt.has(j.Stop) ? rt.jsonList(j.Stop).map((x) => AlphaStop_fromJson(x)) : [],
    Mapping: rt.has(j.Mapping) ? ValueMapping_fromJson(j.Mapping) : undefined,
    OverwriteColorAlpha: rt.has(j.OverwriteColorAlpha) ? rt.jsonBoolean(j.OverwriteColorAlpha) : undefined,
  };
}

function AlphaChannel_toXml(o: m.AlphaChannel, el: XmlElement): void {
  if (rt.has(o.Constant)) { const x = o.Constant; el.child(NAMESPACES.resqml, "Constant").text = rt.formatDouble(x); }
  for (const x of o.Stop ?? []) AlphaStop_toXml(x, el.child(NAMESPACES.resqml, "Stop"));
  if (rt.has(o.Mapping)) { const x = o.Mapping; ValueMapping_toXml(x, el.child(NAMESPACES.resqml, "Mapping")); }
  if (rt.has(o.OverwriteColorAlpha)) { const x = o.OverwriteColorAlpha; el.child(NAMESPACES.resqml, "OverwriteColorAlpha").text = rt.formatBoolean(x); }
}

function AlphaChannel_fromXml(el: XmlElement): m.AlphaChannel {
  let v_Constant: number | undefined;
  const v_Stop: m.AlphaStop[] = [];
  let v_Mapping: m.ValueMapping | undefined;
  let v_OverwriteColorAlpha: boolean | undefined;
  for (const x of el.children) {
    if (x.name === "Constant") v_Constant = rt.parseDouble(x.leafText());
    else if (x.name === "Stop") v_Stop.push(AlphaStop_fromXml(x));
    else if (x.name === "Mapping") v_Mapping = ValueMapping_fromXml(x);
    else if (x.name === "OverwriteColorAlpha") v_OverwriteColorAlpha = rt.parseBoolean(x.leafText());
    else throw new CodecError(`AlphaChannel: unexpected element ${x.name}`);
  }
  return {
    $type: "AlphaChannel",
    Constant: v_Constant,
    Stop: v_Stop,
    Mapping: v_Mapping,
    OverwriteColorAlpha: v_OverwriteColorAlpha,
  };
}

function SizeChannel_toJson(o: m.SizeChannel): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Constant)) j.Constant = measureToJson(o.Constant);
  if (rt.has(o.Mapping)) j.Mapping = ValueMapping_toJson(o.Mapping);
  if (rt.has(o.MinSize)) j.MinSize = measureToJson(o.MinSize);
  if (rt.has(o.MaxSize)) j.MaxSize = measureToJson(o.MaxSize);
  if (rt.has(o.DisplaySpace)) j.DisplaySpace = o.DisplaySpace;
  return j;
}

function SizeChannel_fromJson(j0: unknown): m.SizeChannel {
  const j = rt.jsonObject(j0, "SizeChannel");
  return {
    $type: "SizeChannel",
    Constant: rt.has(j.Constant) ? measureFromJson(j.Constant) : undefined,
    Mapping: rt.has(j.Mapping) ? ValueMapping_fromJson(j.Mapping) : undefined,
    MinSize: rt.has(j.MinSize) ? measureFromJson(j.MinSize) : undefined,
    MaxSize: rt.has(j.MaxSize) ? measureFromJson(j.MaxSize) : undefined,
    DisplaySpace: rt.has(j.DisplaySpace) ? rt.jsonEnum(j.DisplaySpace, E_DisplaySpace, "DisplaySpace") as m.DisplaySpace : undefined,
  };
}

function SizeChannel_toXml(o: m.SizeChannel, el: XmlElement): void {
  if (rt.has(o.Constant)) { const x = o.Constant; measureToXml(x, el.child(NAMESPACES.resqml, "Constant")); }
  if (rt.has(o.Mapping)) { const x = o.Mapping; ValueMapping_toXml(x, el.child(NAMESPACES.resqml, "Mapping")); }
  if (rt.has(o.MinSize)) { const x = o.MinSize; measureToXml(x, el.child(NAMESPACES.resqml, "MinSize")); }
  if (rt.has(o.MaxSize)) { const x = o.MaxSize; measureToXml(x, el.child(NAMESPACES.resqml, "MaxSize")); }
  if (rt.has(o.DisplaySpace)) { const x = o.DisplaySpace; el.child(NAMESPACES.resqml, "DisplaySpace").text = x; }
}

function SizeChannel_fromXml(el: XmlElement): m.SizeChannel {
  let v_Constant: m.Measure | undefined;
  let v_Mapping: m.ValueMapping | undefined;
  let v_MinSize: m.Measure | undefined;
  let v_MaxSize: m.Measure | undefined;
  let v_DisplaySpace: m.DisplaySpace | undefined;
  for (const x of el.children) {
    if (x.name === "Constant") v_Constant = measureFromXml(x);
    else if (x.name === "Mapping") v_Mapping = ValueMapping_fromXml(x);
    else if (x.name === "MinSize") v_MinSize = measureFromXml(x);
    else if (x.name === "MaxSize") v_MaxSize = measureFromXml(x);
    else if (x.name === "DisplaySpace") v_DisplaySpace = rt.textEnum(x.leafText(), E_DisplaySpace, "DisplaySpace") as m.DisplaySpace;
    else throw new CodecError(`SizeChannel: unexpected element ${x.name}`);
  }
  return {
    $type: "SizeChannel",
    Constant: v_Constant,
    Mapping: v_Mapping,
    MinSize: v_MinSize,
    MaxSize: v_MaxSize,
    DisplaySpace: v_DisplaySpace,
  };
}

function LineStyle_toJson(o: m.LineStyle): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Pattern)) j.Pattern = o.Pattern;
  if (rt.has(o.Thickness)) j.Thickness = SizeChannel_toJson(o.Thickness);
  if (rt.has(o.Color)) j.Color = ColorChannel_toJson(o.Color);
  return j;
}

function LineStyle_fromJson(j0: unknown): m.LineStyle {
  const j = rt.jsonObject(j0, "LineStyle");
  return {
    $type: "LineStyle",
    Pattern: rt.has(j.Pattern) ? rt.jsonEnum(j.Pattern, E_EdgePattern, "EdgePattern") as m.EdgePattern : undefined,
    Thickness: rt.has(j.Thickness) ? SizeChannel_fromJson(j.Thickness) : undefined,
    Color: rt.has(j.Color) ? ColorChannel_fromJson(j.Color) : undefined,
  };
}

function LineStyle_toXml(o: m.LineStyle, el: XmlElement): void {
  if (rt.has(o.Pattern)) { const x = o.Pattern; el.child(NAMESPACES.resqml, "Pattern").text = x; }
  if (rt.has(o.Thickness)) { const x = o.Thickness; SizeChannel_toXml(x, el.child(NAMESPACES.resqml, "Thickness")); }
  if (rt.has(o.Color)) { const x = o.Color; ColorChannel_toXml(x, el.child(NAMESPACES.resqml, "Color")); }
}

function LineStyle_fromXml(el: XmlElement): m.LineStyle {
  let v_Pattern: m.EdgePattern | undefined;
  let v_Thickness: m.SizeChannel | undefined;
  let v_Color: m.ColorChannel | undefined;
  for (const x of el.children) {
    if (x.name === "Pattern") v_Pattern = rt.textEnum(x.leafText(), E_EdgePattern, "EdgePattern") as m.EdgePattern;
    else if (x.name === "Thickness") v_Thickness = SizeChannel_fromXml(x);
    else if (x.name === "Color") v_Color = ColorChannel_fromXml(x);
    else throw new CodecError(`LineStyle: unexpected element ${x.name}`);
  }
  return {
    $type: "LineStyle",
    Pattern: v_Pattern,
    Thickness: v_Thickness,
    Color: v_Color,
  };
}

function Annotation_toJson(o: m.Annotation): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.ShowEvery)) j.ShowEvery = o.ShowEvery;
  if (rt.has(o.Property)) j.Property = DataObjectReference_toJson(o.Property);
  if (o.ValueVectorIndex && o.ValueVectorIndex.length) j.ValueVectorIndex = o.ValueVectorIndex.map((x) => x);
  return j;
}

function Annotation_fromJson(j0: unknown): m.Annotation {
  const j = rt.jsonObject(j0, "Annotation");
  return {
    $type: "Annotation",
    ShowEvery: rt.has(j.ShowEvery) ? rt.jsonInteger(j.ShowEvery) : undefined,
    Property: rt.has(j.Property) ? DataObjectReference_fromJson(j.Property) : undefined,
    ValueVectorIndex: rt.has(j.ValueVectorIndex) ? rt.jsonList(j.ValueVectorIndex).map((x) => rt.jsonInteger(x)) : [],
  };
}

function Annotation_toXml(o: m.Annotation, el: XmlElement): void {
  if (rt.has(o.ShowEvery)) { const x = o.ShowEvery; el.child(NAMESPACES.resqml, "ShowEvery").text = rt.formatInteger(x); }
  if (rt.has(o.Property)) { const x = o.Property; DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "Property")); }
  for (const x of o.ValueVectorIndex ?? []) el.child(NAMESPACES.resqml, "ValueVectorIndex").text = rt.formatInteger(x);
}

function Annotation_fromXml(el: XmlElement): m.Annotation {
  let v_ShowEvery: number | undefined;
  let v_Property: m.DataObjectReference | undefined;
  const v_ValueVectorIndex: number[] = [];
  for (const x of el.children) {
    if (x.name === "ShowEvery") v_ShowEvery = rt.parseInteger(x.leafText());
    else if (x.name === "Property") v_Property = DataObjectReference_fromXml(x);
    else if (x.name === "ValueVectorIndex") v_ValueVectorIndex.push(rt.parseInteger(x.leafText()));
    else throw new CodecError(`Annotation: unexpected element ${x.name}`);
  }
  return {
    $type: "Annotation",
    ShowEvery: v_ShowEvery,
    Property: v_Property,
    ValueVectorIndex: v_ValueVectorIndex,
  };
}

function ContourStyle_toJson(o: m.ContourStyle): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  if (rt.has(o.Mapping)) j.Mapping = ValueMapping_toJson(o.Mapping);
  j.Increment = rt.req(o.Increment, "ContourStyle.Increment");
  if (rt.has(o.ShowMajorEvery)) j.ShowMajorEvery = o.ShowMajorEvery;
  if (rt.has(o.LabelMajorLines)) j.LabelMajorLines = o.LabelMajorLines;
  if (rt.has(o.LabelMinorLines)) j.LabelMinorLines = o.LabelMinorLines;
  if (rt.has(o.MajorLine)) j.MajorLine = LineStyle_toJson(o.MajorLine);
  if (rt.has(o.MinorLine)) j.MinorLine = LineStyle_toJson(o.MinorLine);
  return j;
}

function ContourStyle_fromJson(j0: unknown): m.ContourStyle {
  const j = rt.jsonObject(j0, "ContourStyle");
  return {
    $type: "ContourStyle",
    Mapping: rt.has(j.Mapping) ? ValueMapping_fromJson(j.Mapping) : undefined,
    Increment: rt.jsonDouble(rt.get(j, "Increment", "ContourStyle")),
    ShowMajorEvery: rt.has(j.ShowMajorEvery) ? rt.jsonInteger(j.ShowMajorEvery) : undefined,
    LabelMajorLines: rt.has(j.LabelMajorLines) ? rt.jsonBoolean(j.LabelMajorLines) : undefined,
    LabelMinorLines: rt.has(j.LabelMinorLines) ? rt.jsonBoolean(j.LabelMinorLines) : undefined,
    MajorLine: rt.has(j.MajorLine) ? LineStyle_fromJson(j.MajorLine) : undefined,
    MinorLine: rt.has(j.MinorLine) ? LineStyle_fromJson(j.MinorLine) : undefined,
  };
}

function ContourStyle_toXml(o: m.ContourStyle, el: XmlElement): void {
  if (rt.has(o.Mapping)) { const x = o.Mapping; ValueMapping_toXml(x, el.child(NAMESPACES.resqml, "Mapping")); }
  { const x = rt.req(o.Increment, "ContourStyle.Increment"); el.child(NAMESPACES.resqml, "Increment").text = rt.formatDouble(x); }
  if (rt.has(o.ShowMajorEvery)) { const x = o.ShowMajorEvery; el.child(NAMESPACES.resqml, "ShowMajorEvery").text = rt.formatInteger(x); }
  if (rt.has(o.LabelMajorLines)) { const x = o.LabelMajorLines; el.child(NAMESPACES.resqml, "LabelMajorLines").text = rt.formatBoolean(x); }
  if (rt.has(o.LabelMinorLines)) { const x = o.LabelMinorLines; el.child(NAMESPACES.resqml, "LabelMinorLines").text = rt.formatBoolean(x); }
  if (rt.has(o.MajorLine)) { const x = o.MajorLine; LineStyle_toXml(x, el.child(NAMESPACES.resqml, "MajorLine")); }
  if (rt.has(o.MinorLine)) { const x = o.MinorLine; LineStyle_toXml(x, el.child(NAMESPACES.resqml, "MinorLine")); }
}

function ContourStyle_fromXml(el: XmlElement): m.ContourStyle {
  let v_Mapping: m.ValueMapping | undefined;
  let v_Increment: number | undefined;
  let v_ShowMajorEvery: number | undefined;
  let v_LabelMajorLines: boolean | undefined;
  let v_LabelMinorLines: boolean | undefined;
  let v_MajorLine: m.LineStyle | undefined;
  let v_MinorLine: m.LineStyle | undefined;
  for (const x of el.children) {
    if (x.name === "Mapping") v_Mapping = ValueMapping_fromXml(x);
    else if (x.name === "Increment") v_Increment = rt.parseDouble(x.leafText());
    else if (x.name === "ShowMajorEvery") v_ShowMajorEvery = rt.parseInteger(x.leafText());
    else if (x.name === "LabelMajorLines") v_LabelMajorLines = rt.parseBoolean(x.leafText());
    else if (x.name === "LabelMinorLines") v_LabelMinorLines = rt.parseBoolean(x.leafText());
    else if (x.name === "MajorLine") v_MajorLine = LineStyle_fromXml(x);
    else if (x.name === "MinorLine") v_MinorLine = LineStyle_fromXml(x);
    else throw new CodecError(`ContourStyle: unexpected element ${x.name}`);
  }
  return {
    $type: "ContourStyle",
    Mapping: v_Mapping,
    Increment: rt.req(v_Increment, "ContourStyle.Increment"),
    ShowMajorEvery: v_ShowMajorEvery,
    LabelMajorLines: v_LabelMajorLines,
    LabelMinorLines: v_LabelMinorLines,
    MajorLine: v_MajorLine,
    MinorLine: v_MinorLine,
  };
}

function ElementStyle_toJson(o: m.ElementStyle): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "ElementStyle.Uuid");
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Element = rt.req(o.Element, "ElementStyle.Element");
  if (rt.has(o.IsVisible)) j.IsVisible = o.IsVisible;
  if (rt.has(o.Color)) j.Color = ColorChannel_toJson(o.Color);
  if (rt.has(o.Alpha)) j.Alpha = AlphaChannel_toJson(o.Alpha);
  if (rt.has(o.Size)) j.Size = SizeChannel_toJson(o.Size);
  if (rt.has(o.Symbol)) j.Symbol = o.Symbol;
  if (rt.has(o.ShowEvery)) j.ShowEvery = o.ShowEvery;
  if (rt.has(o.Line)) j.Line = LineStyle_toJson(o.Line);
  if (rt.has(o.Side)) j.Side = o.Side;
  if (rt.has(o.InterpolateBetweenNodes)) j.InterpolateBetweenNodes = o.InterpolateBetweenNodes;
  if (rt.has(o.Annotation)) j.Annotation = Annotation_toJson(o.Annotation);
  if (rt.has(o.Contour)) j.Contour = ContourStyle_toJson(o.Contour);
  return j;
}

function ElementStyle_fromJson(j0: unknown): m.ElementStyle {
  const j = rt.jsonObject(j0, "ElementStyle");
  return {
    $type: "ElementStyle",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "ElementStyle")),
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Element: rt.jsonEnum(rt.get(j, "Element", "ElementStyle"), E_IndexableElement, "IndexableElement") as m.IndexableElement,
    IsVisible: rt.has(j.IsVisible) ? rt.jsonBoolean(j.IsVisible) : undefined,
    Color: rt.has(j.Color) ? ColorChannel_fromJson(j.Color) : undefined,
    Alpha: rt.has(j.Alpha) ? AlphaChannel_fromJson(j.Alpha) : undefined,
    Size: rt.has(j.Size) ? SizeChannel_fromJson(j.Size) : undefined,
    Symbol: rt.has(j.Symbol) ? rt.jsonEnum(j.Symbol, E_NodeSymbol, "NodeSymbol") as m.NodeSymbol : undefined,
    ShowEvery: rt.has(j.ShowEvery) ? rt.jsonInteger(j.ShowEvery) : undefined,
    Line: rt.has(j.Line) ? LineStyle_fromJson(j.Line) : undefined,
    Side: rt.has(j.Side) ? rt.jsonEnum(j.Side, E_FaceSide, "FaceSide") as m.FaceSide : undefined,
    InterpolateBetweenNodes: rt.has(j.InterpolateBetweenNodes) ? rt.jsonBoolean(j.InterpolateBetweenNodes) : undefined,
    Annotation: rt.has(j.Annotation) ? Annotation_fromJson(j.Annotation) : undefined,
    Contour: rt.has(j.Contour) ? ContourStyle_fromJson(j.Contour) : undefined,
  };
}

function ElementStyle_toXml(o: m.ElementStyle, el: XmlElement): void {
  { const x = rt.req(o.Uuid, "ElementStyle.Uuid"); el.child(NAMESPACES.resqml, "Uuid").text = x; }
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.resqml, "Aliases"));
  { const x = rt.req(o.Element, "ElementStyle.Element"); el.child(NAMESPACES.resqml, "Element").text = x; }
  if (rt.has(o.IsVisible)) { const x = o.IsVisible; el.child(NAMESPACES.resqml, "IsVisible").text = rt.formatBoolean(x); }
  if (rt.has(o.Color)) { const x = o.Color; ColorChannel_toXml(x, el.child(NAMESPACES.resqml, "Color")); }
  if (rt.has(o.Alpha)) { const x = o.Alpha; AlphaChannel_toXml(x, el.child(NAMESPACES.resqml, "Alpha")); }
  if (rt.has(o.Size)) { const x = o.Size; SizeChannel_toXml(x, el.child(NAMESPACES.resqml, "Size")); }
  if (rt.has(o.Symbol)) { const x = o.Symbol; el.child(NAMESPACES.resqml, "Symbol").text = x; }
  if (rt.has(o.ShowEvery)) { const x = o.ShowEvery; el.child(NAMESPACES.resqml, "ShowEvery").text = rt.formatInteger(x); }
  if (rt.has(o.Line)) { const x = o.Line; LineStyle_toXml(x, el.child(NAMESPACES.resqml, "Line")); }
  if (rt.has(o.Side)) { const x = o.Side; el.child(NAMESPACES.resqml, "Side").text = x; }
  if (rt.has(o.InterpolateBetweenNodes)) { const x = o.InterpolateBetweenNodes; el.child(NAMESPACES.resqml, "InterpolateBetweenNodes").text = rt.formatBoolean(x); }
  if (rt.has(o.Annotation)) { const x = o.Annotation; Annotation_toXml(x, el.child(NAMESPACES.resqml, "Annotation")); }
  if (rt.has(o.Contour)) { const x = o.Contour; ContourStyle_toXml(x, el.child(NAMESPACES.resqml, "Contour")); }
}

function ElementStyle_fromXml(el: XmlElement): m.ElementStyle {
  let v_Uuid: string | undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Element: m.IndexableElement | undefined;
  let v_IsVisible: boolean | undefined;
  let v_Color: m.ColorChannel | undefined;
  let v_Alpha: m.AlphaChannel | undefined;
  let v_Size: m.SizeChannel | undefined;
  let v_Symbol: m.NodeSymbol | undefined;
  let v_ShowEvery: number | undefined;
  let v_Line: m.LineStyle | undefined;
  let v_Side: m.FaceSide | undefined;
  let v_InterpolateBetweenNodes: boolean | undefined;
  let v_Annotation: m.Annotation | undefined;
  let v_Contour: m.ContourStyle | undefined;
  for (const x of el.children) {
    if (x.name === "Uuid") v_Uuid = x.leafText();
    else if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Element") v_Element = rt.textEnum(x.leafText(), E_IndexableElement, "IndexableElement") as m.IndexableElement;
    else if (x.name === "IsVisible") v_IsVisible = rt.parseBoolean(x.leafText());
    else if (x.name === "Color") v_Color = ColorChannel_fromXml(x);
    else if (x.name === "Alpha") v_Alpha = AlphaChannel_fromXml(x);
    else if (x.name === "Size") v_Size = SizeChannel_fromXml(x);
    else if (x.name === "Symbol") v_Symbol = rt.textEnum(x.leafText(), E_NodeSymbol, "NodeSymbol") as m.NodeSymbol;
    else if (x.name === "ShowEvery") v_ShowEvery = rt.parseInteger(x.leafText());
    else if (x.name === "Line") v_Line = LineStyle_fromXml(x);
    else if (x.name === "Side") v_Side = rt.textEnum(x.leafText(), E_FaceSide, "FaceSide") as m.FaceSide;
    else if (x.name === "InterpolateBetweenNodes") v_InterpolateBetweenNodes = rt.parseBoolean(x.leafText());
    else if (x.name === "Annotation") v_Annotation = Annotation_fromXml(x);
    else if (x.name === "Contour") v_Contour = ContourStyle_fromXml(x);
    else throw new CodecError(`ElementStyle: unexpected element ${x.name}`);
  }
  return {
    $type: "ElementStyle",
    Uuid: rt.req(v_Uuid, "ElementStyle.Uuid"),
    Aliases: v_Aliases,
    Element: rt.req(v_Element, "ElementStyle.Element"),
    IsVisible: v_IsVisible,
    Color: v_Color,
    Alpha: v_Alpha,
    Size: v_Size,
    Symbol: v_Symbol,
    ShowEvery: v_ShowEvery,
    Line: v_Line,
    Side: v_Side,
    InterpolateBetweenNodes: v_InterpolateBetweenNodes,
    Annotation: v_Annotation,
    Contour: v_Contour,
  };
}

function DisplayStyle_toJson(o: m.DisplayStyle): Record<string, unknown> {
  const j: Record<string, unknown> = {};
  j.Uuid = rt.req(o.Uuid, "DisplayStyle.Uuid");
  j.SchemaVersion = rt.req(o.SchemaVersion, "DisplayStyle.SchemaVersion");
  if (rt.has(o.ObjectVersion)) j.ObjectVersion = o.ObjectVersion;
  if (o.Aliases && o.Aliases.length) j.Aliases = o.Aliases.map((x) => ObjectAlias_toJson(x));
  j.Citation = Citation_toJson(rt.req(o.Citation, "DisplayStyle.Citation"));
  if (rt.has(o.Existence)) j.Existence = o.Existence;
  if (rt.has(o.ObjectVersionReason)) j.ObjectVersionReason = o.ObjectVersionReason;
  if (o.BusinessActivityHistory && o.BusinessActivityHistory.length) j.BusinessActivityHistory = o.BusinessActivityHistory.map((x) => x);
  if (rt.has(o.OSDUIntegration)) j.OSDUIntegration = OSDUIntegration_toJson(o.OSDUIntegration);
  if (rt.has(o.CustomData)) j.CustomData = CustomData_toJson(o.CustomData);
  if (o.ExtensionNameValue && o.ExtensionNameValue.length) j.ExtensionNameValue = o.ExtensionNameValue.map((x) => ExtensionNameValue_toJson(x));
  if (rt.has(o.System)) j.System = SystemEnvelope_toJson(o.System);
  if (o.TargetObject && o.TargetObject.length) j.TargetObject = o.TargetObject.map((x) => DataObjectReference_toJson(x));
  if (rt.has(o.ViewerKind)) j.ViewerKind = o.ViewerKind;
  if (rt.has(o.ViewerId)) j.ViewerId = o.ViewerId;
  if (rt.has(o.DisplayTitle)) j.DisplayTitle = o.DisplayTitle;
  if (o.Element && o.Element.length) j.Element = o.Element.map((x) => ElementStyle_toJson(x));
  return j;
}

function DisplayStyle_fromJson(j0: unknown): m.DisplayStyle {
  const j = rt.jsonObject(j0, "DisplayStyle");
  return {
    $type: "DisplayStyle",
    Uuid: rt.jsonText(rt.get(j, "Uuid", "DisplayStyle")),
    SchemaVersion: rt.jsonText(rt.get(j, "SchemaVersion", "DisplayStyle")),
    ObjectVersion: rt.has(j.ObjectVersion) ? rt.jsonText(j.ObjectVersion) : undefined,
    Aliases: rt.has(j.Aliases) ? rt.jsonList(j.Aliases).map((x) => ObjectAlias_fromJson(x)) : [],
    Citation: Citation_fromJson(rt.get(j, "Citation", "DisplayStyle")),
    Existence: rt.has(j.Existence) ? rt.jsonText(j.Existence) : undefined,
    ObjectVersionReason: rt.has(j.ObjectVersionReason) ? rt.jsonText(j.ObjectVersionReason) : undefined,
    BusinessActivityHistory: rt.has(j.BusinessActivityHistory) ? rt.jsonList(j.BusinessActivityHistory).map((x) => rt.jsonText(x)) : [],
    OSDUIntegration: rt.has(j.OSDUIntegration) ? OSDUIntegration_fromJson(j.OSDUIntegration) : undefined,
    CustomData: rt.has(j.CustomData) ? CustomData_fromJson(j.CustomData) : undefined,
    ExtensionNameValue: rt.has(j.ExtensionNameValue) ? rt.jsonList(j.ExtensionNameValue).map((x) => ExtensionNameValue_fromJson(x)) : [],
    System: rt.has(j.System) ? SystemEnvelope_fromJson(j.System) : undefined,
    TargetObject: rt.has(j.TargetObject) ? rt.jsonList(j.TargetObject).map((x) => DataObjectReference_fromJson(x)) : [],
    ViewerKind: rt.has(j.ViewerKind) ? rt.jsonEnum(j.ViewerKind, E_ViewerKind, "ViewerKind") as m.ViewerKind : undefined,
    ViewerId: rt.has(j.ViewerId) ? rt.jsonText(j.ViewerId) : undefined,
    DisplayTitle: rt.has(j.DisplayTitle) ? rt.jsonBoolean(j.DisplayTitle) : undefined,
    Element: rt.has(j.Element) ? rt.jsonList(j.Element).map((x) => ElementStyle_fromJson(x)) : [],
  };
}

function DisplayStyle_toXml(o: m.DisplayStyle, el: XmlElement): void {
  el.set("uuid", rt.req(o.Uuid, "DisplayStyle.Uuid"));
  el.set("schemaVersion", rt.req(o.SchemaVersion, "DisplayStyle.SchemaVersion"));
  if (rt.has(o.ObjectVersion)) el.set("objectVersion", o.ObjectVersion);
  for (const x of o.Aliases ?? []) ObjectAlias_toXml(x, el.child(NAMESPACES.eml, "Aliases"));
  { const x = rt.req(o.Citation, "DisplayStyle.Citation"); Citation_toXml(x, el.child(NAMESPACES.eml, "Citation")); }
  if (rt.has(o.Existence)) { const x = o.Existence; el.child(NAMESPACES.eml, "Existence").text = x; }
  if (rt.has(o.ObjectVersionReason)) { const x = o.ObjectVersionReason; el.child(NAMESPACES.eml, "ObjectVersionReason").text = x; }
  for (const x of o.BusinessActivityHistory ?? []) el.child(NAMESPACES.eml, "BusinessActivityHistory").text = x;
  if (rt.has(o.OSDUIntegration)) { const x = o.OSDUIntegration; OSDUIntegration_toXml(x, el.child(NAMESPACES.eml, "OSDUIntegration")); }
  if (rt.has(o.CustomData)) { const x = o.CustomData; CustomData_toXml(x, el.child(NAMESPACES.eml, "CustomData")); }
  for (const x of o.ExtensionNameValue ?? []) ExtensionNameValue_toXml(x, el.child(NAMESPACES.eml, "ExtensionNameValue"));
  if (rt.has(o.System)) { const x = o.System; SystemEnvelope_toXml(x, el.child(NAMESPACES.resqml, "System")); }
  for (const x of o.TargetObject ?? []) DataObjectReference_toXml(x, el.child(NAMESPACES.resqml, "TargetObject"));
  if (rt.has(o.ViewerKind)) { const x = o.ViewerKind; el.child(NAMESPACES.resqml, "ViewerKind").text = x; }
  if (rt.has(o.ViewerId)) { const x = o.ViewerId; el.child(NAMESPACES.resqml, "ViewerId").text = x; }
  if (rt.has(o.DisplayTitle)) { const x = o.DisplayTitle; el.child(NAMESPACES.resqml, "DisplayTitle").text = rt.formatBoolean(x); }
  for (const x of o.Element ?? []) ElementStyle_toXml(x, el.child(NAMESPACES.resqml, "Element"));
}

function DisplayStyle_fromXml(el: XmlElement): m.DisplayStyle {
  const v_Uuid: string = rt.req(el.get("uuid"), "DisplayStyle.uuid");
  const v_SchemaVersion: string = rt.req(el.get("schemaVersion"), "DisplayStyle.schemaVersion");
  const a_ObjectVersion = el.get("objectVersion");
  const v_ObjectVersion: string | undefined = a_ObjectVersion !== null ? a_ObjectVersion : undefined;
  const v_Aliases: m.ObjectAlias[] = [];
  let v_Citation: m.Citation | undefined;
  let v_Existence: string | undefined;
  let v_ObjectVersionReason: string | undefined;
  const v_BusinessActivityHistory: string[] = [];
  let v_OSDUIntegration: m.OSDUIntegration | undefined;
  let v_CustomData: m.CustomData | undefined;
  const v_ExtensionNameValue: m.ExtensionNameValue[] = [];
  let v_System: m.SystemEnvelope | undefined;
  const v_TargetObject: m.DataObjectReference[] = [];
  let v_ViewerKind: m.ViewerKind | undefined;
  let v_ViewerId: string | undefined;
  let v_DisplayTitle: boolean | undefined;
  const v_Element: m.ElementStyle[] = [];
  for (const x of el.children) {
    if (x.name === "Aliases") v_Aliases.push(ObjectAlias_fromXml(x));
    else if (x.name === "Citation") v_Citation = Citation_fromXml(x);
    else if (x.name === "Existence") v_Existence = x.leafText();
    else if (x.name === "ObjectVersionReason") v_ObjectVersionReason = x.leafText();
    else if (x.name === "BusinessActivityHistory") v_BusinessActivityHistory.push(x.leafText());
    else if (x.name === "OSDUIntegration") v_OSDUIntegration = OSDUIntegration_fromXml(x);
    else if (x.name === "CustomData") v_CustomData = CustomData_fromXml(x);
    else if (x.name === "ExtensionNameValue") v_ExtensionNameValue.push(ExtensionNameValue_fromXml(x));
    else if (x.name === "System") v_System = SystemEnvelope_fromXml(x);
    else if (x.name === "TargetObject") v_TargetObject.push(DataObjectReference_fromXml(x));
    else if (x.name === "ViewerKind") v_ViewerKind = rt.textEnum(x.leafText(), E_ViewerKind, "ViewerKind") as m.ViewerKind;
    else if (x.name === "ViewerId") v_ViewerId = x.leafText();
    else if (x.name === "DisplayTitle") v_DisplayTitle = rt.parseBoolean(x.leafText());
    else if (x.name === "Element") v_Element.push(ElementStyle_fromXml(x));
    else throw new CodecError(`DisplayStyle: unexpected element ${x.name}`);
  }
  return {
    $type: "DisplayStyle",
    Uuid: v_Uuid,
    SchemaVersion: v_SchemaVersion,
    ObjectVersion: v_ObjectVersion,
    Aliases: v_Aliases,
    Citation: rt.req(v_Citation, "DisplayStyle.Citation"),
    Existence: v_Existence,
    ObjectVersionReason: v_ObjectVersionReason,
    BusinessActivityHistory: v_BusinessActivityHistory,
    OSDUIntegration: v_OSDUIntegration,
    CustomData: v_CustomData,
    ExtensionNameValue: v_ExtensionNameValue,
    System: v_System,
    TargetObject: v_TargetObject,
    ViewerKind: v_ViewerKind,
    ViewerId: v_ViewerId,
    DisplayTitle: v_DisplayTitle,
    Element: v_Element,
  };
}

const V_AbstractActivityParameter: ReadonlySet<string> = new Set(["UncertainQuantityParameter", "DataObjectParameter", "DoubleQuantityParameter", "IntegerQuantityParameter", "StringParameter", "TimeIndexParameter"]);

function AbstractActivityParameter_toJson(o: m.AbstractActivityParameter): Record<string, unknown> {
  if (!V_AbstractActivityParameter.has(o.$type)) throw new CodecError(`AbstractActivityParameter: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function AbstractActivityParameter_fromJson(j0: unknown): m.AbstractActivityParameter {
  const j = rt.jsonObject(j0, "AbstractActivityParameter");
  const name = j.$type;
  if (typeof name !== "string" || !V_AbstractActivityParameter.has(name)) throw new CodecError(`AbstractActivityParameter: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.AbstractActivityParameter;
}

function AbstractActivityParameter_toXml(o: m.AbstractActivityParameter, el: XmlElement): void {
  if (!V_AbstractActivityParameter.has(o.$type)) throw new CodecError(`AbstractActivityParameter: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function AbstractActivityParameter_fromXml(el: XmlElement): m.AbstractActivityParameter {
  const name = el.xsiType();
  if (name === null || !V_AbstractActivityParameter.has(name)) throw new CodecError(`AbstractActivityParameter: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.AbstractActivityParameter;
}

const V_AbstractBooleanArray: ReadonlySet<string> = new Set(["BooleanArrayFromIndexArray", "BooleanConstantArray", "BooleanExternalArray", "BooleanXmlArray"]);

function AbstractBooleanArray_toJson(o: m.AbstractBooleanArray): Record<string, unknown> {
  if (!V_AbstractBooleanArray.has(o.$type)) throw new CodecError(`AbstractBooleanArray: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function AbstractBooleanArray_fromJson(j0: unknown): m.AbstractBooleanArray {
  const j = rt.jsonObject(j0, "AbstractBooleanArray");
  const name = j.$type;
  if (typeof name !== "string" || !V_AbstractBooleanArray.has(name)) throw new CodecError(`AbstractBooleanArray: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.AbstractBooleanArray;
}

function AbstractBooleanArray_toXml(o: m.AbstractBooleanArray, el: XmlElement): void {
  if (!V_AbstractBooleanArray.has(o.$type)) throw new CodecError(`AbstractBooleanArray: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function AbstractBooleanArray_fromXml(el: XmlElement): m.AbstractBooleanArray {
  const name = el.xsiType();
  if (name === null || !V_AbstractBooleanArray.has(name)) throw new CodecError(`AbstractBooleanArray: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.AbstractBooleanArray;
}

const V_AbstractIntegerArray: ReadonlySet<string> = new Set(["IntegerArrayFromBooleanMaskArray", "IntegerConstantArray", "IntegerExternalArray", "IntegerLatticeArray", "IntegerXmlArray"]);

function AbstractIntegerArray_toJson(o: m.AbstractIntegerArray): Record<string, unknown> {
  if (!V_AbstractIntegerArray.has(o.$type)) throw new CodecError(`AbstractIntegerArray: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function AbstractIntegerArray_fromJson(j0: unknown): m.AbstractIntegerArray {
  const j = rt.jsonObject(j0, "AbstractIntegerArray");
  const name = j.$type;
  if (typeof name !== "string" || !V_AbstractIntegerArray.has(name)) throw new CodecError(`AbstractIntegerArray: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.AbstractIntegerArray;
}

function AbstractIntegerArray_toXml(o: m.AbstractIntegerArray, el: XmlElement): void {
  if (!V_AbstractIntegerArray.has(o.$type)) throw new CodecError(`AbstractIntegerArray: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function AbstractIntegerArray_fromXml(el: XmlElement): m.AbstractIntegerArray {
  const name = el.xsiType();
  if (name === null || !V_AbstractIntegerArray.has(name)) throw new CodecError(`AbstractIntegerArray: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.AbstractIntegerArray;
}

const V_AbstractParameterKey: ReadonlySet<string> = new Set(["DoubleParameterKey", "IntegerParameterKey", "ObjectParameterKey", "StringParameterKey", "TimeIndexParameterKey"]);

function AbstractParameterKey_toJson(o: m.AbstractParameterKey): Record<string, unknown> {
  if (!V_AbstractParameterKey.has(o.$type)) throw new CodecError(`AbstractParameterKey: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function AbstractParameterKey_fromJson(j0: unknown): m.AbstractParameterKey {
  const j = rt.jsonObject(j0, "AbstractParameterKey");
  const name = j.$type;
  if (typeof name !== "string" || !V_AbstractParameterKey.has(name)) throw new CodecError(`AbstractParameterKey: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.AbstractParameterKey;
}

function AbstractParameterKey_toXml(o: m.AbstractParameterKey, el: XmlElement): void {
  if (!V_AbstractParameterKey.has(o.$type)) throw new CodecError(`AbstractParameterKey: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function AbstractParameterKey_fromXml(el: XmlElement): m.AbstractParameterKey {
  const name = el.xsiType();
  if (name === null || !V_AbstractParameterKey.has(name)) throw new CodecError(`AbstractParameterKey: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.AbstractParameterKey;
}

const V_AbstractProjectedCrs: ReadonlySet<string> = new Set(["ProjectedBoundEpsgCrs", "ProjectedEpsgCrs", "ProjectedLocalAuthorityCrs", "ProjectedUnknownCrs", "ProjectedWktCrs"]);

function AbstractProjectedCrs_toJson(o: m.AbstractProjectedCrs): Record<string, unknown> {
  if (!V_AbstractProjectedCrs.has(o.$type)) throw new CodecError(`AbstractProjectedCrs: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function AbstractProjectedCrs_fromJson(j0: unknown): m.AbstractProjectedCrs {
  const j = rt.jsonObject(j0, "AbstractProjectedCrs");
  const name = j.$type;
  if (typeof name !== "string" || !V_AbstractProjectedCrs.has(name)) throw new CodecError(`AbstractProjectedCrs: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.AbstractProjectedCrs;
}

function AbstractProjectedCrs_toXml(o: m.AbstractProjectedCrs, el: XmlElement): void {
  if (!V_AbstractProjectedCrs.has(o.$type)) throw new CodecError(`AbstractProjectedCrs: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function AbstractProjectedCrs_fromXml(el: XmlElement): m.AbstractProjectedCrs {
  const name = el.xsiType();
  if (name === null || !V_AbstractProjectedCrs.has(name)) throw new CodecError(`AbstractProjectedCrs: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.AbstractProjectedCrs;
}

const V_AbstractVerticalCrs: ReadonlySet<string> = new Set(["VerticalEpsgCrs", "VerticalLocalAuthorityCrs", "VerticalUnknownCrs", "VerticalWktCrs"]);

function AbstractVerticalCrs_toJson(o: m.AbstractVerticalCrs): Record<string, unknown> {
  if (!V_AbstractVerticalCrs.has(o.$type)) throw new CodecError(`AbstractVerticalCrs: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function AbstractVerticalCrs_fromJson(j0: unknown): m.AbstractVerticalCrs {
  const j = rt.jsonObject(j0, "AbstractVerticalCrs");
  const name = j.$type;
  if (typeof name !== "string" || !V_AbstractVerticalCrs.has(name)) throw new CodecError(`AbstractVerticalCrs: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.AbstractVerticalCrs;
}

function AbstractVerticalCrs_toXml(o: m.AbstractVerticalCrs, el: XmlElement): void {
  if (!V_AbstractVerticalCrs.has(o.$type)) throw new CodecError(`AbstractVerticalCrs: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function AbstractVerticalCrs_fromXml(el: XmlElement): m.AbstractVerticalCrs {
  const name = el.xsiType();
  if (name === null || !V_AbstractVerticalCrs.has(name)) throw new CodecError(`AbstractVerticalCrs: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.AbstractVerticalCrs;
}

const V_DataObject: ReadonlySet<string> = new Set(["Activity", "ActivityTemplate", "BlockedWellbore", "BoundaryFeature", "CategoricalProperty", "CollectionsToDataobjectsAssociationSet", "ColorMap", "CommentProperty", "ContinuousProperty", "CulturalFeature", "DataobjectCollection", "DeviationSurvey", "DiscreteProperty", "DisplayStyle", "ExternalDataset", "GeometryProperty", "Grid2d", "Grid3d", "GridConnectionSet", "LocalEngineering2dCrs", "LocalEngineeringCompoundCrs", "Model", "ModelInterpretation", "NonSealedSurfaceFramework", "PointSet", "PolylineSet", "ProjectedCrs", "PropertyKind", "ProvenanceActivity", "RockVolumeFeature", "SealedSurfaceFramework", "SealedVolumeFramework", "SeismicLatticeFeature", "SeismicLineFeature", "SubRepresentation", "Table", "TimeSeries", "TriangulatedSet", "VerticalCrs", "Wellbore", "WellboreFrame", "WellboreIntervalSet", "WellboreMarkerFrame", "WellboreTrajectory"]);

function DataObject_toJson(o: m.DataObject): Record<string, unknown> {
  if (!V_DataObject.has(o.$type)) throw new CodecError(`DataObject: ${o.$type} is not an alternative`);
  return { $type: o.$type, ...TO_JSON[o.$type](o) };
}

function DataObject_fromJson(j0: unknown): m.DataObject {
  const j = rt.jsonObject(j0, "DataObject");
  const name = j.$type;
  if (typeof name !== "string" || !V_DataObject.has(name)) throw new CodecError(`DataObject: $type ${JSON.stringify(name)} is not an alternative`);
  return FROM_JSON[name](j) as m.DataObject;
}

function DataObject_toXml(o: m.DataObject, el: XmlElement): void {
  if (!V_DataObject.has(o.$type)) throw new CodecError(`DataObject: ${o.$type} is not an alternative`);
  el.set("type", `${NS_OF[o.$type]}:${o.$type}`, rt.XSI_NS);
  TO_XML[o.$type](o, el);
}

function DataObject_fromXml(el: XmlElement): m.DataObject {
  const name = el.xsiType();
  if (name === null || !V_DataObject.has(name)) throw new CodecError(`DataObject: xsi:type ${JSON.stringify(name)} is not an alternative`);
  return FROM_XML[name](el) as m.DataObject;
}

// -- registries ------------------------------------------------------------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyRecord = any;
const TO_JSON: Readonly<Record<string, (o: AnyRecord) => Record<string, unknown>>> = {
  LatticeOffset: LatticeOffset_toJson,
  Activation: Activation_toJson,
  DataArrayPart: DataArrayPart_toJson,
  AxisDefinition: AxisDefinition_toJson,
  WellboreAlignment: WellboreAlignment_toJson,
  GrowingObject: GrowingObject_toJson,
  LatticeAxis: LatticeAxis_toJson,
  PointLattice: PointLattice_toJson,
  Point3d: Point3d_toJson,
  SpatialEnvelope: SpatialEnvelope_toJson,
  IjkOption: IjkOption_toJson,
  PropertyFacet: PropertyFacet_toJson,
  DistributionParameter: DistributionParameter_toJson,
  DistributionPercentile: DistributionPercentile_toJson,
  Distribution: Distribution_toJson,
  UncertaintyComponent: UncertaintyComponent_toJson,
  ParameterCorrelation: ParameterCorrelation_toJson,
  StratigraphicRank: StratigraphicRank_toJson,
  ElementReference: ElementReference_toJson,
  VerticalMeasurement: VerticalMeasurement_toJson,
  LogCurveMetadata: LogCurveMetadata_toJson,
  TimeAttachment: TimeAttachment_toJson,
  ReferenceSupport: ReferenceSupport_toJson,
  SeismicContext: SeismicContext_toJson,
  SystemEnvelope: SystemEnvelope_toJson,
  BoundaryFeature: BoundaryFeature_toJson,
  Wellbore: Wellbore_toJson,
  SeismicLatticeFeature: SeismicLatticeFeature_toJson,
  ModelInterpretation: ModelInterpretation_toJson,
  FaultReading: FaultReading_toJson,
  BoundaryReading: BoundaryReading_toJson,
  UnitReading: UnitReading_toJson,
  FeatureReading: FeatureReading_toJson,
  ContactElement: ContactElement_toJson,
  BinaryContact: BinaryContact_toJson,
  TriangulatedSet: TriangulatedSet_toJson,
  WellboreFrame: WellboreFrame_toJson,
  WellboreTrajectory: WellboreTrajectory_toJson,
  ContinuousProperty: ContinuousProperty_toJson,
  SaturationFunction: SaturationFunction_toJson,
  UncertainQuantityParameter: UncertainQuantityParameter_toJson,
  ProvenanceActivity: ProvenanceActivity_toJson,
  SeismicLineFeature: SeismicLineFeature_toJson,
  Grid3d: Grid3d_toJson,
  Regrid: Regrid_toJson,
  ParentWindow: ParentWindow_toJson,
  PatchBoundary: PatchBoundary_toJson,
  Grid2d: Grid2d_toJson,
  PointSet: PointSet_toJson,
  PolylineSet: PolylineSet_toJson,
  SubRepresentation: SubRepresentation_toJson,
  GridConnectionSet: GridConnectionSet_toJson,
  WellboreMarkerFrame: WellboreMarkerFrame_toJson,
  WellboreMarker: WellboreMarker_toJson,
  MarkerBoundary: MarkerBoundary_toJson,
  BlockedWellbore: BlockedWellbore_toJson,
  DeviationSurvey: DeviationSurvey_toJson,
  SealedSurfaceFramework: SealedSurfaceFramework_toJson,
  ContactPatch: ContactPatch_toJson,
  FrameworkContact: FrameworkContact_toJson,
  ContactIdentity: ContactIdentity_toJson,
  NonSealedSurfaceFramework: NonSealedSurfaceFramework_toJson,
  SealedVolumeFramework: SealedVolumeFramework_toJson,
  VolumeShell: VolumeShell_toJson,
  VolumeRegion: VolumeRegion_toJson,
  ProjectedBoundEpsgCrs: ProjectedBoundEpsgCrs_toJson,
  DiscreteProperty: DiscreteProperty_toJson,
  CategoricalProperty: CategoricalProperty_toJson,
  CommentProperty: CommentProperty_toJson,
  GeometryProperty: GeometryProperty_toJson,
  RockVolumeFeature: RockVolumeFeature_toJson,
  Model: Model_toJson,
  CulturalFeature: CulturalFeature_toJson,
  WellboreIntervalSet: WellboreIntervalSet_toJson,
  WellboreInterval: WellboreInterval_toJson,
  LithologyDescription: LithologyDescription_toJson,
  GeologicDescription: GeologicDescription_toJson,
  ColumnFacet: ColumnFacet_toJson,
  TableColumn: TableColumn_toJson,
  Table: Table_toJson,
  ExternalDataset: ExternalDataset_toJson,
  Activity: Activity_toJson,
  ActivityTemplate: ActivityTemplate_toJson,
  AuthorityQualifiedName: AuthorityQualifiedName_toJson,
  BooleanArrayFromIndexArray: BooleanArrayFromIndexArray_toJson,
  BooleanArrayStatistics: BooleanArrayStatistics_toJson,
  BooleanConstantArray: BooleanConstantArray_toJson,
  BooleanExternalArray: BooleanExternalArray_toJson,
  BooleanXmlArray: BooleanXmlArray_toJson,
  Citation: Citation_toJson,
  CollectionsToDataobjectsAssociationSet: CollectionsToDataobjectsAssociationSet_toJson,
  CustomData: CustomData_toJson,
  DataObjectParameter: DataObjectParameter_toJson,
  DataObjectReference: DataObjectReference_toJson,
  DataobjectCollection: DataobjectCollection_toJson,
  DoubleParameterKey: DoubleParameterKey_toJson,
  DoubleQuantityParameter: DoubleQuantityParameter_toJson,
  ExtensionNameValue: ExtensionNameValue_toJson,
  ExternalDataArray: ExternalDataArray_toJson,
  ExternalDataArrayPart: ExternalDataArrayPart_toJson,
  FloatingPointArrayStatistics: FloatingPointArrayStatistics_toJson,
  GeologicTime: GeologicTime_toJson,
  HorizontalAxes: HorizontalAxes_toJson,
  IntegerArrayFromBooleanMaskArray: IntegerArrayFromBooleanMaskArray_toJson,
  IntegerArrayStatistics: IntegerArrayStatistics_toJson,
  IntegerConstantArray: IntegerConstantArray_toJson,
  IntegerExternalArray: IntegerExternalArray_toJson,
  IntegerLatticeArray: IntegerLatticeArray_toJson,
  IntegerParameterKey: IntegerParameterKey_toJson,
  IntegerQuantityParameter: IntegerQuantityParameter_toJson,
  IntegerXmlArray: IntegerXmlArray_toJson,
  LocalEngineering2dCrs: LocalEngineering2dCrs_toJson,
  LocalEngineeringCompoundCrs: LocalEngineeringCompoundCrs_toJson,
  OSDUIntegration: OSDUIntegration_toJson,
  OSDULineageAssertion: OSDULineageAssertion_toJson,
  OSDUSpatialLocationIntegration: OSDUSpatialLocationIntegration_toJson,
  ObjectAlias: ObjectAlias_toJson,
  ObjectParameterKey: ObjectParameterKey_toJson,
  ParameterTemplate: ParameterTemplate_toJson,
  ProjectedCrs: ProjectedCrs_toJson,
  ProjectedEpsgCrs: ProjectedEpsgCrs_toJson,
  ProjectedLocalAuthorityCrs: ProjectedLocalAuthorityCrs_toJson,
  ProjectedUnknownCrs: ProjectedUnknownCrs_toJson,
  ProjectedWktCrs: ProjectedWktCrs_toJson,
  PropertyKind: PropertyKind_toJson,
  SingleCollectionAssociation: SingleCollectionAssociation_toJson,
  StringArrayStatistics: StringArrayStatistics_toJson,
  StringMeasure: StringMeasure_toJson,
  StringParameter: StringParameter_toJson,
  StringParameterKey: StringParameterKey_toJson,
  TimeIndex: TimeIndex_toJson,
  TimeIndexParameter: TimeIndexParameter_toJson,
  TimeIndexParameterKey: TimeIndexParameterKey_toJson,
  TimeSeries: TimeSeries_toJson,
  TimeSeriesParentage: TimeSeriesParentage_toJson,
  Vector: Vector_toJson,
  VerticalAxis: VerticalAxis_toJson,
  VerticalCrs: VerticalCrs_toJson,
  VerticalEpsgCrs: VerticalEpsgCrs_toJson,
  VerticalLocalAuthorityCrs: VerticalLocalAuthorityCrs_toJson,
  VerticalUnknownCrs: VerticalUnknownCrs_toJson,
  VerticalWktCrs: VerticalWktCrs_toJson,
  Color: Color_toJson,
  ColorMapEntry: ColorMapEntry_toJson,
  ColorMap: ColorMap_toJson,
  ValueMapping: ValueMapping_toJson,
  ColorChannel: ColorChannel_toJson,
  AlphaStop: AlphaStop_toJson,
  AlphaChannel: AlphaChannel_toJson,
  SizeChannel: SizeChannel_toJson,
  LineStyle: LineStyle_toJson,
  Annotation: Annotation_toJson,
  ContourStyle: ContourStyle_toJson,
  ElementStyle: ElementStyle_toJson,
  DisplayStyle: DisplayStyle_toJson,
};
const FROM_JSON: Readonly<Record<string, (j: unknown) => object>> = {
  LatticeOffset: LatticeOffset_fromJson,
  Activation: Activation_fromJson,
  DataArrayPart: DataArrayPart_fromJson,
  AxisDefinition: AxisDefinition_fromJson,
  WellboreAlignment: WellboreAlignment_fromJson,
  GrowingObject: GrowingObject_fromJson,
  LatticeAxis: LatticeAxis_fromJson,
  PointLattice: PointLattice_fromJson,
  Point3d: Point3d_fromJson,
  SpatialEnvelope: SpatialEnvelope_fromJson,
  IjkOption: IjkOption_fromJson,
  PropertyFacet: PropertyFacet_fromJson,
  DistributionParameter: DistributionParameter_fromJson,
  DistributionPercentile: DistributionPercentile_fromJson,
  Distribution: Distribution_fromJson,
  UncertaintyComponent: UncertaintyComponent_fromJson,
  ParameterCorrelation: ParameterCorrelation_fromJson,
  StratigraphicRank: StratigraphicRank_fromJson,
  ElementReference: ElementReference_fromJson,
  VerticalMeasurement: VerticalMeasurement_fromJson,
  LogCurveMetadata: LogCurveMetadata_fromJson,
  TimeAttachment: TimeAttachment_fromJson,
  ReferenceSupport: ReferenceSupport_fromJson,
  SeismicContext: SeismicContext_fromJson,
  SystemEnvelope: SystemEnvelope_fromJson,
  BoundaryFeature: BoundaryFeature_fromJson,
  Wellbore: Wellbore_fromJson,
  SeismicLatticeFeature: SeismicLatticeFeature_fromJson,
  ModelInterpretation: ModelInterpretation_fromJson,
  FaultReading: FaultReading_fromJson,
  BoundaryReading: BoundaryReading_fromJson,
  UnitReading: UnitReading_fromJson,
  FeatureReading: FeatureReading_fromJson,
  ContactElement: ContactElement_fromJson,
  BinaryContact: BinaryContact_fromJson,
  TriangulatedSet: TriangulatedSet_fromJson,
  WellboreFrame: WellboreFrame_fromJson,
  WellboreTrajectory: WellboreTrajectory_fromJson,
  ContinuousProperty: ContinuousProperty_fromJson,
  SaturationFunction: SaturationFunction_fromJson,
  UncertainQuantityParameter: UncertainQuantityParameter_fromJson,
  ProvenanceActivity: ProvenanceActivity_fromJson,
  SeismicLineFeature: SeismicLineFeature_fromJson,
  Grid3d: Grid3d_fromJson,
  Regrid: Regrid_fromJson,
  ParentWindow: ParentWindow_fromJson,
  PatchBoundary: PatchBoundary_fromJson,
  Grid2d: Grid2d_fromJson,
  PointSet: PointSet_fromJson,
  PolylineSet: PolylineSet_fromJson,
  SubRepresentation: SubRepresentation_fromJson,
  GridConnectionSet: GridConnectionSet_fromJson,
  WellboreMarkerFrame: WellboreMarkerFrame_fromJson,
  WellboreMarker: WellboreMarker_fromJson,
  MarkerBoundary: MarkerBoundary_fromJson,
  BlockedWellbore: BlockedWellbore_fromJson,
  DeviationSurvey: DeviationSurvey_fromJson,
  SealedSurfaceFramework: SealedSurfaceFramework_fromJson,
  ContactPatch: ContactPatch_fromJson,
  FrameworkContact: FrameworkContact_fromJson,
  ContactIdentity: ContactIdentity_fromJson,
  NonSealedSurfaceFramework: NonSealedSurfaceFramework_fromJson,
  SealedVolumeFramework: SealedVolumeFramework_fromJson,
  VolumeShell: VolumeShell_fromJson,
  VolumeRegion: VolumeRegion_fromJson,
  ProjectedBoundEpsgCrs: ProjectedBoundEpsgCrs_fromJson,
  DiscreteProperty: DiscreteProperty_fromJson,
  CategoricalProperty: CategoricalProperty_fromJson,
  CommentProperty: CommentProperty_fromJson,
  GeometryProperty: GeometryProperty_fromJson,
  RockVolumeFeature: RockVolumeFeature_fromJson,
  Model: Model_fromJson,
  CulturalFeature: CulturalFeature_fromJson,
  WellboreIntervalSet: WellboreIntervalSet_fromJson,
  WellboreInterval: WellboreInterval_fromJson,
  LithologyDescription: LithologyDescription_fromJson,
  GeologicDescription: GeologicDescription_fromJson,
  ColumnFacet: ColumnFacet_fromJson,
  TableColumn: TableColumn_fromJson,
  Table: Table_fromJson,
  ExternalDataset: ExternalDataset_fromJson,
  Activity: Activity_fromJson,
  ActivityTemplate: ActivityTemplate_fromJson,
  AuthorityQualifiedName: AuthorityQualifiedName_fromJson,
  BooleanArrayFromIndexArray: BooleanArrayFromIndexArray_fromJson,
  BooleanArrayStatistics: BooleanArrayStatistics_fromJson,
  BooleanConstantArray: BooleanConstantArray_fromJson,
  BooleanExternalArray: BooleanExternalArray_fromJson,
  BooleanXmlArray: BooleanXmlArray_fromJson,
  Citation: Citation_fromJson,
  CollectionsToDataobjectsAssociationSet: CollectionsToDataobjectsAssociationSet_fromJson,
  CustomData: CustomData_fromJson,
  DataObjectParameter: DataObjectParameter_fromJson,
  DataObjectReference: DataObjectReference_fromJson,
  DataobjectCollection: DataobjectCollection_fromJson,
  DoubleParameterKey: DoubleParameterKey_fromJson,
  DoubleQuantityParameter: DoubleQuantityParameter_fromJson,
  ExtensionNameValue: ExtensionNameValue_fromJson,
  ExternalDataArray: ExternalDataArray_fromJson,
  ExternalDataArrayPart: ExternalDataArrayPart_fromJson,
  FloatingPointArrayStatistics: FloatingPointArrayStatistics_fromJson,
  GeologicTime: GeologicTime_fromJson,
  HorizontalAxes: HorizontalAxes_fromJson,
  IntegerArrayFromBooleanMaskArray: IntegerArrayFromBooleanMaskArray_fromJson,
  IntegerArrayStatistics: IntegerArrayStatistics_fromJson,
  IntegerConstantArray: IntegerConstantArray_fromJson,
  IntegerExternalArray: IntegerExternalArray_fromJson,
  IntegerLatticeArray: IntegerLatticeArray_fromJson,
  IntegerParameterKey: IntegerParameterKey_fromJson,
  IntegerQuantityParameter: IntegerQuantityParameter_fromJson,
  IntegerXmlArray: IntegerXmlArray_fromJson,
  LocalEngineering2dCrs: LocalEngineering2dCrs_fromJson,
  LocalEngineeringCompoundCrs: LocalEngineeringCompoundCrs_fromJson,
  OSDUIntegration: OSDUIntegration_fromJson,
  OSDULineageAssertion: OSDULineageAssertion_fromJson,
  OSDUSpatialLocationIntegration: OSDUSpatialLocationIntegration_fromJson,
  ObjectAlias: ObjectAlias_fromJson,
  ObjectParameterKey: ObjectParameterKey_fromJson,
  ParameterTemplate: ParameterTemplate_fromJson,
  ProjectedCrs: ProjectedCrs_fromJson,
  ProjectedEpsgCrs: ProjectedEpsgCrs_fromJson,
  ProjectedLocalAuthorityCrs: ProjectedLocalAuthorityCrs_fromJson,
  ProjectedUnknownCrs: ProjectedUnknownCrs_fromJson,
  ProjectedWktCrs: ProjectedWktCrs_fromJson,
  PropertyKind: PropertyKind_fromJson,
  SingleCollectionAssociation: SingleCollectionAssociation_fromJson,
  StringArrayStatistics: StringArrayStatistics_fromJson,
  StringMeasure: StringMeasure_fromJson,
  StringParameter: StringParameter_fromJson,
  StringParameterKey: StringParameterKey_fromJson,
  TimeIndex: TimeIndex_fromJson,
  TimeIndexParameter: TimeIndexParameter_fromJson,
  TimeIndexParameterKey: TimeIndexParameterKey_fromJson,
  TimeSeries: TimeSeries_fromJson,
  TimeSeriesParentage: TimeSeriesParentage_fromJson,
  Vector: Vector_fromJson,
  VerticalAxis: VerticalAxis_fromJson,
  VerticalCrs: VerticalCrs_fromJson,
  VerticalEpsgCrs: VerticalEpsgCrs_fromJson,
  VerticalLocalAuthorityCrs: VerticalLocalAuthorityCrs_fromJson,
  VerticalUnknownCrs: VerticalUnknownCrs_fromJson,
  VerticalWktCrs: VerticalWktCrs_fromJson,
  Color: Color_fromJson,
  ColorMapEntry: ColorMapEntry_fromJson,
  ColorMap: ColorMap_fromJson,
  ValueMapping: ValueMapping_fromJson,
  ColorChannel: ColorChannel_fromJson,
  AlphaStop: AlphaStop_fromJson,
  AlphaChannel: AlphaChannel_fromJson,
  SizeChannel: SizeChannel_fromJson,
  LineStyle: LineStyle_fromJson,
  Annotation: Annotation_fromJson,
  ContourStyle: ContourStyle_fromJson,
  ElementStyle: ElementStyle_fromJson,
  DisplayStyle: DisplayStyle_fromJson,
};
const TO_XML: Readonly<Record<string, (o: AnyRecord, el: XmlElement) => void>> = {
  LatticeOffset: LatticeOffset_toXml,
  Activation: Activation_toXml,
  DataArrayPart: DataArrayPart_toXml,
  AxisDefinition: AxisDefinition_toXml,
  WellboreAlignment: WellboreAlignment_toXml,
  GrowingObject: GrowingObject_toXml,
  LatticeAxis: LatticeAxis_toXml,
  PointLattice: PointLattice_toXml,
  Point3d: Point3d_toXml,
  SpatialEnvelope: SpatialEnvelope_toXml,
  IjkOption: IjkOption_toXml,
  PropertyFacet: PropertyFacet_toXml,
  DistributionParameter: DistributionParameter_toXml,
  DistributionPercentile: DistributionPercentile_toXml,
  Distribution: Distribution_toXml,
  UncertaintyComponent: UncertaintyComponent_toXml,
  ParameterCorrelation: ParameterCorrelation_toXml,
  StratigraphicRank: StratigraphicRank_toXml,
  ElementReference: ElementReference_toXml,
  VerticalMeasurement: VerticalMeasurement_toXml,
  LogCurveMetadata: LogCurveMetadata_toXml,
  TimeAttachment: TimeAttachment_toXml,
  ReferenceSupport: ReferenceSupport_toXml,
  SeismicContext: SeismicContext_toXml,
  SystemEnvelope: SystemEnvelope_toXml,
  BoundaryFeature: BoundaryFeature_toXml,
  Wellbore: Wellbore_toXml,
  SeismicLatticeFeature: SeismicLatticeFeature_toXml,
  ModelInterpretation: ModelInterpretation_toXml,
  FaultReading: FaultReading_toXml,
  BoundaryReading: BoundaryReading_toXml,
  UnitReading: UnitReading_toXml,
  FeatureReading: FeatureReading_toXml,
  ContactElement: ContactElement_toXml,
  BinaryContact: BinaryContact_toXml,
  TriangulatedSet: TriangulatedSet_toXml,
  WellboreFrame: WellboreFrame_toXml,
  WellboreTrajectory: WellboreTrajectory_toXml,
  ContinuousProperty: ContinuousProperty_toXml,
  SaturationFunction: SaturationFunction_toXml,
  UncertainQuantityParameter: UncertainQuantityParameter_toXml,
  ProvenanceActivity: ProvenanceActivity_toXml,
  SeismicLineFeature: SeismicLineFeature_toXml,
  Grid3d: Grid3d_toXml,
  Regrid: Regrid_toXml,
  ParentWindow: ParentWindow_toXml,
  PatchBoundary: PatchBoundary_toXml,
  Grid2d: Grid2d_toXml,
  PointSet: PointSet_toXml,
  PolylineSet: PolylineSet_toXml,
  SubRepresentation: SubRepresentation_toXml,
  GridConnectionSet: GridConnectionSet_toXml,
  WellboreMarkerFrame: WellboreMarkerFrame_toXml,
  WellboreMarker: WellboreMarker_toXml,
  MarkerBoundary: MarkerBoundary_toXml,
  BlockedWellbore: BlockedWellbore_toXml,
  DeviationSurvey: DeviationSurvey_toXml,
  SealedSurfaceFramework: SealedSurfaceFramework_toXml,
  ContactPatch: ContactPatch_toXml,
  FrameworkContact: FrameworkContact_toXml,
  ContactIdentity: ContactIdentity_toXml,
  NonSealedSurfaceFramework: NonSealedSurfaceFramework_toXml,
  SealedVolumeFramework: SealedVolumeFramework_toXml,
  VolumeShell: VolumeShell_toXml,
  VolumeRegion: VolumeRegion_toXml,
  ProjectedBoundEpsgCrs: ProjectedBoundEpsgCrs_toXml,
  DiscreteProperty: DiscreteProperty_toXml,
  CategoricalProperty: CategoricalProperty_toXml,
  CommentProperty: CommentProperty_toXml,
  GeometryProperty: GeometryProperty_toXml,
  RockVolumeFeature: RockVolumeFeature_toXml,
  Model: Model_toXml,
  CulturalFeature: CulturalFeature_toXml,
  WellboreIntervalSet: WellboreIntervalSet_toXml,
  WellboreInterval: WellboreInterval_toXml,
  LithologyDescription: LithologyDescription_toXml,
  GeologicDescription: GeologicDescription_toXml,
  ColumnFacet: ColumnFacet_toXml,
  TableColumn: TableColumn_toXml,
  Table: Table_toXml,
  ExternalDataset: ExternalDataset_toXml,
  Activity: Activity_toXml,
  ActivityTemplate: ActivityTemplate_toXml,
  AuthorityQualifiedName: AuthorityQualifiedName_toXml,
  BooleanArrayFromIndexArray: BooleanArrayFromIndexArray_toXml,
  BooleanArrayStatistics: BooleanArrayStatistics_toXml,
  BooleanConstantArray: BooleanConstantArray_toXml,
  BooleanExternalArray: BooleanExternalArray_toXml,
  BooleanXmlArray: BooleanXmlArray_toXml,
  Citation: Citation_toXml,
  CollectionsToDataobjectsAssociationSet: CollectionsToDataobjectsAssociationSet_toXml,
  CustomData: CustomData_toXml,
  DataObjectParameter: DataObjectParameter_toXml,
  DataObjectReference: DataObjectReference_toXml,
  DataobjectCollection: DataobjectCollection_toXml,
  DoubleParameterKey: DoubleParameterKey_toXml,
  DoubleQuantityParameter: DoubleQuantityParameter_toXml,
  ExtensionNameValue: ExtensionNameValue_toXml,
  ExternalDataArray: ExternalDataArray_toXml,
  ExternalDataArrayPart: ExternalDataArrayPart_toXml,
  FloatingPointArrayStatistics: FloatingPointArrayStatistics_toXml,
  GeologicTime: GeologicTime_toXml,
  HorizontalAxes: HorizontalAxes_toXml,
  IntegerArrayFromBooleanMaskArray: IntegerArrayFromBooleanMaskArray_toXml,
  IntegerArrayStatistics: IntegerArrayStatistics_toXml,
  IntegerConstantArray: IntegerConstantArray_toXml,
  IntegerExternalArray: IntegerExternalArray_toXml,
  IntegerLatticeArray: IntegerLatticeArray_toXml,
  IntegerParameterKey: IntegerParameterKey_toXml,
  IntegerQuantityParameter: IntegerQuantityParameter_toXml,
  IntegerXmlArray: IntegerXmlArray_toXml,
  LocalEngineering2dCrs: LocalEngineering2dCrs_toXml,
  LocalEngineeringCompoundCrs: LocalEngineeringCompoundCrs_toXml,
  OSDUIntegration: OSDUIntegration_toXml,
  OSDULineageAssertion: OSDULineageAssertion_toXml,
  OSDUSpatialLocationIntegration: OSDUSpatialLocationIntegration_toXml,
  ObjectAlias: ObjectAlias_toXml,
  ObjectParameterKey: ObjectParameterKey_toXml,
  ParameterTemplate: ParameterTemplate_toXml,
  ProjectedCrs: ProjectedCrs_toXml,
  ProjectedEpsgCrs: ProjectedEpsgCrs_toXml,
  ProjectedLocalAuthorityCrs: ProjectedLocalAuthorityCrs_toXml,
  ProjectedUnknownCrs: ProjectedUnknownCrs_toXml,
  ProjectedWktCrs: ProjectedWktCrs_toXml,
  PropertyKind: PropertyKind_toXml,
  SingleCollectionAssociation: SingleCollectionAssociation_toXml,
  StringArrayStatistics: StringArrayStatistics_toXml,
  StringMeasure: StringMeasure_toXml,
  StringParameter: StringParameter_toXml,
  StringParameterKey: StringParameterKey_toXml,
  TimeIndex: TimeIndex_toXml,
  TimeIndexParameter: TimeIndexParameter_toXml,
  TimeIndexParameterKey: TimeIndexParameterKey_toXml,
  TimeSeries: TimeSeries_toXml,
  TimeSeriesParentage: TimeSeriesParentage_toXml,
  Vector: Vector_toXml,
  VerticalAxis: VerticalAxis_toXml,
  VerticalCrs: VerticalCrs_toXml,
  VerticalEpsgCrs: VerticalEpsgCrs_toXml,
  VerticalLocalAuthorityCrs: VerticalLocalAuthorityCrs_toXml,
  VerticalUnknownCrs: VerticalUnknownCrs_toXml,
  VerticalWktCrs: VerticalWktCrs_toXml,
  Color: Color_toXml,
  ColorMapEntry: ColorMapEntry_toXml,
  ColorMap: ColorMap_toXml,
  ValueMapping: ValueMapping_toXml,
  ColorChannel: ColorChannel_toXml,
  AlphaStop: AlphaStop_toXml,
  AlphaChannel: AlphaChannel_toXml,
  SizeChannel: SizeChannel_toXml,
  LineStyle: LineStyle_toXml,
  Annotation: Annotation_toXml,
  ContourStyle: ContourStyle_toXml,
  ElementStyle: ElementStyle_toXml,
  DisplayStyle: DisplayStyle_toXml,
};
const FROM_XML: Readonly<Record<string, (el: XmlElement) => object>> = {
  LatticeOffset: LatticeOffset_fromXml,
  Activation: Activation_fromXml,
  DataArrayPart: DataArrayPart_fromXml,
  AxisDefinition: AxisDefinition_fromXml,
  WellboreAlignment: WellboreAlignment_fromXml,
  GrowingObject: GrowingObject_fromXml,
  LatticeAxis: LatticeAxis_fromXml,
  PointLattice: PointLattice_fromXml,
  Point3d: Point3d_fromXml,
  SpatialEnvelope: SpatialEnvelope_fromXml,
  IjkOption: IjkOption_fromXml,
  PropertyFacet: PropertyFacet_fromXml,
  DistributionParameter: DistributionParameter_fromXml,
  DistributionPercentile: DistributionPercentile_fromXml,
  Distribution: Distribution_fromXml,
  UncertaintyComponent: UncertaintyComponent_fromXml,
  ParameterCorrelation: ParameterCorrelation_fromXml,
  StratigraphicRank: StratigraphicRank_fromXml,
  ElementReference: ElementReference_fromXml,
  VerticalMeasurement: VerticalMeasurement_fromXml,
  LogCurveMetadata: LogCurveMetadata_fromXml,
  TimeAttachment: TimeAttachment_fromXml,
  ReferenceSupport: ReferenceSupport_fromXml,
  SeismicContext: SeismicContext_fromXml,
  SystemEnvelope: SystemEnvelope_fromXml,
  BoundaryFeature: BoundaryFeature_fromXml,
  Wellbore: Wellbore_fromXml,
  SeismicLatticeFeature: SeismicLatticeFeature_fromXml,
  ModelInterpretation: ModelInterpretation_fromXml,
  FaultReading: FaultReading_fromXml,
  BoundaryReading: BoundaryReading_fromXml,
  UnitReading: UnitReading_fromXml,
  FeatureReading: FeatureReading_fromXml,
  ContactElement: ContactElement_fromXml,
  BinaryContact: BinaryContact_fromXml,
  TriangulatedSet: TriangulatedSet_fromXml,
  WellboreFrame: WellboreFrame_fromXml,
  WellboreTrajectory: WellboreTrajectory_fromXml,
  ContinuousProperty: ContinuousProperty_fromXml,
  SaturationFunction: SaturationFunction_fromXml,
  UncertainQuantityParameter: UncertainQuantityParameter_fromXml,
  ProvenanceActivity: ProvenanceActivity_fromXml,
  SeismicLineFeature: SeismicLineFeature_fromXml,
  Grid3d: Grid3d_fromXml,
  Regrid: Regrid_fromXml,
  ParentWindow: ParentWindow_fromXml,
  PatchBoundary: PatchBoundary_fromXml,
  Grid2d: Grid2d_fromXml,
  PointSet: PointSet_fromXml,
  PolylineSet: PolylineSet_fromXml,
  SubRepresentation: SubRepresentation_fromXml,
  GridConnectionSet: GridConnectionSet_fromXml,
  WellboreMarkerFrame: WellboreMarkerFrame_fromXml,
  WellboreMarker: WellboreMarker_fromXml,
  MarkerBoundary: MarkerBoundary_fromXml,
  BlockedWellbore: BlockedWellbore_fromXml,
  DeviationSurvey: DeviationSurvey_fromXml,
  SealedSurfaceFramework: SealedSurfaceFramework_fromXml,
  ContactPatch: ContactPatch_fromXml,
  FrameworkContact: FrameworkContact_fromXml,
  ContactIdentity: ContactIdentity_fromXml,
  NonSealedSurfaceFramework: NonSealedSurfaceFramework_fromXml,
  SealedVolumeFramework: SealedVolumeFramework_fromXml,
  VolumeShell: VolumeShell_fromXml,
  VolumeRegion: VolumeRegion_fromXml,
  ProjectedBoundEpsgCrs: ProjectedBoundEpsgCrs_fromXml,
  DiscreteProperty: DiscreteProperty_fromXml,
  CategoricalProperty: CategoricalProperty_fromXml,
  CommentProperty: CommentProperty_fromXml,
  GeometryProperty: GeometryProperty_fromXml,
  RockVolumeFeature: RockVolumeFeature_fromXml,
  Model: Model_fromXml,
  CulturalFeature: CulturalFeature_fromXml,
  WellboreIntervalSet: WellboreIntervalSet_fromXml,
  WellboreInterval: WellboreInterval_fromXml,
  LithologyDescription: LithologyDescription_fromXml,
  GeologicDescription: GeologicDescription_fromXml,
  ColumnFacet: ColumnFacet_fromXml,
  TableColumn: TableColumn_fromXml,
  Table: Table_fromXml,
  ExternalDataset: ExternalDataset_fromXml,
  Activity: Activity_fromXml,
  ActivityTemplate: ActivityTemplate_fromXml,
  AuthorityQualifiedName: AuthorityQualifiedName_fromXml,
  BooleanArrayFromIndexArray: BooleanArrayFromIndexArray_fromXml,
  BooleanArrayStatistics: BooleanArrayStatistics_fromXml,
  BooleanConstantArray: BooleanConstantArray_fromXml,
  BooleanExternalArray: BooleanExternalArray_fromXml,
  BooleanXmlArray: BooleanXmlArray_fromXml,
  Citation: Citation_fromXml,
  CollectionsToDataobjectsAssociationSet: CollectionsToDataobjectsAssociationSet_fromXml,
  CustomData: CustomData_fromXml,
  DataObjectParameter: DataObjectParameter_fromXml,
  DataObjectReference: DataObjectReference_fromXml,
  DataobjectCollection: DataobjectCollection_fromXml,
  DoubleParameterKey: DoubleParameterKey_fromXml,
  DoubleQuantityParameter: DoubleQuantityParameter_fromXml,
  ExtensionNameValue: ExtensionNameValue_fromXml,
  ExternalDataArray: ExternalDataArray_fromXml,
  ExternalDataArrayPart: ExternalDataArrayPart_fromXml,
  FloatingPointArrayStatistics: FloatingPointArrayStatistics_fromXml,
  GeologicTime: GeologicTime_fromXml,
  HorizontalAxes: HorizontalAxes_fromXml,
  IntegerArrayFromBooleanMaskArray: IntegerArrayFromBooleanMaskArray_fromXml,
  IntegerArrayStatistics: IntegerArrayStatistics_fromXml,
  IntegerConstantArray: IntegerConstantArray_fromXml,
  IntegerExternalArray: IntegerExternalArray_fromXml,
  IntegerLatticeArray: IntegerLatticeArray_fromXml,
  IntegerParameterKey: IntegerParameterKey_fromXml,
  IntegerQuantityParameter: IntegerQuantityParameter_fromXml,
  IntegerXmlArray: IntegerXmlArray_fromXml,
  LocalEngineering2dCrs: LocalEngineering2dCrs_fromXml,
  LocalEngineeringCompoundCrs: LocalEngineeringCompoundCrs_fromXml,
  OSDUIntegration: OSDUIntegration_fromXml,
  OSDULineageAssertion: OSDULineageAssertion_fromXml,
  OSDUSpatialLocationIntegration: OSDUSpatialLocationIntegration_fromXml,
  ObjectAlias: ObjectAlias_fromXml,
  ObjectParameterKey: ObjectParameterKey_fromXml,
  ParameterTemplate: ParameterTemplate_fromXml,
  ProjectedCrs: ProjectedCrs_fromXml,
  ProjectedEpsgCrs: ProjectedEpsgCrs_fromXml,
  ProjectedLocalAuthorityCrs: ProjectedLocalAuthorityCrs_fromXml,
  ProjectedUnknownCrs: ProjectedUnknownCrs_fromXml,
  ProjectedWktCrs: ProjectedWktCrs_fromXml,
  PropertyKind: PropertyKind_fromXml,
  SingleCollectionAssociation: SingleCollectionAssociation_fromXml,
  StringArrayStatistics: StringArrayStatistics_fromXml,
  StringMeasure: StringMeasure_fromXml,
  StringParameter: StringParameter_fromXml,
  StringParameterKey: StringParameterKey_fromXml,
  TimeIndex: TimeIndex_fromXml,
  TimeIndexParameter: TimeIndexParameter_fromXml,
  TimeIndexParameterKey: TimeIndexParameterKey_fromXml,
  TimeSeries: TimeSeries_fromXml,
  TimeSeriesParentage: TimeSeriesParentage_fromXml,
  Vector: Vector_fromXml,
  VerticalAxis: VerticalAxis_fromXml,
  VerticalCrs: VerticalCrs_fromXml,
  VerticalEpsgCrs: VerticalEpsgCrs_fromXml,
  VerticalLocalAuthorityCrs: VerticalLocalAuthorityCrs_fromXml,
  VerticalUnknownCrs: VerticalUnknownCrs_fromXml,
  VerticalWktCrs: VerticalWktCrs_fromXml,
  Color: Color_fromXml,
  ColorMapEntry: ColorMapEntry_fromXml,
  ColorMap: ColorMap_fromXml,
  ValueMapping: ValueMapping_fromXml,
  ColorChannel: ColorChannel_fromXml,
  AlphaStop: AlphaStop_fromXml,
  AlphaChannel: AlphaChannel_fromXml,
  SizeChannel: SizeChannel_fromXml,
  LineStyle: LineStyle_fromXml,
  Annotation: Annotation_fromXml,
  ContourStyle: ContourStyle_fromXml,
  ElementStyle: ElementStyle_fromXml,
  DisplayStyle: DisplayStyle_fromXml,
};
/** class name -> namespace prefix */
const NS_OF: Readonly<Record<string, string>> = {
  LatticeOffset: "resqml",
  Activation: "resqml",
  DataArrayPart: "resqml",
  AxisDefinition: "resqml",
  WellboreAlignment: "resqml",
  GrowingObject: "resqml",
  LatticeAxis: "resqml",
  PointLattice: "resqml",
  Point3d: "resqml",
  SpatialEnvelope: "resqml",
  IjkOption: "resqml",
  PropertyFacet: "resqml",
  DistributionParameter: "resqml",
  DistributionPercentile: "resqml",
  Distribution: "resqml",
  UncertaintyComponent: "resqml",
  ParameterCorrelation: "resqml",
  StratigraphicRank: "resqml",
  ElementReference: "resqml",
  VerticalMeasurement: "resqml",
  LogCurveMetadata: "resqml",
  TimeAttachment: "resqml",
  ReferenceSupport: "resqml",
  SeismicContext: "resqml",
  SystemEnvelope: "resqml",
  BoundaryFeature: "resqml",
  Wellbore: "resqml",
  SeismicLatticeFeature: "resqml",
  ModelInterpretation: "resqml",
  FaultReading: "resqml",
  BoundaryReading: "resqml",
  UnitReading: "resqml",
  FeatureReading: "resqml",
  ContactElement: "resqml",
  BinaryContact: "resqml",
  TriangulatedSet: "resqml",
  WellboreFrame: "resqml",
  WellboreTrajectory: "resqml",
  ContinuousProperty: "resqml",
  SaturationFunction: "resqml",
  UncertainQuantityParameter: "resqml",
  ProvenanceActivity: "resqml",
  SeismicLineFeature: "resqml",
  Grid3d: "resqml",
  Regrid: "resqml",
  ParentWindow: "resqml",
  PatchBoundary: "resqml",
  Grid2d: "resqml",
  PointSet: "resqml",
  PolylineSet: "resqml",
  SubRepresentation: "resqml",
  GridConnectionSet: "resqml",
  WellboreMarkerFrame: "resqml",
  WellboreMarker: "resqml",
  MarkerBoundary: "resqml",
  BlockedWellbore: "resqml",
  DeviationSurvey: "resqml",
  SealedSurfaceFramework: "resqml",
  ContactPatch: "resqml",
  FrameworkContact: "resqml",
  ContactIdentity: "resqml",
  NonSealedSurfaceFramework: "resqml",
  SealedVolumeFramework: "resqml",
  VolumeShell: "resqml",
  VolumeRegion: "resqml",
  ProjectedBoundEpsgCrs: "resqml",
  DiscreteProperty: "resqml",
  CategoricalProperty: "resqml",
  CommentProperty: "resqml",
  GeometryProperty: "resqml",
  RockVolumeFeature: "resqml",
  Model: "resqml",
  CulturalFeature: "resqml",
  WellboreIntervalSet: "resqml",
  WellboreInterval: "resqml",
  LithologyDescription: "resqml",
  GeologicDescription: "resqml",
  ColumnFacet: "resqml",
  TableColumn: "resqml",
  Table: "resqml",
  ExternalDataset: "resqml",
  Activity: "eml",
  ActivityTemplate: "eml",
  AuthorityQualifiedName: "eml",
  BooleanArrayFromIndexArray: "eml",
  BooleanArrayStatistics: "eml",
  BooleanConstantArray: "eml",
  BooleanExternalArray: "eml",
  BooleanXmlArray: "eml",
  Citation: "eml",
  CollectionsToDataobjectsAssociationSet: "eml",
  CustomData: "eml",
  DataObjectParameter: "eml",
  DataObjectReference: "eml",
  DataobjectCollection: "eml",
  DoubleParameterKey: "eml",
  DoubleQuantityParameter: "eml",
  ExtensionNameValue: "eml",
  ExternalDataArray: "eml",
  ExternalDataArrayPart: "eml",
  FloatingPointArrayStatistics: "eml",
  GeologicTime: "eml",
  HorizontalAxes: "eml",
  IntegerArrayFromBooleanMaskArray: "eml",
  IntegerArrayStatistics: "eml",
  IntegerConstantArray: "eml",
  IntegerExternalArray: "eml",
  IntegerLatticeArray: "eml",
  IntegerParameterKey: "eml",
  IntegerQuantityParameter: "eml",
  IntegerXmlArray: "eml",
  LocalEngineering2dCrs: "eml",
  LocalEngineeringCompoundCrs: "eml",
  OSDUIntegration: "eml",
  OSDULineageAssertion: "eml",
  OSDUSpatialLocationIntegration: "eml",
  ObjectAlias: "eml",
  ObjectParameterKey: "eml",
  ParameterTemplate: "eml",
  ProjectedCrs: "eml",
  ProjectedEpsgCrs: "eml",
  ProjectedLocalAuthorityCrs: "eml",
  ProjectedUnknownCrs: "eml",
  ProjectedWktCrs: "eml",
  PropertyKind: "eml",
  SingleCollectionAssociation: "eml",
  StringArrayStatistics: "eml",
  StringMeasure: "eml",
  StringParameter: "eml",
  StringParameterKey: "eml",
  TimeIndex: "eml",
  TimeIndexParameter: "eml",
  TimeIndexParameterKey: "eml",
  TimeSeries: "eml",
  TimeSeriesParentage: "eml",
  Vector: "eml",
  VerticalAxis: "eml",
  VerticalCrs: "eml",
  VerticalEpsgCrs: "eml",
  VerticalLocalAuthorityCrs: "eml",
  VerticalUnknownCrs: "eml",
  VerticalWktCrs: "eml",
  Color: "resqml",
  ColorMapEntry: "resqml",
  ColorMap: "resqml",
  ValueMapping: "resqml",
  ColorChannel: "resqml",
  AlphaStop: "resqml",
  AlphaChannel: "resqml",
  SizeChannel: "resqml",
  LineStyle: "resqml",
  Annotation: "resqml",
  ContourStyle: "resqml",
  ElementStyle: "resqml",
  DisplayStyle: "resqml",
};
/** root (top-level element) class names */
export const ROOTS: ReadonlySet<string> = new Set([
  "Activity",
  "ActivityTemplate",
  "BlockedWellbore",
  "BoundaryFeature",
  "CategoricalProperty",
  "CollectionsToDataobjectsAssociationSet",
  "ColorMap",
  "CommentProperty",
  "ContinuousProperty",
  "CulturalFeature",
  "DataobjectCollection",
  "DeviationSurvey",
  "DiscreteProperty",
  "DisplayStyle",
  "ExternalDataset",
  "GeometryProperty",
  "Grid2d",
  "Grid3d",
  "GridConnectionSet",
  "LocalEngineering2dCrs",
  "LocalEngineeringCompoundCrs",
  "Model",
  "ModelInterpretation",
  "NonSealedSurfaceFramework",
  "PointSet",
  "PolylineSet",
  "ProjectedCrs",
  "PropertyKind",
  "ProvenanceActivity",
  "RockVolumeFeature",
  "SealedSurfaceFramework",
  "SealedVolumeFramework",
  "SeismicLatticeFeature",
  "SeismicLineFeature",
  "SubRepresentation",
  "Table",
  "TimeSeries",
  "TriangulatedSet",
  "VerticalCrs",
  "Wellbore",
  "WellboreFrame",
  "WellboreIntervalSet",
  "WellboreMarkerFrame",
  "WellboreTrajectory",
]);

/** Record type guard: a plain object carrying a known `$type`. */
export function typeName(obj: unknown): string {
  const name = (obj as { $type?: unknown } | null)?.$type;
  if (typeof name !== "string" || !(name in TO_JSON)) throw new CodecError(`${JSON.stringify(name)} is not a RESQML record type`);
  return name;
}

/** Canonical `$type`-JSON of any record (tag first). */
export function toJson(obj: object): Record<string, unknown> {
  const name = typeName(obj);
  return { $type: name, ...TO_JSON[name](obj) };
}

/** Record from `$type`-JSON (any record type, dispatched on the tag). */
export function fromJson<T extends object = object>(j0: unknown): T {
  const j = rt.jsonObject(j0, "document");
  const name = j.$type;
  if (typeof name !== "string" || !(name in FROM_JSON)) throw new CodecError(`unknown $type ${JSON.stringify(name)}`);
  return FROM_JSON[name](j) as T;
}

/** Root element of a data object (the `schemaVersion` is the model's). */
export function toElement(obj: object): XmlElement {
  const name = typeName(obj);
  if (!ROOTS.has(name)) throw new CodecError(`${name} is not a top-level data object`);
  const prefix = NS_OF[name];
  const el = new XmlElement(NAMESPACES[prefix], name);
  TO_XML[name](obj, el);
  if (el.get("schemaVersion") !== null) {
    el.attrs = el.attrs.map(([ns, n, v]) => [ns, n, n === "schemaVersion" && ns === null ? SCHEMA_VERSION[prefix] : v]);
  }
  return el;
}

/** Canonical Energistics XML document text of a data object. */
export function toXml(obj: object): string {
  return rt.writeXml(toElement(obj), NAMESPACES);
}

export function fromElement(el: XmlElement): m.DataObject {
  const name = el.name;
  if (!ROOTS.has(name) || NAMESPACES[NS_OF[name]] !== el.ns) throw new CodecError(`not a RESQML 3.0 data object root: {${el.ns}}${name}`);
  return FROM_XML[name](el) as m.DataObject;
}

/** Data object from an Energistics XML document. */
export function fromXml(data: string | Uint8Array): m.DataObject {
  return fromElement(rt.parseXml(data));
}

/** Canonical JSON text (2-space indent, `-0`/non-finite doubles kept). */
export function dumpsJson(obj: object): string {
  return rt.stringifyJson(toJson(obj)) + "\n";
}

export function loadsJson<T extends object = object>(text: string): T {
  return fromJson<T>(rt.parseJson(text));
}
