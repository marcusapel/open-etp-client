// RESQML 3.0.0 typed bindings - GENERATED, do not edit.
// RESQML 3.0.0 data bindings generated from the RUM (model/model.yaml). The RESQML data standard is governed by the Energistics Product License Agreement (http://www.energistics.org/product-license-agreement). This generated tooling code is Apache-2.0. Do not hand-edit; regenerate via tools/generate_sdks.py.
export interface Measure { value: number; uom: string; }

export type GeneticBoundaryKind = "horizon" | "geobody boundary";
export type TectonicBoundaryKind = "fault" | "fracture";
export type BoundaryKind = "horizon" | "geobody boundary" | "fault" | "fracture";
export type SealState = "sealed" | "leaking" | "partially sealed" | "open" | "unknown";
export type SaturationFunctionKind = "relative permeability" | "capillary pressure";
export type SaturationProcess = "drainage" | "imbibition";
export type TableType = "Facies" | "SaturationFunction" | "PVT" | "Equilibration" | "RockCompressibility" | "Aquifer" | "SummaryVector" | "Volumetrics" | "DesignMatrix";
export type FluidPhase = "gas" | "oil" | "water";
export type SeismicAcquisitionMethod = "marine towed streamer" | "ocean bottom cable" | "ocean bottom node" | "land vibroseis" | "land dynamite" | "vertical seismic profile" | "crosswell";
export type SeismicPickingKind = "manual" | "automatic" | "mixed";
export type SeismicHorizonKind = "peak" | "trough" | "zero down" | "zero up" | "envelope" | "first arrival";
export type CollectionKindExtension = "resqml:gate evidence" | "resqml:working set" | "resqml:delivery package" | "resqml:simulation model" | "resqml:simulation case" | "resqml:simulation results" | "resqml:representation only" | "resqml:earth model";
export type CollectionPurpose = "folder" | "project" | "realization" | "scenario" | "study" | "resqml:gate evidence" | "resqml:working set" | "resqml:delivery package" | "resqml:simulation model" | "resqml:simulation case" | "resqml:simulation results" | "resqml:representation only" | "resqml:earth model";
export type LifecycleStage = "proposed" | "active" | "superseded" | "archived" | "deprecated";
export type IdentityKind = "collocation" | "previous collocation" | "equivalence" | "previous equivalence";
export type ContactVerb = "stops" | "splits" | "crosses";
export type ContactSide = "footwall" | "hanging wall" | "north" | "south" | "east" | "west" | "younger" | "older" | "both";
export type ContactMode = "conformable" | "extended" | "unconformable";
export type CulturalKind = "fieldblock" | "licenses" | "pipeline" | "project boundaries" | "model frontier";
export type StreamlineFlux = "oil" | "gas" | "water" | "total" | "other";
export type DataMaturity = "raw" | "edited" | "corrected" | "interpreted" | "derived";
export type ArrayElementType = "double" | "float" | "int64" | "int32" | "int16" | "int8" | "uint8" | "boolean" | "complex128" | "complex64" | "string";
export type ArrayEncoding = "external" | "constant" | "lattice" | "jagged" | "inline";
export type ArrayStorageFormat = "hdf5" | "parquet" | "zarr" | "jsonb";
export type ExternalResourceKind = "epc-hdf5" | "epca" | "zarr" | "parquet" | "simulation-deck" | "osdu-dataset" | "etp-dataobject";
export type ChannelIndexKind = "measured depth" | "true vertical depth" | "pass indexed depth" | "time" | "elapsed time" | "date time" | "temperature" | "pressure" | "scalar";
export type TimeSetKind = "single time" | "time series" | "equivalent times" | "unordered";
export type StatisticRole = "p10" | "p50" | "p90" | "average" | "standard deviation";
export type GeologicRole = "facies" | "lithology" | "depositional environment" | "stratigraphic unit";
export type RegionRole = "saturation" | "pvt" | "equilibration" | "fluid in place" | "rock" | "aquifer";
export type SensitivityRole = "base case" | "low case" | "high case" | "one-at-a-time variant";
export type DistributionFamily = "uniform" | "loguniform" | "triangular" | "normal" | "lognormal" | "truncated normal" | "discrete" | "beta" | "constant";
export type UncertaintyDomain = "measured depth" | "true vertical depth" | "easting" | "northing" | "elevation" | "radial";
export type CorrelationMethod = "pearson linear" | "spearman rank" | "copula";
export type StratigraphicRole = "Chronostratigraphic" | "Lithostratigraphic" | "Biostratigraphic" | "Chemostratigraphic" | "Magnetostratigraphic" | "Seismicstratigraphic" | "Sequencestratigraphic";
export type StratigraphicRankKind = "Chronostratigraphic.Eonothem" | "Chronostratigraphic.Erathem" | "Chronostratigraphic.System" | "Chronostratigraphic.Series" | "Chronostratigraphic.Stage" | "Chronostratigraphic.Chronozone" | "Lithostratigraphic.Group" | "Lithostratigraphic.Formation" | "Lithostratigraphic.Member" | "Biostratigraphic.Biozone" | "Biostratigraphic.Biosubzone" | "Chemostratigraphic.Chemozone" | "Magnetostratigraphic.Magnetochron" | "Sequencestratigraphic.SuperSequence" | "Sequencestratigraphic.CompositeSequenceSet" | "Sequencestratigraphic.CompositeSequence" | "Sequencestratigraphic.SequenceSet" | "Sequencestratigraphic.Sequence" | "Sequencestratigraphic.LowstandSystemsTract" | "Sequencestratigraphic.TransgressiveSystemsTract" | "Sequencestratigraphic.HighstandSystemsTract" | "Sequencestratigraphic.Parasequence" | "Sequencestratigraphic.ComplexSet" | "Sequencestratigraphic.Complex" | "Sequencestratigraphic.Channel" | "Sequencestratigraphic.StoreySet" | "Sequencestratigraphic.Storey" | "Sequencestratigraphic.Bedset" | "Sequencestratigraphic.Bed" | "Sequencestratigraphic.LaminaeSet" | "Sequencestratigraphic.Laminae";
export type PropertyFacetKindExtension = "geology" | "region";
export type PropertyFacetKind = "conditions" | "side" | "direction" | "netgross" | "qualifier" | "statistics" | "what" | "geology" | "region";
export type ThrowKind = "reverse" | "strike-slip" | "normal" | "thrust" | "scissor" | "variable";
export type SequenceSurfaceKind = "flooding" | "maximum flooding" | "regressive" | "maximum regressive" | "transgressive" | "maximum transgressive" | "abandonment" | "correlative conformity" | "ravinement" | "sequence boundary";
export type BiostratigraphicEvent = "FDO" | "TOP" | "BASE" | "LDO" | "FCO" | "LCO" | "FAO" | "LAO" | "LSAO";
export type DepositionMode = "proportional between top and bottom" | "parallel to bottom" | "parallel to top" | "parallel to another boundary" | "natural" | "relative geologic time";
export type DepositionalEnvironment = "Alluvial" | "Erg" | "Lacustrine" | "GlacigenicUndiff" | "Delta" | "Estuary" | "TideDominatedCoast" | "BarrierIsland" | "Shoreface" | "Shelf" | "UpperSlope" | "LowerSlope" | "BasinFloor" | "CarbonatePlatformUndifferentiated" | "RampUndifferentiated" | "Basinal" | "EvaporiteUndifferentiated";
export type DepositionalSubEnvironment = "AlluvialFan" | "Fluvial" | "Overbank" | "DuneComplex" | "DeltaFront" | "DeltaTop" | "Prodelta" | "Lagoon" | "Foreshore" | "Shoreface" | "Offshore" | "ChannelComplex" | "LobeComplex" | "Hemipelagic" | "Pelagic";
export type DepositionalSystemType = "Clastic" | "Carbonate" | "Evaporite" | "Volcanic" | "Intrusive" | "Metamorphic" | "Mixed";
export type LithologyType = "Sedimentite.Clastic.Sandstone" | "Sedimentite.Clastic.Siltstone" | "Sedimentite.Clastic.Shale" | "Sedimentite.Clastic.Claystone" | "Sedimentite.Clastic.Mudstone" | "Sedimentite.Clastic.Conglomerate" | "Sedimentite.Carbonate.Limestone" | "Sedimentite.Carbonate.Dolostone" | "Sedimentite.Carbonate.Marl" | "Sedimentite.Evaporite.Salt" | "Sedimentite.Evaporite.Anhydrite" | "Sedimentite.Coal" | "Magmatite.Extrusive.Basalt" | "Magmatite.Intrusive.Granite" | "Metamorphite.Gneiss";
export type LithologyQualifier = "Composition.Argillaceous" | "Composition.Calcaerous" | "Texture.Bioturbated" | "Texture.Carbonate.Grainstone" | "Cement.Calcite" | "Genesis.Marine" | "Mineral.Glauconite" | "Sorting.Well" | "Grain-Type.Bioclastic" | "Sample.Unconsolidated";
export type GrainSizeClass = "Grain-Size.Clay" | "Grain-Size.Silt" | "Grain-Size.VeryFineSand" | "Grain-Size.Fine" | "Grain-Size.Medium" | "Grain-Size.Coarse" | "Grain-Size.VeryCoarseSand" | "Grain-Size.Granule" | "Grain-Size.Pebble" | "Grain-Size.Cobble" | "Grain-Size.Boulder";
export type GrainSizeTrend = "fining upward" | "coarsening upward" | "uniform" | "symmetric" | "irregular";
export type DiageneticProcess = "Diagenesis.Compaction" | "Diagenesis.Cementation" | "Diagenesis.Dissolution" | "Diagenesis.Dolomitisation" | "Diagenesis.Dedolomitisation" | "Diagenesis.Recrystallisation" | "Diagenesis.Silicification" | "Diagenesis.Pyritisation" | "Diagenesis.Kaolinitisation" | "Diagenesis.Illitisation" | "Diagenesis.Chloritisation" | "Diagenesis.Albitisation" | "Diagenesis.Stylolitisation" | "Diagenesis.Fracturing";
export type MaterialEmplacement = "intrusive" | "non-intrusive";
export type Shape3d = "sheet" | "dyke" | "dome" | "mushroom" | "channel" | "delta" | "dune" | "fan" | "reef" | "wedge";
export type LineRole = "fault center line" | "pick" | "inner ring" | "outer ring" | "trajectory" | "interpretation line" | "contact" | "depositional line" | "erosion line" | "contour" | "pillar" | "break line" | "structural closure" | "culture";
export type SurfaceRole = "map" | "pick";
export type CellShape = "tetrahedral" | "pyramidal" | "prism" | "hexahedral" | "polyhedral";
export type MdDomain = "driller" | "logger";
export type VerticalMeasurementPath = "elevation" | "measured depth" | "true vertical depth" | "true vertical height";
export type FluidMarker = "gas down to" | "gas up to" | "oil down to" | "oil up to" | "water down to" | "water up to";
export type MarkerKind = "Lithostratigraphy" | "Chronostratigraphy" | "Biostratigraphy" | "SequenceStratigraphy" | "FluidStratigraphy" | "Magnetostratigraphy" | "Unspecified";
export type SurveyToolKind = "MWD+SRGM_A001Mc" | "MWD+HRGM_B001Mc" | "MWD+IFR1_A005Mc" | "MWD+IFR1+SAG+MS_A010Mc" | "EMS+SRGM_A014Mc" | "GYRO-MWD_A019Gb" | "GYRO-NS_A020Gb" | "GYRO-NS-CT_A021Gc" | "DIPMETER_A018Mb" | "INC-ONLY_A027Ub" | "BLIND_A026Ua" | "UNKNOWN_A029Ub" | "ZERO-ERROR_A030Ua";
export type BoundaryRelation = "conformable" | "unconformable" | "erosion" | "baselap";
export type FluidContact = "free water contact" | "gas oil contact" | "gas water contact" | "water oil contact" | "seal";
export type InterpretationDomain = "depth" | "time" | "mixed";
export type ColumnShape = "triangular" | "quadrilateral" | "polygonal";
export type PillarShape = "vertical" | "straight" | "curved";
export type KDirection = "down" | "up" | "not monotonic";
export type RockFluidPhase = "aquifer" | "gas cap" | "oil column" | "seal";
export type WellboreOpeningState = "Open" | "Closed" | "Squeeze";
export type LoggingMethod = "LWD" | "MWD" | "wireline" | "slickline" | "coiled tubing" | "mud logging" | "production logging" | "computed";
export type AxisRole = "tvd offset" | "normal offset" | "lateral offset" | "along-hole offset" | "tvdss" | "radial distance" | "toolface azimuth" | "azimuth" | "transmitter spacing" | "frequency" | "layer index" | "component" | "realization" | "time";
export type WellboreTrajectoryType = "Vertical" | "Inclined" | "Directional" | "Horizontal" | "Inclined.DeepInclined" | "Inclined.SType" | "Inclined.SlantHole" | "Horizontal.Level" | "Horizontal.ToeDown" | "Horizontal.ToeUp" | "Horizontal.Undulating";
export type WellActivityPhase = "Location/Site Prep" | "Conductor" | "Surface" | "Intermediate" | "Production" | "Completion" | "Lower Completion" | "Upper Completion" | "Well Test" | "Intervention/Workover" | "Tieback" | "Subsea" | "Wellhead/Tree" | "Clean/Displace" | "Suspend" | "Resume" | "Temporary Abandonment" | "Permanent Abandonment" | "Rig Move" | "Mobilisation" | "Demobilise" | "Prepare" | "Non-Well";
export type ModelKind = "structural" | "stratigraphic" | "stratigraphic-occurrence" | "rock-fluid" | "earth-model";
export type OrderingCriteria = "age" | "apparent depth" | "measured depth";
export type ColorMapKind = "continuous" | "discrete";
export type ColorInterpolationDomain = "rgb" | "hsv";
export type ColorInterpolationMethod = "linear" | "logarithmic";
export type ActivityParameterKind = "dataObject" | "double" | "integer" | "string" | "timestamp" | "subActivity";
export type AliasIdentifierKind = "abbreviation" | "acronym" | "common name" | "industry code" | "industry name" | "lease identifier" | "local language name" | "preferred name" | "project number" | "regulatory identifier" | "regulatory name" | "short name" | "subscription well name" | "unique identifier" | "wellbore number";
export type AreaUom = "acre" | "b" | "cm2" | "ft2" | "ha" | "in2" | "km2" | "m2" | "mi[US]2" | "mi2" | "mm2" | "section" | "um2" | "yd2";
export type AxisDirectionKind = "aft" | "away-from" | "clockwise" | "column-negative" | "column-positive" | "counter-clockwise" | "display-down" | "display-left" | "display-right" | "display-up" | "down" | "east" | "east-north-east" | "east-south-east" | "forward" | "future" | "geocentric x" | "geocentric y" | "geocentric z" | "north" | "north-east" | "north-north-east" | "north-north-west" | "north-west" | "past" | "port" | "row-negative" | "row-positive" | "south" | "south-east" | "south-south-east" | "south-south-west" | "south-west" | "starboard" | "towards" | "up" | "west" | "west-north-west" | "west-south-west";
export type AxisOrder2d = "easting northing" | "easting southing" | "southing easting" | "northing easting" | "westing southing" | "southing westing" | "northing westing" | "westing northing";
export type CollectionKind = "folder" | "project" | "realization" | "scenario" | "study";
export type ExistenceKind = "actual" | "planned" | "simulated" | "test";
export type FacetKind = "conditions" | "side" | "direction" | "netgross" | "qualifier" | "statistics" | "what";
export type IndexableElement = "cells" | "intervals from datum" | "column edges" | "columns" | "contacts" | "coordinate lines" | "edges" | "edges per column" | "enumerated elements" | "faces" | "faces per cell" | "interval edges" | "intervals" | "I0" | "I0 edges" | "J0" | "J0 edges" | "layers" | "lines" | "nodes" | "nodes per cell" | "nodes per edge" | "nodes per face" | "patches" | "pillars" | "regions" | "representation" | "subnodes" | "triangles";
export type IntegerType = "arrayOfInt8" | "arrayOfUInt8" | "arrayOfInt16LE" | "arrayOfInt32LE" | "arrayOfInt64LE" | "arrayOfUInt16LE" | "arrayOfUInt32LE" | "arrayOfUInt64LE" | "arrayOfInt16BE" | "arrayOfInt32BE" | "arrayOfInt64BE" | "arrayOfUInt16BE" | "arrayOfUInt32BE" | "arrayOfUInt64BE";
export type LegacyUnitOfMeasure = "1000scf/d" | "1000scf/mo" | "1000scf/stb" | "1000scm" | "1000scm/d" | "1000scm/mo" | "1000stb" | "1000stb/d" | "1000stb/mo" | "1E6scf" | "1E6scf/d" | "1E6scf/mo" | "1E6scf/stb" | "1E6scm" | "1E6scm/d" | "1E6scm/mo" | "1E6stb" | "1E6stb/acre" | "1E6stb/acre.ft" | "1E6stb/d" | "1E6stb/mo" | "1E9scf" | "acre.ft/1E6stb" | "bbl/1000scf" | "bbl/1E6scf" | "bbl/scf" | "bbl/stb" | "ft3/scf" | "ft3/stb" | "galUS/1000scf" | "kg/scm" | "kscf" | "lbm/1000scf" | "lbm/1E6scf" | "m3/scm" | "ml/scm" | "Pa/scm" | "psi/1000scf" | "psi/1E6scf" | "psia" | "psig" | "scf" | "scf/bbl" | "scf/d" | "scf/ft2" | "scf/ft3" | "scf/scf" | "scf/stb" | "scm" | "scm/d" | "scm/h" | "scm/m2" | "scm/m3" | "scm/mo" | "scm/s" | "scm/scm" | "scm/stb" | "stb" | "stb/1000scf" | "stb/1000scm" | "stb/1E6scf" | "stb/1E6scm" | "stb/acre" | "stb/bbl" | "stb/d" | "stb/mo" | "stb/scm" | "stb/stb";
export type LengthUom = "0.1 ft" | "0.1 ft[US]" | "0.1 in" | "0.1 yd" | "1/16 in" | "1/2 ft" | "1/32 in" | "1/64 in" | "10 ft" | "10 in" | "10 km" | "100 ft" | "100 km" | "1000 ft" | "30 ft" | "30 m" | "angstrom" | "chain" | "chain[BnA]" | "chain[BnB]" | "chain[Cla]" | "chain[Ind37]" | "chain[Se]" | "chain[SeT]" | "chain[US]" | "cm" | "dam" | "dm" | "Em" | "fathom" | "fm" | "ft" | "ft[BnA]" | "ft[BnB]" | "ft[Br36]" | "ft[Br65]" | "ft[Cla]" | "ft[GC]" | "ft[Ind]" | "ft[Ind37]" | "ft[Ind62]" | "ft[Ind75]" | "ft[Se]" | "ft[SeT]" | "ft[US]" | "fur[US]" | "Gm" | "hm" | "in" | "in[US]" | "km" | "link" | "link[BnA]" | "link[BnB]" | "link[Cla]" | "link[Se]" | "link[SeT]" | "link[US]" | "m" | "m[Ger]" | "mi" | "mi[naut]" | "mi[nautUK]" | "mi[US]" | "mil" | "mm" | "Mm" | "nm" | "pm" | "rod[US]" | "Tm" | "um" | "yd" | "yd[BnA]" | "yd[BnB]" | "yd[Cla]" | "yd[Ind]" | "yd[Ind37]" | "yd[Ind62]" | "yd[Ind75]" | "yd[Se]" | "yd[SeT]" | "yd[US]";
export type MeasureClass = "absorbed dose" | "activity of radioactivity" | "activity of radioactivity per volume" | "amount of substance" | "amount of substance per amount of substance" | "amount of substance per area" | "amount of substance per time" | "amount of substance per time per area" | "amount of substance per volume" | "angle per length" | "angle per volume" | "angular acceleration" | "angular velocity" | "api gamma ray" | "api gravity" | "api neutron" | "area" | "area per amount of substance" | "area per area" | "area per count" | "area per mass" | "area per time" | "area per volume" | "attenuation per frequency interval" | "capacitance" | "cation exchange capacity" | "data transfer speed" | "diffusion coefficient" | "diffusive time of flight" | "digital storage" | "dimensionless" | "dipole moment" | "dose equivalent" | "dynamic viscosity" | "electric charge" | "electric charge per area" | "electric charge per mass" | "electric charge per volume" | "electric conductance" | "electric conductivity" | "electric current" | "electric current density" | "electric field strength" | "electric potential difference" | "electric resistance" | "electric resistance per length" | "electrical resistivity" | "electromagnetic moment" | "energy" | "energy length per area" | "energy length per time area temperature" | "energy per area" | "energy per length" | "energy per mass" | "energy per mass per time" | "energy per volume" | "force" | "force area" | "force length per length" | "force per force" | "force per length" | "force per volume" | "frequency" | "frequency interval" | "heat capacity" | "heat flow rate" | "heat transfer coefficient" | "illuminance" | "inductance" | "isothermal compressibility" | "kinematic viscosity" | "length" | "length per angle" | "length per length" | "length per mass" | "length per pressure" | "length per temperature" | "length per time" | "length per volume" | "light exposure" | "linear acceleration" | "linear thermal expansion" | "logarithmic power ratio" | "logarithmic power ratio per length" | "luminance" | "luminous efficacy" | "luminous flux" | "luminous intensity" | "magnetic dipole moment" | "magnetic field strength" | "magnetic flux" | "magnetic flux density" | "magnetic flux density per length" | "magnetic permeability" | "magnetic vector potential" | "mass" | "mass length" | "mass per area" | "mass per energy" | "mass per length" | "mass per mass" | "mass per time" | "mass per time per area" | "mass per time per length" | "mass per volume" | "mass per volume per length" | "mass per volume per pressure" | "mass per volume per temperature" | "mobility" | "molar energy" | "molar heat capacity" | "molar volume" | "molecular weight" | "moment of force" | "moment of inertia" | "momentum" | "normalized power" | "permeability length" | "permeability rock" | "permittivity" | "plane angle" | "potential difference per power drop" | "power" | "power per area" | "power per power" | "power per volume" | "pressure" | "pressure per flowrate" | "pressure per flowrate squared" | "pressure per pressure" | "pressure per time" | "pressure per volume" | "pressure squared" | "pressure squared per force time per area" | "pressure time per volume" | "quantity of light" | "radiance" | "radiant intensity" | "reciprocal area" | "reciprocal electric potential difference" | "reciprocal force" | "reciprocal length" | "reciprocal mass" | "reciprocal mass time" | "reciprocal pressure" | "reciprocal time" | "reciprocal volume" | "reluctance" | "second moment of area" | "signaling event per time" | "solid angle" | "specific heat capacity" | "temperature interval" | "temperature interval per length" | "temperature interval per pressure" | "temperature interval per time" | "thermal conductance" | "thermal conductivity" | "thermal diffusivity" | "thermal insulance" | "thermal resistance" | "thermodynamic temperature" | "thermodynamic temperature per thermodynamic temperature" | "time" | "time per length" | "time per mass" | "time per time" | "time per volume" | "vertical coordinate" | "volume" | "volume flow rate per volume flow rate" | "volume per area" | "volume per length" | "volume per mass" | "volume per pressure" | "volume per rotation" | "volume per time" | "volume per time length" | "volume per time per area" | "volume per time per length" | "volume per time per pressure" | "volume per time per pressure length" | "volume per time per time" | "volume per time per volume" | "volume per volume" | "volumetric heat transfer coefficient" | "volumetric thermal expansion" | "unitless";
export type NorthReferenceKind = "astronomic north" | "compass north" | "grid north" | "magnetic north" | "plant north" | "true north";
export type OSDULineageRelationshipKind = "direct" | "indirect" | "reference";
export type PlaneAngleUom = "0.001 seca" | "ccgr" | "cgr" | "dega" | "gon" | "krad" | "mila" | "mina" | "Mrad" | "mrad" | "rad" | "rev" | "seca" | "urad";
export type QuantityClassKind = "absorbed dose" | "activity of radioactivity" | "activity of radioactivity per volume" | "amount of substance" | "amount of substance per amount of substance" | "amount of substance per area" | "amount of substance per time" | "amount of substance per time per area" | "amount of substance per volume" | "angle per length" | "angle per volume" | "angular acceleration" | "angular velocity" | "api gamma ray" | "api gravity" | "api neutron" | "area" | "area per amount of substance" | "area per area" | "area per count" | "area per mass" | "area per time" | "area per volume" | "attenuation per frequency interval" | "capacitance" | "cation exchange capacity" | "data transfer speed" | "diffusion coefficient" | "diffusive time of flight" | "digital storage" | "dimensionless" | "dipole moment" | "dose equivalent" | "dynamic viscosity" | "electric charge" | "electric charge per area" | "electric charge per mass" | "electric charge per volume" | "electric conductance" | "electric conductivity" | "electric current" | "electric current density" | "electric field strength" | "electric potential difference" | "electric resistance" | "electric resistance per length" | "electrical resistivity" | "electromagnetic moment" | "energy" | "energy length per area" | "energy length per time area temperature" | "energy per area" | "energy per length" | "energy per mass" | "energy per mass per time" | "energy per volume" | "force" | "force area" | "force length per length" | "force per force" | "force per length" | "force per volume" | "frequency" | "frequency interval" | "heat capacity" | "heat flow rate" | "heat transfer coefficient" | "illuminance" | "inductance" | "isothermal compressibility" | "kinematic viscosity" | "length" | "length per angle" | "length per length" | "length per mass" | "length per pressure" | "length per temperature" | "length per time" | "length per volume" | "light exposure" | "linear acceleration" | "linear thermal expansion" | "logarithmic power ratio" | "logarithmic power ratio per length" | "luminance" | "luminous efficacy" | "luminous flux" | "luminous intensity" | "magnetic dipole moment" | "magnetic field strength" | "magnetic flux" | "magnetic flux density" | "magnetic flux density per length" | "magnetic permeability" | "magnetic vector potential" | "mass" | "mass length" | "mass per area" | "mass per energy" | "mass per length" | "mass per mass" | "mass per time" | "mass per time per area" | "mass per time per length" | "mass per volume" | "mass per volume per length" | "mass per volume per pressure" | "mass per volume per temperature" | "mobility" | "molar energy" | "molar heat capacity" | "molar volume" | "molecular weight" | "moment of force" | "moment of inertia" | "momentum" | "normalized power" | "pressure per flowrate" | "pressure per flowrate squared" | "permeability length" | "permeability rock" | "permittivity" | "plane angle" | "potential difference per power drop" | "power" | "power per area" | "power per power" | "power per volume" | "pressure" | "pressure per pressure" | "pressure per time" | "pressure per volume" | "pressure squared" | "pressure squared per force time per area" | "pressure time per volume" | "quantity of light" | "radiance" | "radiant intensity" | "reciprocal area" | "reciprocal electric potential difference" | "reciprocal force" | "reciprocal length" | "reciprocal mass" | "reciprocal mass time" | "reciprocal pressure" | "reciprocal time" | "reciprocal volume" | "reluctance" | "second moment of area" | "signaling event per time" | "solid angle" | "specific heat capacity" | "temperature interval" | "temperature interval per length" | "temperature interval per pressure" | "temperature interval per time" | "thermal conductance" | "thermal conductivity" | "thermal diffusivity" | "thermal insulance" | "thermal resistance" | "thermodynamic temperature" | "thermodynamic temperature per thermodynamic temperature" | "time" | "time per length" | "time per mass" | "time per time" | "time per volume" | "vertical coordinate" | "volume" | "volume flow rate per volume flow rate" | "volume per area" | "volume per length" | "volume per mass" | "volume per pressure" | "volume per rotation" | "volume per time" | "volume per time length" | "volume per time per area" | "volume per time per length" | "volume per time per pressure" | "volume per time per pressure length" | "volume per time per time" | "volume per time per volume" | "volume per volume" | "volumetric heat transfer coefficient" | "volumetric thermal expansion" | "unitless" | "not a measure";
export type ReferencePointKind = "casing flange" | "crown valve" | "derrick floor" | "ground level" | "kelly bushing" | "kickoff point" | "lowest astronomical tide" | "mean high water" | "mean higher high water" | "mean low water" | "mean lower low water" | "mean sea level" | "mean tide level" | "rotary bushing" | "rotary table" | "seafloor" | "wellhead" | "well surface location";
export type TimeUom = "1/2 ms" | "100 ka[t]" | "a" | "a[t]" | "ca" | "cs" | "d" | "ds" | "Ea[t]" | "fa" | "Ga[t]" | "h" | "hs" | "ka[t]" | "Ma[t]" | "min" | "ms" | "na" | "ns" | "ps" | "s" | "Ta[t]" | "us" | "wk";
export type UnitOfMeasure = "%" | "%[area]" | "%[mass]" | "%[molar]" | "%[vol]" | "(bbl/d)/(bbl/d)" | "(m3/d)/(m3/d)" | "(m3/s)/(m3/s)" | "0.001 bbl/ft3" | "0.001 bbl/m3" | "0.001 d/ft3" | "0.001 gal[UK]/bbl" | "0.001 gal[UK]/gal[UK]" | "0.001 gal[US]/bbl" | "0.001 gal[US]/ft3" | "0.001 gal[US]/gal[US]" | "0.001 h/ft" | "0.001 kPa2/cP" | "0.001 lbm/bbl" | "0.001 lbm/gal[UK]" | "0.001 lbm/gal[US]" | "0.001 psi/ft" | "0.001 pt[UK]/bbl" | "0.001 seca" | "0.01 bbl/bbl" | "0.01 dega/ft" | "0.01 degF/ft" | "0.01 dm3/km" | "0.01 ft/ft" | "0.01 grain/ft3" | "0.01 L/kg" | "0.01 L/km" | "0.01 lbf/ft" | "0.01 lbf/ft2" | "0.01 lbm/ft2" | "0.01 psi/ft" | "0.1 ft" | "0.1 ft[US]" | "0.1 gal[US]/bbl" | "0.1 in" | "0.1 L/bbl" | "0.1 lbm/bbl" | "0.1 pt[US]/bbl" | "0.1 yd" | "1/(kg.s)" | "1/16 in" | "1/2 ft" | "1/2 ms" | "1/30 cm3/min" | "1/30 dega/ft" | "1/30 dega/m" | "1/30 lbf/m" | "1/30 m/m" | "1/30 N/m" | "1/32 in" | "1/64 in" | "1/a" | "1/angstrom" | "1/bar" | "1/bbl" | "1/cm" | "1/d" | "1/degC" | "1/degF" | "1/degR" | "1/ft" | "1/ft2" | "1/ft3" | "1/g" | "1/gal[UK]" | "1/gal[US]" | "1/H" | "1/h" | "1/in" | "1/K" | "1/kg" | "1/km2" | "1/kPa" | "1/L" | "1/lbf" | "1/lbm" | "1/m" | "1/m2" | "1/m3" | "1/mi" | "1/mi2" | "1/min" | "1/mm" | "1/ms" | "1/N" | "1/nm" | "1/Pa" | "1/pPa" | "1/psi" | "1/s" | "1/upsi" | "1/us" | "1/uV" | "1/V" | "1/wk" | "1/yd" | "10 ft" | "10 in" | "10 km" | "10 kN" | "10 Mg/m3" | "100 ft" | "100 ft/dega" | "100 ka[t]" | "100 km" | "1000 bbl" | "1000 bbl.ft/d" | "1000 bbl/d" | "1000 ft" | "1000 ft/h" | "1000 ft/s" | "1000 ft3" | "1000 ft3/(d.ft)" | "1000 ft3/(psi.d)" | "1000 ft3/bbl" | "1000 ft3/d" | "1000 gal[UK]" | "1000 gal[US]" | "1000 lbf.ft" | "1000 m3" | "1000 m3/(d.m)" | "1000 m3/(h.m)" | "1000 m3/d" | "1000 m3/h" | "1000 m3/m3" | "1000 m4/d" | "1E12 ft3" | "1E6 (ft3/d)/(bbl/d)" | "1E-6 acre.ft/bbl" | "1E6 bbl" | "1E6 bbl/(acre.ft)" | "1E6 bbl/acre" | "1E6 bbl/d" | "1E-6 bbl/ft3" | "1E-6 bbl/m3" | "1E6 Btu[IT]" | "1E6 Btu[IT]/h" | "1E6 ft3" | "1E6 ft3/(acre.ft)" | "1E6 ft3/bbl" | "1E6 ft3/d" | "1E-6 gal[US]" | "1E6 lbm/a" | "1E6 m3" | "1E-6 m3/(m3.degC)" | "1E-6 m3/(m3.degF)" | "1E6 m3/d" | "1E-9 1/ft" | "1E9 bbl" | "1E9 ft3" | "30 ft" | "30 ft/dega" | "30 m" | "30 m/dega" | "A" | "a" | "A.h" | "A.m2" | "A.s" | "A.s/kg" | "A.s/m3" | "A/cm2" | "A/ft2" | "A/m" | "A/m2" | "A/mm" | "A/mm2" | "a[t]" | "acre" | "acre.ft" | "ag" | "aJ" | "angstrom" | "at" | "atm" | "atm/ft" | "atm/h" | "atm/hm" | "atm/m" | "B" | "b" | "B.W" | "b/cm3" | "B/m" | "B/O" | "bar" | "bar/(1000m3/day)" | "bar/(1000m3/day)2" | "bar/(m3/day)" | "bar/(m3/day)2" | "bar/h" | "bar/km" | "bar/m" | "bar2" | "bar2/cP" | "bbl" | "bbl/(acre.ft)" | "bbl/(d.acre.ft)" | "bbl/(d.ft)" | "bbl/(ft.psi.d)" | "bbl/(kPa.d)" | "bbl/(psi.d)" | "bbl/acre" | "bbl/bbl" | "bbl/d" | "bbl/d2" | "bbl/ft" | "bbl/ft3" | "bbl/h" | "bbl/h2" | "bbl/in" | "bbl/m3" | "bbl/mi" | "bbl/min" | "bbl/psi" | "bbl/ton[UK]" | "bbl/ton[US]" | "Bd" | "bit" | "bit/s" | "Bq" | "Bq/kg" | "Bq/m3" | "Btu[IT]" | "Btu[IT].in/(h.ft2.degF)" | "Btu[IT]/(h.ft.degF)" | "Btu[IT]/(h.ft2)" | "Btu[IT]/(h.ft2.degF)" | "Btu[IT]/(h.ft2.degR)" | "Btu[IT]/(h.ft3)" | "Btu[IT]/(h.ft3.degF)" | "Btu[IT]/(h.m2.degC)" | "Btu[IT]/(hp.h)" | "Btu[IT]/(lbm.degF)" | "Btu[IT]/(lbm.degR)" | "Btu[IT]/(lbmol.degF)" | "Btu[IT]/(s.ft2)" | "Btu[IT]/(s.ft2.degF)" | "Btu[IT]/(s.ft3)" | "Btu[IT]/(s.ft3.degF)" | "Btu[IT]/bbl" | "Btu[IT]/ft3" | "Btu[IT]/gal[UK]" | "Btu[IT]/gal[US]" | "Btu[IT]/h" | "Btu[IT]/lbm" | "Btu[IT]/lbmol" | "Btu[IT]/min" | "Btu[IT]/s" | "Btu[th]" | "Btu[UK]" | "byte" | "byte/s" | "C" | "C.m" | "C/cm2" | "C/cm3" | "C/g" | "C/kg" | "C/m2" | "C/m3" | "C/mm2" | "C/mm3" | "ca" | "cA" | "cal[IT]" | "cal[th]" | "cal[th]/(g.K)" | "cal[th]/(h.cm.degC)" | "cal[th]/(h.cm2)" | "cal[th]/(h.cm2.degC)" | "cal[th]/(h.cm3)" | "cal[th]/(mol.degC)" | "cal[th]/(s.cm.degC)" | "cal[th]/(s.cm2.degC)" | "cal[th]/(s.cm3)" | "cal[th]/cm3" | "cal[th]/g" | "cal[th]/h" | "cal[th]/kg" | "cal[th]/lbm" | "cal[th]/mL" | "cal[th]/mm3" | "cC" | "ccal[th]" | "ccgr" | "cd" | "cd/m2" | "cEuc" | "ceV" | "cF" | "cg" | "cgauss" | "cgr" | "cGy" | "cH" | "chain" | "chain[BnA]" | "chain[BnB]" | "chain[Cla]" | "chain[Ind37]" | "chain[Se]" | "chain[SeT]" | "chain[US]" | "cHz" | "Ci" | "cJ" | "cm" | "cm/a" | "cm/s" | "cm/s2" | "cm2" | "cm2/g" | "cm2/s" | "cm3" | "cm3/cm3" | "cm3/g" | "cm3/h" | "cm3/L" | "cm3/m3" | "cm3/min" | "cm3/s" | "cm4" | "cmH2O[4degC]" | "cN" | "cohm" | "cP" | "cPa" | "crd" | "cS" | "cs" | "cSt" | "cT" | "ct" | "cu" | "cV" | "cW" | "cWb" | "cwt[UK]" | "cwt[US]" | "d" | "D" | "D.ft" | "D.m" | "D/(Pa.s)" | "d/bbl" | "D/cP" | "d/ft3" | "d/m3" | "D[API]" | "dA" | "dam" | "daN" | "daN.m" | "dAPI" | "dB" | "dB.mW" | "dB.MW" | "dB.W" | "dB/ft" | "dB/km" | "dB/m" | "dB/O" | "dC" | "dcal[th]" | "dega" | "dega/ft" | "dega/h" | "dega/m" | "dega/min" | "dega/s" | "degC" | "degC.m2.h/kcal[th]" | "degC/ft" | "degC/h" | "degC/hm" | "degC/km" | "degC/kPa" | "degC/m" | "degC/min" | "degC/s" | "degF" | "degF.ft2.h/Btu[IT]" | "degF/ft" | "degF/h" | "degF/m" | "degF/min" | "degF/psi" | "degF/s" | "degR" | "dEuc" | "deV" | "dF" | "dgauss" | "dGy" | "dH" | "dHz" | "dJ" | "dm" | "dm/s" | "dm3" | "dm3/(kW.h)" | "dm3/kg" | "dm3/kmol" | "dm3/m" | "dm3/m3" | "dm3/MJ" | "dm3/s" | "dm3/s2" | "dm3/t" | "dN" | "dN.m" | "dohm" | "dP" | "dPa" | "drd" | "dS" | "ds" | "dT" | "dV" | "dW" | "dWb" | "dyne" | "dyne.cm2" | "dyne.s/cm2" | "dyne/cm" | "dyne/cm2" | "EA" | "Ea[t]" | "EC" | "Ecal[th]" | "EEuc" | "EeV" | "EF" | "Eg" | "Egauss" | "EGy" | "EH" | "EHz" | "EJ" | "EJ/a" | "Em" | "EN" | "Eohm" | "EP" | "EPa" | "Erd" | "erg" | "erg/a" | "erg/cm2" | "erg/cm3" | "erg/g" | "erg/kg" | "erg/m3" | "ES" | "ET" | "Euc" | "eV" | "EW" | "EWb" | "F" | "F/m" | "fa" | "fA" | "fathom" | "fC" | "fcal[th]" | "fEuc" | "feV" | "fF" | "fg" | "fgauss" | "fGy" | "fH" | "fHz" | "fJ" | "floz[UK]" | "floz[US]" | "fm" | "fN" | "fohm" | "footcandle" | "footcandle.s" | "fP" | "fPa" | "frd" | "fS" | "ft" | "fT" | "ft/bbl" | "ft/d" | "ft/dega" | "ft/degF" | "ft/ft" | "ft/ft3" | "ft/gal[US]" | "ft/h" | "ft/in" | "ft/lbm" | "ft/m" | "ft/mi" | "ft/min" | "ft/ms" | "ft/psi" | "ft/rad" | "ft/rev" | "ft/s" | "ft/s2" | "ft/us" | "ft[BnA]" | "ft[BnB]" | "ft[Br36]" | "ft[Br65]" | "ft[Cla]" | "ft[GC]" | "ft[Ind]" | "ft[Ind37]" | "ft[Ind62]" | "ft[Ind75]" | "ft[Se]" | "ft[SeT]" | "ft[US]" | "ft2" | "ft2/h" | "ft2/in3" | "ft2/lbm" | "ft2/s" | "ft3" | "ft3/(d.ft)" | "ft3/(ft.psi.d)" | "ft3/(min.ft2)" | "ft3/(s.ft2)" | "ft3/bbl" | "ft3/d" | "ft3/d2" | "ft3/ft" | "ft3/ft2" | "ft3/ft3" | "ft3/h" | "ft3/h2" | "ft3/kg" | "ft3/lbm" | "ft3/lbmol" | "ft3/min" | "ft3/min2" | "ft3/rad" | "ft3/s" | "ft3/s2" | "ft3/sack[94lbm]" | "fur[US]" | "fV" | "fW" | "fWb" | "g" | "g.ft/(cm3.s)" | "g.m/(cm3.s)" | "g/cm3" | "g/cm4" | "g/dm3" | "g/gal[UK]" | "g/gal[US]" | "g/kg" | "g/L" | "g/m3" | "g/mol" | "g/s" | "g/t" | "GA" | "Ga[t]" | "Gal" | "gal[UK]" | "gal[UK]/(h.ft)" | "gal[UK]/(h.ft2)" | "gal[UK]/(h.in)" | "gal[UK]/(h.in2)" | "gal[UK]/(min.ft)" | "gal[UK]/(min.ft2)" | "gal[UK]/d" | "gal[UK]/ft3" | "gal[UK]/h" | "gal[UK]/h2" | "gal[UK]/lbm" | "gal[UK]/mi" | "gal[UK]/min" | "gal[UK]/min2" | "gal[US]" | "gal[US]/(h.ft)" | "gal[US]/(h.ft2)" | "gal[US]/(h.in)" | "gal[US]/(h.in2)" | "gal[US]/(min.ft)" | "gal[US]/(min.ft2)" | "gal[US]/bbl" | "gal[US]/d" | "gal[US]/ft" | "gal[US]/ft3" | "gal[US]/h" | "gal[US]/h2" | "gal[US]/lbm" | "gal[US]/mi" | "gal[US]/min" | "gal[US]/min2" | "gal[US]/sack[94lbm]" | "gal[US]/ton[UK]" | "gal[US]/ton[US]" | "gAPI" | "gauss" | "gauss/cm" | "GBq" | "GC" | "Gcal[th]" | "GEuc" | "GeV" | "gf" | "GF" | "Gg" | "Ggauss" | "GGy" | "GH" | "GHz" | "GJ" | "Gm" | "GN" | "gn" | "Gohm" | "gon" | "GP" | "GPa" | "GPa/cm" | "GPa2" | "grain" | "grain/ft3" | "grain/gal[US]" | "Grd" | "GS" | "GT" | "GV" | "GW" | "GW.h" | "GWb" | "Gy" | "H" | "h" | "h/ft3" | "h/km" | "H/m" | "h/m3" | "ha" | "ha.m" | "hbar" | "hg" | "hL" | "hm" | "hN" | "hp" | "hp.h" | "hp.h/bbl" | "hp.h/lbm" | "hp/ft3" | "hp/in2" | "hp[elec]" | "hp[hyd]" | "hp[hyd]/in2" | "hp[metric]" | "hp[metric].h" | "hs" | "Hz" | "in" | "in/(in.degF)" | "in/a" | "in/min" | "in/s" | "in/s2" | "in[US]" | "in2" | "in2/ft2" | "in2/in2" | "in2/s" | "in3" | "in3/ft" | "in4" | "inH2O[39degF]" | "inH2O[60degF]" | "inHg[32degF]" | "inHg[60degF]" | "J" | "J.m/(s.m2.K)" | "J.m/m2" | "J/(g.K)" | "J/(kg.K)" | "J/(mol.K)" | "J/(s.m2.degC)" | "J/cm2" | "J/dm3" | "J/g" | "J/K" | "J/kg" | "J/m" | "J/m2" | "J/m3" | "J/mol" | "J/s" | "K" | "K.m2/kW" | "K.m2/W" | "K/km" | "K/m" | "K/Pa" | "K/s" | "K/W" | "kA" | "ka[t]" | "kC" | "kcal[th]" | "kcal[th].m/cm2" | "kcal[th]/(h.m.degC)" | "kcal[th]/(h.m2.degC)" | "kcal[th]/(kg.degC)" | "kcal[th]/cm3" | "kcal[th]/g" | "kcal[th]/h" | "kcal[th]/kg" | "kcal[th]/m3" | "kcal[th]/mol" | "kcd" | "kdyne" | "kEuc" | "keV" | "kF" | "kg" | "kg.m" | "kg.m/cm2" | "kg.m/s" | "kg.m2" | "kg/(kW.h)" | "kg/(m.s)" | "kg/(m2.s)" | "kg/d" | "kg/dm3" | "kg/dm4" | "kg/h" | "kg/J" | "kg/kg" | "kg/L" | "kg/m" | "kg/m2" | "kg/m3" | "kg/m4" | "kg/min" | "kg/MJ" | "kg/mol" | "kg/s" | "kg/sack[94lbm]" | "kg/t" | "kgauss" | "kgf" | "kgf.m" | "kgf.m/cm2" | "kgf.m/m" | "kgf.m2" | "kgf.s/m2" | "kgf/cm" | "kgf/cm2" | "kgf/kgf" | "kgf/m2" | "kgf/mm2" | "kGy" | "kH" | "kHz" | "Kibyte" | "kJ" | "kJ.m/(h.m2.K)" | "kJ/(h.m2.K)" | "kJ/(kg.K)" | "kJ/(kmol.K)" | "kJ/dm3" | "kJ/kg" | "kJ/kmol" | "kJ/m3" | "klbf" | "klbm" | "klbm/in" | "klx" | "km" | "km/cm" | "km/dm3" | "km/h" | "km/L" | "km/s" | "km2" | "km3" | "kmol" | "kmol/h" | "kmol/m3" | "kmol/s" | "kN" | "kN.m" | "kN.m2" | "kN/m" | "kN/m2" | "knot" | "kohm" | "kohm.m" | "kP" | "kPa" | "kPa.s/m" | "kPa/h" | "kPa/hm" | "kPa/m" | "kPa/min" | "kPa2" | "kPa2/cP" | "kpsi" | "kpsi2" | "krad" | "krd" | "kS" | "kS/m" | "kT" | "kV" | "kW" | "kW.h" | "kW.h/(kg.degC)" | "kW.h/dm3" | "kW.h/kg" | "kW.h/m3" | "kW/(m2.K)" | "kW/(m3.K)" | "kW/cm2" | "kW/m2" | "kW/m3" | "kWb" | "L" | "L/(bar.min)" | "L/h" | "L/kg" | "L/kmol" | "L/m" | "L/m3" | "L/min" | "L/mol" | "L/s" | "L/s2" | "L/t" | "L/ton[UK]" | "lbf" | "lbf.ft" | "lbf.ft/bbl" | "lbf.ft/gal[US]" | "lbf.ft/in" | "lbf.ft/in2" | "lbf.ft/lbm" | "lbf.ft/min" | "lbf.ft/s" | "lbf.in" | "lbf.in/in" | "lbf.in2" | "lbf.s/ft2" | "lbf.s/in2" | "lbf/ft" | "lbf/ft2" | "lbf/ft3" | "lbf/gal[US]" | "lbf/in" | "lbf/lbf" | "lbm" | "lbm.ft" | "lbm.ft/s" | "lbm.ft2" | "lbm.ft2/s2" | "lbm/(ft.h)" | "lbm/(ft.s)" | "lbm/(ft2.h)" | "lbm/(ft2.s)" | "lbm/(gal[UK].ft)" | "lbm/(gal[US].ft)" | "lbm/(hp.h)" | "lbm/bbl" | "lbm/d" | "lbm/ft" | "lbm/ft2" | "lbm/ft3" | "lbm/ft4" | "lbm/gal[UK]" | "lbm/gal[US]" | "lbm/h" | "lbm/in3" | "lbm/lbmol" | "lbm/min" | "lbm/s" | "lbmol" | "lbmol/(h.ft2)" | "lbmol/(s.ft2)" | "lbmol/ft3" | "lbmol/gal[UK]" | "lbmol/gal[US]" | "lbmol/h" | "lbmol/s" | "link" | "link[BnA]" | "link[BnB]" | "link[Cla]" | "link[Se]" | "link[SeT]" | "link[US]" | "lm" | "lm.s" | "lm/m2" | "lm/W" | "lx" | "lx.s" | "m" | "m/(m.K)" | "m/cm" | "m/d" | "m/dega" | "m/h" | "m/K" | "m/kg" | "m/km" | "m/kPa" | "m/m" | "m/m3" | "m/min" | "m/ms" | "m/Pa" | "m/rad" | "m/rev" | "m/s" | "m/s2" | "m[Ger]" | "m2" | "m2/(kPa.d)" | "m2/(Pa.s)" | "m2/cm3" | "m2/d" | "m2/g" | "m2/h" | "m2/kg" | "m2/m2" | "m2/m3" | "m2/mol" | "m2/s" | "m3" | "m3/(bar.d)" | "m3/(bar.h)" | "m3/(bar.min)" | "m3/(d.m)" | "m3/(h.m)" | "m3/(ha.m)" | "m3/(kPa.d)" | "m3/(kPa.h)" | "m3/(kW.h)" | "m3/(m3.K)" | "m3/(Pa.s)" | "m3/(psi.d)" | "m3/(s.ft)" | "m3/(s.m)" | "m3/(s.m2)" | "m3/(s.m3)" | "m3/bbl" | "m3/d" | "m3/d2" | "m3/g" | "m3/h" | "m3/J" | "m3/kg" | "m3/km" | "m3/kmol" | "m3/kPa" | "m3/m" | "m3/m2" | "m3/m3" | "m3/min" | "m3/mol" | "m3/Pa" | "m3/rad" | "m3/rev" | "m3/s" | "m3/s2" | "m3/t" | "m3/ton[UK]" | "m3/ton[US]" | "m4" | "m4/s" | "MA" | "mA" | "mA/cm2" | "mA/ft2" | "Ma[t]" | "mbar" | "MBq" | "MC" | "mC" | "mC/m2" | "Mcal[th]" | "mcal[th]" | "mCi" | "mD" | "mD.ft" | "mD.ft2/(lbf.s)" | "mD.in2/(lbf.s)" | "mD.m" | "mD/(Pa.s)" | "mD/cP" | "mEuc" | "MEuc" | "MeV" | "meV" | "MF" | "mF" | "mg" | "Mg" | "Mg/a" | "Mg/d" | "mg/dm3" | "mg/g" | "mg/gal[US]" | "Mg/h" | "Mg/in" | "mg/J" | "mg/kg" | "mg/L" | "Mg/m2" | "mg/m3" | "Mg/m3" | "Mg/min" | "mGal" | "mgauss" | "Mgauss" | "Mgf" | "mgn" | "MGy" | "mGy" | "MH" | "mH" | "MHz" | "mHz" | "mi" | "mi/gal[UK]" | "mi/gal[US]" | "mi/h" | "mi/in" | "mi[naut]" | "mi[nautUK]" | "mi[US]" | "mi[US]2" | "mi2" | "mi3" | "Mibyte" | "mil" | "mil/a" | "mila" | "min" | "min/ft" | "min/m" | "mina" | "MJ" | "mJ" | "MJ/a" | "mJ/cm2" | "MJ/kg" | "MJ/kmol" | "MJ/m" | "mJ/m2" | "MJ/m3" | "mL" | "mL/gal[UK]" | "mL/gal[US]" | "mL/mL" | "mm" | "Mm" | "mm/(mm.K)" | "mm/a" | "mm/s" | "mm2" | "mm2/mm2" | "mm2/s" | "mm3" | "mm3/J" | "mmHg[0degC]" | "mmol" | "MN" | "mN" | "mN.m2" | "mN/km" | "mN/m" | "Mohm" | "mohm" | "mol" | "mol.m2/(mol.s)" | "mol/(s.m2)" | "mol/m2" | "mol/m3" | "mol/mol" | "mol/s" | "MP" | "mP" | "MPa" | "mPa" | "mPa.s" | "MPa.s/m" | "MPa/h" | "MPa/m" | "Mpsi" | "mrad" | "Mrad" | "Mrd" | "mrd" | "mrem" | "mrem/h" | "ms" | "MS" | "mS" | "ms/cm" | "mS/cm" | "ms/ft" | "ms/in" | "mS/m" | "ms/m" | "ms/s" | "mSv" | "mSv/h" | "mT" | "mT/dm" | "mV" | "MV" | "mV/ft" | "mV/m" | "mW" | "MW" | "MW.h" | "MW.h/kg" | "MW.h/m3" | "mW/m2" | "mWb" | "MWb" | "N" | "N.m" | "N.m/m" | "N.m2" | "N.s/m2" | "N/m" | "N/m2" | "N/m3" | "N/mm2" | "N/N" | "nA" | "na" | "nAPI" | "nC" | "ncal[th]" | "nCi" | "nEuc" | "neV" | "nF" | "ng" | "ng/g" | "ng/l" | "ng/m3" | "ng/mg" | "ng/ml" | "ngauss" | "nGy" | "nH" | "nHz" | "nJ" | "nm" | "nm/s" | "nN" | "nohm" | "nohm.mil2/ft" | "nohm.mm2/m" | "nP" | "nPa" | "nrd" | "nS" | "ns" | "ns/ft" | "ns/m" | "nT" | "nV" | "nW" | "nWb" | "O" | "Oe" | "ohm" | "ohm.cm" | "ohm.m" | "ohm.m2/m" | "ohm/m" | "ozf" | "ozm" | "ozm[troy]" | "P" | "pA" | "Pa" | "Pa.s" | "Pa.s.m3/kg" | "Pa.s/m3" | "Pa.s2/m3" | "Pa/(1000m3/day)" | "Pa/(1000m3/day)2" | "Pa/(m3/day)" | "Pa/(m3/day)2" | "Pa/h" | "Pa/m" | "Pa/m3" | "Pa/s" | "Pa2" | "Pa2/(Pa.s)" | "pC" | "pcal[th]" | "pCi" | "pCi/g" | "pdl" | "pdl.cm2" | "pdl.ft" | "pdl/cm" | "pEuc" | "peV" | "pF" | "pg" | "pgauss" | "pGy" | "pHz" | "pJ" | "pm" | "pN" | "pohm" | "pP" | "pPa" | "ppk" | "ppm" | "ppm[mass]" | "ppm[vol]" | "ppm[vol]/degC" | "ppm[vol]/degF" | "prd" | "pS" | "ps" | "psi" | "psi.d/bbl" | "psi.s" | "psi/(1000000ft3/day)" | "psi/(1000000ft3/day)2" | "psi/(1000ft3/day)" | "psi/(1000ft3/day)2" | "psi/(bbl/day)" | "psi/(bbl/day)2" | "psi/ft" | "psi/h" | "psi/m" | "psi/min" | "psi2" | "psi2.d/(cP.ft3)" | "psi2/cP" | "pT" | "pt[UK]" | "pt[UK]/(hp.h)" | "pt[US]" | "pV" | "pW" | "pWb" | "qt[UK]" | "qt[US]" | "quad" | "quad/a" | "rad" | "rad/ft" | "rad/ft3" | "rad/m" | "rad/m3" | "rad/s" | "rad/s2" | "rd" | "rem" | "rem/h" | "rev" | "rev/ft" | "rev/m" | "rev/s" | "rod[US]" | "rpm" | "rpm/s" | "S" | "s" | "s/cm" | "s/ft" | "s/ft3" | "s/in" | "s/kg" | "s/L" | "S/m" | "s/m" | "s/m3" | "s/qt[UK]" | "s/qt[US]" | "s/s" | "sack[94lbm]" | "seca" | "section" | "sr" | "St" | "Sv" | "Sv/h" | "Sv/s" | "t" | "T" | "t/a" | "t/d" | "t/h" | "T/m" | "t/m3" | "t/min" | "TA" | "Ta[t]" | "TBq" | "TC" | "Tcal[th]" | "TD[API]" | "TD[API].m" | "TD[API]/(Pa.s)" | "TEuc" | "TeV" | "TF" | "Tg" | "Tgauss" | "TGy" | "TH" | "therm[EC]" | "therm[UK]" | "therm[US]" | "THz" | "TJ" | "TJ/a" | "Tm" | "TN" | "Tohm" | "ton[UK]" | "ton[UK]/a" | "ton[UK]/d" | "ton[UK]/h" | "ton[UK]/min" | "ton[US]" | "ton[US]/a" | "ton[US]/d" | "ton[US]/ft2" | "ton[US]/h" | "ton[US]/min" | "tonf[UK]" | "tonf[UK].ft2" | "tonf[UK]/ft" | "tonf[UK]/ft2" | "tonf[US]" | "tonf[US].ft" | "tonf[US].ft2" | "tonf[US].mi" | "tonf[US].mi/bbl" | "tonf[US].mi/ft" | "tonf[US]/ft" | "tonf[US]/ft2" | "tonf[US]/in2" | "tonRefrig" | "torr" | "TP" | "TPa" | "Trd" | "TS" | "TT" | "TV" | "TW" | "TW.h" | "TWb" | "uA" | "uA/cm2" | "uA/in2" | "ubar" | "uC" | "ucal[th]" | "ucal[th]/(s.cm2)" | "ucal[th]/s" | "uCi" | "uEuc" | "ueV" | "uF" | "uF/m" | "ug" | "ug/cm3" | "ug/g" | "ug/mg" | "ugauss" | "uGy" | "uH" | "uH/m" | "uHz" | "uJ" | "um" | "um/s" | "um2" | "um2.m" | "umHg[0degC]" | "umol" | "uN" | "unitless" | "uohm" | "uohm/ft" | "uohm/m" | "uP" | "uPa" | "upsi" | "urad" | "urd" | "us" | "uS" | "us/ft" | "us/in" | "us/m" | "uT" | "uV" | "uV/ft" | "uV/m" | "uW" | "uW/m3" | "uWb" | "V" | "V/B" | "V/dB" | "V/m" | "W" | "W.m2.K/(J.K)" | "W/(m.K)" | "W/(m2.K)" | "W/(m2.sr)" | "W/(m3.K)" | "W/cm2" | "W/K" | "W/kW" | "W/m2" | "W/m3" | "W/mm2" | "W/sr" | "W/W" | "Wb" | "Wb.m" | "Wb/m" | "Wb/mm" | "wk" | "yd" | "yd[BnA]" | "yd[BnB]" | "yd[Cla]" | "yd[Ind]" | "yd[Ind37]" | "yd[Ind62]" | "yd[Ind75]" | "yd[Se]" | "yd[SeT]" | "yd[US]" | "yd2" | "yd3";
export type VerticalDirection = "up" | "down";
export type WellStatus = "abandoned" | "active" | "active -- injecting" | "active -- producing" | "completed" | "drilling" | "partially plugged" | "permitted" | "plugged and abandoned" | "proposed" | "sold" | "suspended" | "temporarily abandoned" | "testing" | "tight" | "working over" | "unknown";

export interface LatticeOffset {
  value: number;
  count: number;
}
export interface Activation {
  toggleIndex: DataArrayPart;
  timeSeries: DataObjectReference;
}
export interface DataArrayPart {
  encoding: ArrayEncoding;
  elementType: ArrayElementType;
  dimensions?: number[];
  count?: number;
  pathInResource?: string;
  storageFormat?: ArrayStorageFormat;
  externalDataset?: DataObjectReference;
  chunkDimensions?: number[];
  constantValue?: number;
  startValue?: number;
  offsets?: LatticeOffset[];
  cumulativeLengthPath?: string;
  inlineValues?: number[];
  inlineStrings?: string[];
  inlineBytes?: string;
}
export interface AxisDefinition {
  order: number;
  count: number;
  name?: string;
  propertyKind?: DataObjectReference;
  uom?: string;
  values?: DataArrayPart;
  role?: AxisRole;
  raggedCounts?: DataArrayPart;
}
export interface WellboreAlignment {
  frame: DataObjectReference;
  axis?: AxisDefinition[];
  sectionAzimuth?: DataObjectReference;
}
export interface GrowingObject {
  indexKind: ChannelIndexKind;
  startIndex?: number;
  endIndex?: number;
  isActive?: boolean;
  lastAppend?: string;
  indexUom?: string;
  startDateTime?: string;
  endDateTime?: string;
}
export interface LatticeAxis {
  direction: Point3d;
  spacing: DataArrayPart;
}
export interface PointLattice {
  origin: Point3d;
  axis?: LatticeAxis[];
  allAxesOrthogonal?: boolean;
}
export interface Point3d {
  coordinate1: number;
  coordinate2: number;
  coordinate3: number;
}
export interface SpatialEnvelope {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  minZ?: number;
  maxZ?: number;
  crs?: DataObjectReference;
}
export interface IjkOption {
  ni: number;
  nj: number;
  nk: number;
  isTruncated?: boolean;
  columnShape?: ColumnShape;
  pillarShape?: PillarShape;
  kDirection?: KDirection;
  isRightHanded?: boolean;
  isRadial?: boolean;
  isRadialComplete?: boolean;
  pillarCount?: number;
  columnCount?: number;
  kGapCount?: number;
  splitPillarCount?: number;
  splitCoordinateLineCount?: number;
  splitNodeCount?: number;
  nodeIsColocatedInKDirection?: boolean;
  nodeIsColocatedOnKEdge?: boolean;
}
export interface PropertyFacet {
  role?: string;
  kind?: PropertyFacetKind;
  statisticRole?: StatisticRole;
  regionRole?: RegionRole;
  geologicRole?: GeologicRole;
  correlationGroup?: string;
  sensitivityRole?: SensitivityRole;
  distribution?: Distribution;
  geology?: GeologicDescription;
  geologicReference?: DataObjectReference;
}
export interface DistributionParameter {
  name: string;
  value: number;
  uom?: string;
}
export interface DistributionPercentile {
  probability: number;
  value: number;
  uom?: string;
}
export interface Distribution {
  family: DistributionFamily;
  parameter?: DistributionParameter[];
  mode?: number;
  percentile?: DistributionPercentile[];
  lowerBound?: number;
  upperBound?: number;
  uom?: string;
}
export interface UncertaintyComponent {
  domain: UncertaintyDomain;
  distribution: Distribution;
  confidenceInterval?: number;
}
export interface PositionUncertainty {
  component?: UncertaintyComponent[];
}
export interface ParameterCorrelation {
  firstParameter: string;
  secondParameter: string;
  correlationCoefficient: number;
  method?: CorrelationMethod;
}
export interface StratigraphicRank {
  uuid: string;
  rankIndex: number;
  name?: string;
  rankKind?: StratigraphicRankKind;
  stratigraphicRole?: StratigraphicRole[];
}
export interface VerticalMeasurement {
  measurement?: number;
  uom?: string;
  verticalReference?: unknown;
  path?: VerticalMeasurementPath;
  source?: string;
  crs?: DataObjectReference;
}
export interface LogCurveMetadata {
  nullValue?: number;
  longName?: string;
  apiCode?: string;
  serviceCompany?: string;
  loggingToolKind?: string;
  runNumber?: string;
  topIndex?: Measure;
  baseIndex?: Measure;
  passNumber?: string;
  loggingMethod?: LoggingMethod;
  sensorOffset?: Measure;
}
export interface AbstractResqmlObject {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
}
export interface AbstractFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
}
export interface BoundaryFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
}
export interface Wellbore {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  witsmlWellbore?: DataObjectReference;
  witsmlWell?: DataObjectReference;
  uniqueIdentifier?: string;
  operator?: string;
  spudDate?: string;
  datum?: VerticalMeasurement;
  status?: WellStatus;
  openingState?: WellboreOpeningState;
  activityPhase?: WellActivityPhase;
  isDrilled?: boolean;
}
export interface SeismicLatticeFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  firstInlineIndex?: number;
  inlineIndexIncrement?: number;
  inlineCount?: number;
  firstCrosslineIndex?: number;
  crosslineIndexIncrement?: number;
  crosslineCount?: number;
  inlineLabels?: DataArrayPart;
  crosslineLabels?: DataArrayPart;
  isPartOf?: DataObjectReference;
  acquisitionMethod?: SeismicAcquisitionMethod;
  coveragePercent?: number;
  surveyReference?: DataObjectReference;
  acquisitionDate?: string;
}
export interface ModelInterpretation {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  olderPossibleAge?: Measure;
  youngerPossibleAge?: Measure;
  meanPossibleAge?: Measure;
  chronoTop?: DataObjectReference;
  chronoBottom?: DataObjectReference;
  kind: ModelKind;
  feature?: DataObjectReference;
  domain?: InterpretationDomain;
  orderingCriteria?: OrderingCriteria;
  tectonicSetting?: string;
  fault?: FaultReading[];
  boundary?: BoundaryReading[];
  unit?: UnitReading[];
  rank?: StratigraphicRank[];
  member?: FeatureReading[];
  contact?: BinaryContact[];
  topFrontier?: DataObjectReference[];
  bottomFrontier?: DataObjectReference[];
  sideFrontier?: DataObjectReference[];
  subInterpretation?: DataObjectReference[];
  occurrenceOf?: DataObjectReference;
}
export interface FaultReading {
  olderPossibleAge?: Measure;
  youngerPossibleAge?: Measure;
  meanPossibleAge?: Measure;
  chronoTop?: DataObjectReference;
  chronoBottom?: DataObjectReference;
  uuid: string;
  feature: DataObjectReference;
  isListric?: boolean;
  isSealed?: boolean;
  sealState?: SealState;
  transmissibilityMultiplier?: number;
  sealMechanism?: string;
  throwKind?: ThrowKind[];
  maximumThrow?: Measure;
  maximumStrikeSlip?: Measure;
  faultLength?: Measure;
  surfaceArea?: Measure;
  representativeDipAngle?: Measure;
  representativeDipDirection?: Measure;
  dipDirectionNorthReference?: NorthReferenceKind;
}
export interface BoundaryReading {
  olderPossibleAge?: Measure;
  youngerPossibleAge?: Measure;
  meanPossibleAge?: Measure;
  chronoTop?: DataObjectReference;
  chronoBottom?: DataObjectReference;
  uuid: string;
  feature: DataObjectReference;
  rankIndex?: number;
  boundaryRelation?: BoundaryRelation[];
  sequenceSurface?: SequenceSurfaceKind;
  isConformableAbove?: boolean;
  isConformableBelow?: boolean;
  stratigraphicRole?: StratigraphicRole[];
  surfaceArea?: Measure;
}
export interface UnitReading {
  olderPossibleAge?: Measure;
  youngerPossibleAge?: Measure;
  meanPossibleAge?: Measure;
  chronoTop?: DataObjectReference;
  chronoBottom?: DataObjectReference;
  depositionalEnvironment?: DepositionalEnvironment;
  depositionalSubEnvironment?: DepositionalSubEnvironment;
  depositionalSystemType?: DepositionalSystemType;
  uuid: string;
  feature: DataObjectReference;
  rankIndex?: number;
  minimumThickness?: Measure;
  maximumThickness?: Measure;
  depositionMode?: DepositionMode;
  depositionModeSource?: DataObjectReference;
  depositionGeometry?: Shape3d;
  depositionalFacies?: string;
  materialEmplacement?: MaterialEmplacement;
  lithology?: LithologyDescription;
  stratigraphicRole?: StratigraphicRole[];
  topBoundary?: DataObjectReference;
  baseBoundary?: DataObjectReference;
}
export interface FeatureReading {
  olderPossibleAge?: Measure;
  youngerPossibleAge?: Measure;
  meanPossibleAge?: Measure;
  chronoTop?: DataObjectReference;
  chronoBottom?: DataObjectReference;
  uuid: string;
  feature: DataObjectReference;
}
export interface ContactElement {
  feature: DataObjectReference;
  qualifier?: ContactSide;
  secondaryQualifier?: ContactMode;
}
export interface BinaryContact {
  index?: number;
  subject: ContactElement;
  verb: ContactVerb;
  directObject: ContactElement;
  partOf?: DataObjectReference;
}
export interface AbstractRepresentation {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
}
export interface TriangulatedSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  surfaceRole?: SurfaceRole;
  patchCount: number;
  boundaries?: PatchBoundary[];
}
export interface WellboreFrame {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  verticalReference?: VerticalMeasurement;
  trajectory?: DataObjectReference;
  stratigraphicInterpretation?: DataObjectReference;
  rockFluidInterpretation?: DataObjectReference;
  witsmlLog?: DataObjectReference;
  tvdDatum?: number;
  tvdReference?: DataObjectReference;
  tvdCrs?: DataObjectReference;
  nodeCount: number;
  minMd?: Measure;
  maxMd?: Measure;
  samplingInterval?: Measure;
  indexKind?: ChannelIndexKind;
  referenceChannel?: DataObjectReference;
  growingObject?: GrowingObject;
  timeCrs?: DataObjectReference;
  seismicReferenceDatum?: number;
  weatheringVelocity?: number;
  correctionAverageVelocity?: number;
  correctionTimeShift?: number;
  secondaryIndexChannel?: DataObjectReference[];
}
export interface WellboreTrajectory {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  verticalReference?: VerticalMeasurement;
  witsmlTrajectory?: DataObjectReference;
  mdDatum?: DataObjectReference;
  mdDomain?: MdDomain;
  azimuthReference?: NorthReferenceKind;
  surveyType?: string;
  trajectoryType?: WellboreTrajectoryType;
  knotCount?: number;
  deviationSurvey?: DataObjectReference;
  mdIntervalComment?: string;
  lineKindIndex?: number;
  parentTrajectory?: DataObjectReference;
  kickoffMd?: Measure;
  parentMd?: Measure;
  startMd?: Measure;
  finishMd?: Measure;
}
export interface AbstractProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
}
export interface ContinuousProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
  uom: string;
  statistics?: FloatingPointArrayStatistics;
}
export interface SaturationFunction {
  functionKind: SaturationFunctionKind;
  process?: SaturationProcess;
  wettingPhase: FluidPhase;
  nonWettingPhase: FluidPhase;
  table: DataObjectReference;
}
export interface SaturationFunctionSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  function?: SaturationFunction[];
  fluidCharacterization?: DataObjectReference;
}
export interface UncertainQuantityParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
  distribution: Distribution;
  uom?: string;
}
export interface ProvenanceActivity {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  parent?: DataObjectReference;
  activityDescriptor: DataObjectReference;
  parameter?: AbstractActivityParameter[];
  startTime?: string;
  endTime?: string;
  wasAssociatedWith?: string[];
  used?: DataObjectReference[];
  generated?: DataObjectReference[];
  correlation?: ParameterCorrelation[];
}
export interface GeneticBoundaryFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  geneticKind?: GeneticBoundaryKind;
}
export interface TectonicBoundaryFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  tectonicKind?: TectonicBoundaryKind;
}
export interface FluidBoundaryFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  fluidContact: FluidContact;
}
export interface GeobodyFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  geobodyKind?: string;
}
export interface GeologicUnitFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
}
export interface StratigraphicUnitFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
}
export interface RockFluidUnitFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  phase?: RockFluidPhase;
}
export interface SeismicLineFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  acquisitionMethod?: SeismicAcquisitionMethod;
  traceCount?: number;
  isPartOf?: DataObjectReference;
  shotPointLine?: DataObjectReference;
  traceLabels?: DataArrayPart;
  nearestShotPointIndices?: DataArrayPart;
}
export interface Grid3d {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  cellCount?: number;
  nodeCount: number;
  faceCount: number;
  ijk?: IjkOption;
  cellShape?: CellShape;
  parentGrid?: DataObjectReference;
  parentWindow?: ParentWindow;
  stratigraphicInterpretation?: DataObjectReference;
  rockFluidInterpretation?: DataObjectReference;
  originalGrid?: DataObjectReference[];
  truncationCellCount?: number;
  truncationFaceCount?: number;
  truncationNodeCount?: number;
  wellboreAlignment?: WellboreAlignment;
}
export interface Regrid {
  initialIndexOnParentGrid: number;
  intervalCount?: number;
  parentCountPerInterval?: DataArrayPart;
  childCountPerInterval?: DataArrayPart;
  childCellWeights?: DataArrayPart;
}
export interface ParentWindow {
  iRegrid?: Regrid;
  jRegrid?: Regrid;
  kRegrid?: Regrid;
  cellOverlapCount?: number;
  overlapVolumeUom?: string;
}
export interface AbstractSurface {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  surfaceRole?: SurfaceRole;
}
export interface PatchBoundary {
  referencedPatch: number;
  outerRing?: DataObjectReference;
  innerRing?: DataObjectReference[];
}
export interface Grid2d {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  surfaceRole?: SurfaceRole;
  fastAxisCount: number;
  slowAxisCount: number;
  boundaries?: PatchBoundary[];
  wellboreAlignment?: WellboreAlignment;
}
export interface PointSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  nodeCount: number;
}
export interface PolylineSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  patchCount: number;
  closedPolylines?: boolean;
  lineRole?: LineRole;
  lineCount?: number;
  streamlineFlux?: StreamlineFlux;
  streamlineTimeStep?: TimeIndex;
  streamlineWellbore?: DataObjectReference[];
  grid?: DataObjectReference[];
}
export interface Polyline {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  nodeCount: number;
  isClosed?: boolean;
  lineRole?: LineRole;
}
export interface SubRepresentation {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  elementCount: number;
  supportingRepresentation: DataObjectReference;
  indexableElement?: IndexableElement;
}
export interface GridConnectionSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  connectionCount: number;
  grid?: DataObjectReference[];
  connectionFeature?: DataObjectReference[];
}
export interface RepresentationSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  representation?: DataObjectReference[];
  isHomogeneous?: boolean;
  activation?: Activation;
}
export interface WellboreMarkerFrame {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  verticalReference?: VerticalMeasurement;
  trajectory?: DataObjectReference;
  stratigraphicInterpretation?: DataObjectReference;
  rockFluidInterpretation?: DataObjectReference;
  witsmlLog?: DataObjectReference;
  tvdDatum?: number;
  tvdReference?: DataObjectReference;
  tvdCrs?: DataObjectReference;
  nodeCount: number;
  marker?: DataObjectReference[];
  markerEntry?: WellboreMarker[];
  timeSeries?: DataObjectReference;
}
export interface WellboreMarker {
  uuid: string;
  name: string;
  measuredDepth?: Measure;
  subSeaVerticalDepth?: Measure;
  date?: string;
  interpreter?: string;
  observationNumber?: number;
  missing?: string;
  surfaceDipAngle?: Measure;
  surfaceDipAzimuth?: Measure;
  azimuthReference?: NorthReferenceKind;
  boundaryFeature?: DataObjectReference;
  geologicUnit?: DataObjectReference;
  witsmlMarker?: DataObjectReference;
  kind?: MarkerKind;
  fluidMarker?: FluidMarker;
  biostratigraphicEvent?: BiostratigraphicEvent;
  biostratigraphicDiscipline?: string;
  boundaryKind?: BoundaryKind;
  fluidContact?: FluidContact;
  qualifier?: BoundaryRelation;
  positionUncertainty?: PositionUncertainty;
}
export interface MarkerBoundary {
  index?: number;
  markerSet?: DataObjectReference;
  boundaryKind?: BoundaryKind;
  fluidContact?: FluidContact;
  fluidMarker?: FluidMarker;
  qualifier?: BoundaryRelation;
  marker?: DataObjectReference;
  witsmlMarker?: DataObjectReference;
  witsmlMarkerSet?: DataObjectReference;
  boundaryFeature?: DataObjectReference;
}
export interface BlockedWellbore {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  trajectory?: DataObjectReference;
  stratigraphicInterpretation?: DataObjectReference;
  rockFluidInterpretation?: DataObjectReference;
  witsmlLog?: DataObjectReference;
  tvdDatum?: number;
  tvdReference?: DataObjectReference;
  tvdCrs?: DataObjectReference;
  cellCount: number;
  grid?: DataObjectReference[];
  intervalCount?: number;
}
export interface DeviationSurvey {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  verticalReference?: VerticalMeasurement;
  stationCount: number;
  mdDatum?: DataObjectReference;
  isFinal?: boolean;
  surveyTool?: SurveyToolKind;
  azimuthReference?: NorthReferenceKind;
  firstStationLocation?: Point3d;
  startMd?: Measure;
  finishMd?: Measure;
  timeStep?: TimeIndex;
  witsmlDeviationSurvey?: DataObjectReference;
}
export interface SealedSurfaceFramework {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  representation?: DataObjectReference[];
  isHomogeneous?: boolean;
  activation?: Activation;
  contact?: FrameworkContact[];
  contactIdentity?: ContactIdentity[];
}
export interface ContactPatch {
  representationIndex: number;
  supportingRepresentationNodes?: DataArrayPart;
}
export interface FrameworkContact {
  index?: number;
  identityKind?: IdentityKind;
  identicalNodeIndices?: DataArrayPart;
  patch?: ContactPatch[];
  geometry?: DataObjectReference;
}
export interface ContactIdentity {
  identityKind: IdentityKind;
  contactIndices?: DataArrayPart;
  identicalNodeIndices?: DataArrayPart;
}
export interface NonSealedSurfaceFramework {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  representation?: DataObjectReference[];
  isHomogeneous?: boolean;
  activation?: Activation;
  contact?: FrameworkContact[];
}
export interface SealedVolumeFramework {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  representation?: DataObjectReference[];
  isHomogeneous?: boolean;
  activation?: Activation;
  contact?: FrameworkContact[];
  contactIdentity?: ContactIdentity[];
  volumeRegionCount?: number;
  basedOn?: DataObjectReference;
  region?: VolumeRegion[];
}
export interface VolumeShell {
  representationIndices?: DataArrayPart;
  patchIndicesOfRepresentation?: DataArrayPart;
  sideIsPlus?: DataArrayPart;
}
export interface VolumeRegion {
  index?: number;
  represents?: DataObjectReference;
  externalShell: VolumeShell;
  internalShell?: VolumeShell[];
}
export interface DiscreteProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
  nullValue?: number;
  lookup?: DataObjectReference;
  statistics?: IntegerArrayStatistics;
}
export interface CategoricalProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
  lookup: DataObjectReference;
  statistics?: IntegerArrayStatistics;
}
export interface CommentProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
  language?: string;
  statistics?: StringArrayStatistics;
}
export interface PointsProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
  dimension?: number;
  positionUncertainty?: PositionUncertainty;
}
export interface GeometryProperty {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  count: number;
  indexableElement: IndexableElement;
  supportingRepresentation: DataObjectReference;
  context?: DataObjectReference[];
  propertyKind?: DataObjectReference;
  mnemonic?: string;
  logMetadata?: LogCurveMetadata;
  realizationIndex?: number;
  facet?: PropertyFacet[];
  geologicTime?: string;
  geologicYearOffset?: number;
  useInterval?: boolean;
  labelPerComponent?: string[];
  localCrs?: DataObjectReference;
  timeStep?: TimeIndex;
  arrayParts?: DataArrayPart[];
  patchIndex?: number;
  referencedElement?: IndexableElement;
  referencedRepresentation?: DataObjectReference;
  arrayRole?: string;
  axisDefinition?: AxisDefinition[];
  dimension?: number;
  isPrimaryGeometry?: boolean;
  lattice?: PointLattice;
  supportingGeometry?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  positionUncertainty?: PositionUncertainty;
}
export interface PropertySet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  timeSetKind?: TimeSetKind;
  hasMultipleRealizations?: boolean;
  property?: DataObjectReference[];
  parentSet?: DataObjectReference[];
}
export interface RockVolumeFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
}
export interface Model {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
}
export interface CulturalFeature {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  masterFeature?: DataObjectReference;
  isWellKnown?: boolean;
  kind?: CulturalKind;
}
export interface WellboreIntervalSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  feature?: DataObjectReference;
  context?: DataObjectReference[];
  crs?: DataObjectReference;
  seismicSupport?: DataObjectReference;
  seismicPickingKind?: SeismicPickingKind;
  seismicHorizonKind?: SeismicHorizonKind;
  envelope?: SpatialEnvelope;
  verticalReference?: VerticalMeasurement;
  intervalCount?: number;
  interval?: WellboreInterval[];
  boundary?: MarkerBoundary[];
  stratigraphicInterpretation?: DataObjectReference;
  rank?: DataObjectReference;
}
export interface WellboreInterval {
  depositionalEnvironment?: DepositionalEnvironment;
  depositionalSubEnvironment?: DepositionalSubEnvironment;
  depositionalSystemType?: DepositionalSystemType;
  name?: string;
  startMd?: Measure;
  stopMd?: Measure;
  startMarker?: DataObjectReference;
  stopMarker?: DataObjectReference;
  geologicUnit?: DataObjectReference[];
  lithology?: LithologyDescription;
}
export interface LithologyDescription {
  lithologyType?: LithologyType;
  lithologyQualifier?: LithologyQualifier[];
  grainSizeTop?: GrainSizeClass;
  grainSizeBase?: GrainSizeClass;
  grainSizeTrend?: GrainSizeTrend;
  grainSizeFunction?: DataObjectReference;
  diagenesis?: DiageneticProcess[];
}
export interface GeologicDescription {
  depositionalEnvironment?: DepositionalEnvironment;
  depositionalSubEnvironment?: DepositionalSubEnvironment;
  depositionalSystemType?: DepositionalSystemType;
  lithology?: LithologyDescription;
}
export interface Color {
  red: number;
  green: number;
  blue: number;
  alpha?: number;
  title?: string;
}
export interface ColorMapEntry {
  index: number;
  color: Color;
}
export interface ColorMap {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  kind: ColorMapKind;
  interpolationDomain?: ColorInterpolationDomain;
  interpolationMethod?: ColorInterpolationMethod;
  nullColor?: Color;
  aboveMaxColor?: Color;
  belowMinColor?: Color;
  entry?: ColorMapEntry[];
}
export interface DisplayInformationSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  targetObject?: DataObjectReference[];
  colorMap?: DataObjectReference;
  minValue?: number;
  maxValue?: number;
  useLogarithmicMapping?: boolean;
  useReverseMapping?: boolean;
  valueVectorIndex?: number;
  opacity?: number;
}
export interface ColumnFacet {
  kind: PropertyFacetKind;
  facet: string;
}
export interface TableColumn {
  title?: string;
  description?: string;
  aliases?: ObjectAlias[];
  propertyKind?: DataObjectReference;
  uom?: string;
  arrayParts?: DataArrayPart[];
  distribution?: Distribution;
  facet?: ColumnFacet[];
  valueCountPerRow?: number;
}
export interface Table {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  tableType?: TableType;
  keyColumn?: TableColumn[];
  column?: TableColumn[];
}
export interface ExternalDataset {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  field?: string[];
  country?: string[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  source?: string;
  curationStatus?: string;
  securityClassification?: string;
  isDiscoverable?: boolean;
  tags?: string[];
  storeLastWrite?: string;
  lifecycleStage?: LifecycleStage;
  dataMaturity?: DataMaturity;
  validFrom?: string;
  validTo?: string;
  changeReason?: string;
  supersedes?: DataObjectReference[];
  supersededBy?: DataObjectReference;
  wasDerivedFrom?: DataObjectReference[];
  wasGeneratedBy?: DataObjectReference;
  iri?: string;
  uri: string;
  kind?: ExternalResourceKind;
  mimeType?: string;
  checksum?: string;
  checksumAlgorithm?: string;
  sizeInBytes?: number;
  datasetId?: string;
}
export interface Abstract2dCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
}
export interface AbstractActivityParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
}
export interface AbstractBooleanArray {
  statistics?: BooleanArrayStatistics[];
}
export interface AbstractCompoundCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  verticalCrs: DataObjectReference;
}
export interface AbstractIntegerArray {
  statistics?: IntegerArrayStatistics[];
}
export interface AbstractNumericArray {
}
export interface AbstractObject {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
}
export interface AbstractParameterKey {
}
export interface AbstractProjectedCrs {
}
export interface AbstractValueArray {
}
export interface AbstractVerticalCrs {
}
export interface Activity {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  parent?: DataObjectReference;
  activityDescriptor: DataObjectReference;
  parameter?: AbstractActivityParameter[];
}
export interface ActivityTemplate {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  parameter?: ParameterTemplate[];
}
export interface AuthorityQualifiedName {
  value: string;
  authority: string;
  code?: string;
}
export interface BooleanArrayFromIndexArray {
  statistics?: BooleanArrayStatistics[];
  count: number;
  indices: AbstractIntegerArray;
  indexIsTrue: boolean;
  countPerValue: number;
}
export interface BooleanArrayStatistics {
  modePercentage?: number;
  valuesMode?: boolean;
}
export interface BooleanConstantArray {
  statistics?: BooleanArrayStatistics[];
  value: boolean;
  count: number;
}
export interface BooleanExternalArray {
  statistics?: BooleanArrayStatistics[];
  countPerValue: number;
  values: ExternalDataArray;
}
export interface BooleanXmlArray {
  statistics?: BooleanArrayStatistics[];
  countPerValue: number;
  values: string;
}
export interface Cartesian2dCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
}
export interface Citation {
  title: string;
  originator: string;
  creation: string;
  format: string;
  editor?: string;
  lastUpdate?: string;
  description?: string;
  editorHistory?: string[];
  descriptiveKeywords?: string;
}
export interface CollectionsToDataobjectsAssociationSet {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  singleCollectionAssociation?: SingleCollectionAssociation[];
}
export interface CustomData {
}
export interface DataObjectParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
  dataObject: DataObjectReference;
}
export interface DataObjectReference {
  uuid: string;
  objectVersion?: string;
  qualifiedType: string;
  title: string;
  energisticsUri?: string;
  locatorUrl?: string[];
  extensionNameValue?: ExtensionNameValue[];
}
export interface DataobjectCollection {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  kind?: unknown;
  homogeneousDatatype?: boolean;
}
export interface DoubleParameterKey {
  value: number;
  uom: unknown;
  customUnitDictionary?: DataObjectReference;
}
export interface DoubleQuantityParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
  value: number;
  uom: unknown;
  customUnitDictionary?: DataObjectReference;
}
export interface ExtensionNameValue {
  name: string;
  value: StringMeasure;
  measureClass?: MeasureClass;
  dTim?: string;
  index?: number;
  description?: string;
}
export interface ExternalDataArray {
  externalDataArrayPart?: ExternalDataArrayPart[];
}
export interface ExternalDataArrayPart {
  count?: number[];
  pathInExternalFile: string;
  startIndex?: number[];
  uRI: string;
  mimeType?: string;
}
export interface FloatingPointArrayStatistics {
  validValueCount?: number;
  minimumValue?: number;
  maximumValue?: number;
  valuesMean?: number;
  valuesMedian?: number;
  valuesMode?: number;
  modePercentage?: number;
  valuesStandardDeviation?: number;
}
export interface GeologicTime {
  ageOffsetAttribute?: number;
  dateTime: string;
}
export interface HorizontalAxes {
  direction1: AxisDirectionKind;
  direction2: AxisDirectionKind;
  uom: unknown;
  isTime: boolean;
}
export interface IntegerArrayFromBooleanMaskArray {
  statistics?: IntegerArrayStatistics[];
  countPerValue: number;
  mask: AbstractBooleanArray;
}
export interface IntegerArrayStatistics {
  validValueCount?: number;
  minimumValue?: number;
  maximumValue?: number;
  valuesMedian?: number;
  valuesMode?: number;
  modePercentage?: number;
}
export interface IntegerConstantArray {
  statistics?: IntegerArrayStatistics[];
  value: number;
  count: number;
}
export interface IntegerExternalArray {
  statistics?: IntegerArrayStatistics[];
  arrayIntegerType: IntegerType;
  nullValue: number;
  countPerValue: number;
  values: ExternalDataArray;
}
export interface IntegerLatticeArray {
  statistics?: IntegerArrayStatistics[];
  startValue: number;
  offset?: IntegerConstantArray[];
}
export interface IntegerParameterKey {
  value: number;
}
export interface IntegerQuantityParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
  value: number;
}
export interface IntegerXmlArray {
  statistics?: IntegerArrayStatistics[];
  countPerValue: number;
  nullValue: number;
  values: string;
}
export interface LocalEngineering2dCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  azimuth: Measure;
  azimuthReference: NorthReferenceKind;
  originProjectedCoordinate1: number;
  originProjectedCoordinate2: number;
  horizontalAxes: HorizontalAxes;
  originProjectedCrs: ProjectedCrs;
}
export interface LocalEngineeringCompoundCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  verticalCrs: DataObjectReference;
  originVerticalCoordinate: number;
  verticalAxis: VerticalAxis;
  originUncertaintyVectorAtOneSigma?: Vector;
  localEngineering2dCrs: DataObjectReference;
}
export interface OSDUIntegration {
  lineageAssertions?: OSDULineageAssertion[];
  ownerGroup?: string[];
  viewerGroup?: string[];
  legalTags?: string[];
  oSDUGeoJSON?: string;
  wGS84Latitude?: Measure;
  wGS84Longitude?: Measure;
  wGS84LocationMetadata?: OSDUSpatialLocationIntegration;
  field?: string;
  country?: string;
  state?: string;
  county?: string;
  city?: string;
  region?: string;
  district?: string;
  block?: string;
  prospect?: string;
  play?: string;
  basin?: string;
}
export interface OSDULineageAssertion {
  iD: string;
  lineageRelationshipKind: OSDULineageRelationshipKind;
}
export interface OSDUSpatialLocationIntegration {
  spatialLocationCoordinatesDate?: string;
  quantitativeAccuracyBand?: string;
  qualitativeSpatialAccuracyType?: string;
  coordinateQualityCheckPerformedBy?: string;
  coordinateQualityCheckDateTime?: string;
  coordinateQualityCheckRemark?: string[];
  appliedOperation?: string[];
}
export interface ObjectAlias {
  identifier: string;
  identifierKind?: unknown;
  description?: string;
  effectiveDateTime?: string;
  terminationDateTime?: string;
  authority: string;
}
export interface ObjectParameterKey {
  dataObject: DataObjectReference;
}
export interface ParameterTemplate {
  allowedKind?: ActivityParameterKind[];
  isInput: boolean;
  keyConstraint?: string[];
  isOutput: boolean;
  title: string;
  dataObjectContentType?: string;
  maxOccurs: number;
  minOccurs: number;
  constraint?: string;
  defaultValue?: AbstractActivityParameter[];
}
export interface ProjectedCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  axisOrder: AxisOrder2d;
  abstractProjectedCrs: AbstractProjectedCrs;
  uom?: unknown;
}
export interface ProjectedEpsgCrs {
  epsgCode: number;
}
export interface ProjectedLocalAuthorityCrs {
  localAuthorityCrsName: AuthorityQualifiedName;
}
export interface ProjectedUnknownCrs {
  unknown: string;
}
export interface ProjectedWktCrs {
  wellKnownText: string;
}
export interface PropertyKind {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  isAbstract: boolean;
  deprecationDate?: string;
  quantityClass: unknown;
  parent?: DataObjectReference;
}
export interface SingleCollectionAssociation {
  homogeneousDatatype?: boolean;
  dataobject?: DataObjectReference[];
  collection: DataObjectReference;
}
export interface StringArrayStatistics {
  modePercentage?: number;
  valuesMode?: string;
}
export interface StringMeasure {
  value: string;
  uom?: unknown;
}
export interface StringParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
  value: string;
}
export interface StringParameterKey {
  value: string;
}
export interface TimeIndex {
  index: number;
  timeSeries: DataObjectReference;
}
export interface TimeIndexParameter {
  title: string;
  index?: number;
  selection?: string;
  isUncertain: boolean;
  key?: AbstractParameterKey[];
  timeIndex: TimeIndex;
}
export interface TimeIndexParameterKey {
  timeIndex: TimeIndex;
}
export interface TimeSeries {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  time?: GeologicTime[];
  timeStep?: AbstractIntegerArray;
  timeSeriesParentage?: TimeSeriesParentage;
}
export interface TimeSeriesParentage {
  hasOverlap: boolean;
  parentTimeIndex: TimeIndex;
}
export interface Vector {
  component1: number;
  component2: number;
  component3: number;
}
export interface VerticalAxis {
  direction: VerticalDirection;
  uom: unknown;
  isTime: boolean;
}
export interface VerticalCrs {
  aliases?: ObjectAlias[];
  citation: Citation;
  existence?: unknown;
  objectVersionReason?: string;
  businessActivityHistory?: string[];
  oSDUIntegration?: OSDUIntegration;
  customData?: CustomData;
  extensionNameValue?: ExtensionNameValue[];
  uuid: string;
  schemaVersion: string;
  objectVersion?: string;
  direction: VerticalDirection;
  abstractVerticalCrs: AbstractVerticalCrs;
  uom: unknown;
}
export interface VerticalEpsgCrs {
  epsgCode: number;
}
export interface VerticalLocalAuthorityCrs {
  localAuthorityCrsName: AuthorityQualifiedName;
}
export interface VerticalUnknownCrs {
  unknown: string;
}
export interface VerticalWktCrs {
  wellKnownText: string;
}
