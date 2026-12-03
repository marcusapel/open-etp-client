// RESQML 3.0.0 typed bindings - GENERATED, do not edit.
// RESQML 3.0.0 data bindings and codecs generated from the RUM (model/model.yaml) through the codec IR (tools/sdkgen/ir.py). The RESQML data standard is governed by the Energistics Product License Agreement (http://www.energistics.org/product-license-agreement). This generated tooling code is Apache-2.0. Do not hand-edit; regenerate via tools/generate_sdks.py.

/** A physical quantity: value plus an EML unit of measure. */
export interface Measure { value: number; uom: string; }

/** An extension literal of an OPEN (extensible) enum: `namespace:value`, the
 * namespace naming the extension's author (EML EnumExtensionPattern). */
export type ExtensionLiteral = `${string}:${string}`;

/** Former HorizonInterpretation - kind of genetic boundary (closed RESQML 2.2 vocabulary). */
export type GeneticBoundaryKind = "horizon" | "geobody boundary" | ExtensionLiteral;

/** Former FaultInterpretation - kind of tectonic boundary (closed RESQML 2.2 vocabulary). */
export type TectonicBoundaryKind = "fault" | "fracture" | ExtensionLiteral;

/** Kind of boundary realised at a wellbore marker pick or interval boundary: the union of GeneticBoundaryKind (horizon | geobody boundary) and TectonicBoundaryKind (fault | fracture). RESQML 2.0.1 WellboreMarker.GeologicBoundaryKind already spans both families (U10) and 2.2 MarkerBoundary.GeologicBoundaryKind is GeneticBoundaryKind only; 3.0.0 keeps one field over the union so fault picks are not lost when the pick has no interpretation. Members stay the source of truth (gen/check.py check_enum_unions). */
export type BoundaryKind = "horizon" | "geobody boundary" | "fault" | "fracture" | ExtensionLiteral;

/** fault seal state. */
export type SealState = "sealed" | "leaking" | "partially sealed" | "open" | "unknown" | ExtensionLiteral;

/** SCAL function kind - WHAT the function tabulates. RESQML-only: OSDU SaturationFunctionSet carries this as the booleans HasRelativePermeability / HasCapillaryPressure (projected), not as a reference-data list. */
export type SaturationFunctionKind = "relative permeability" | "capillary pressure" | ExtensionLiteral;

/** Displacement process the function was measured / modelled for - the OSDU SaturationFunctionUsageType (official: Drainage, Imbibition). Distinct from SaturationFunctionKind (Kr vs Pc). */
export type SaturationProcess = "drainage" | "imbibition" | ExtensionLiteral;

/** Subject/usage of a Table (eml23 ColumnBasedTableType; OSDU ColumnBasedTableType, official LOCAL list: Facies, SaturationFunction, ColumnBasedTableTemplate, AdHoc, ControlPoints). OPEN - the simulation-deck table kinds every simulator needs are proposed as a value-list minor (mapping/vocabulary_extensions.yaml). Region-keyed tables (SCAL, PVT, equilibration, rock, aquifer) put the region index in a key column so one Table serves all regions; the region arrays themselves are grid properties with a `region` facet (PropertyFacet.RegionRole). */
export type TableType = "Facies" | "SaturationFunction" | "PVT" | "Equilibration" | "RockCompressibility" | "Aquifer" | "SummaryVector" | "Volumetrics" | "DesignMatrix" | ExtensionLiteral;

/** Fluid phase (gas | oil | water). RESQML-only: OSDU has no phase list for saturation functions (its FluidPhaseType is the rock-fluid REGION list aquifer | gas cap | oil column | seal = RockFluidPhase); projected under ExtensionProperties. */
export type FluidPhase = "gas" | "oil" | "water";

/** Seismic acquisition method. OSDU `SeismicAcquisitionType` spells its codes Title Case with blanks (`Ocean Bottom Cable`, id `OceanBottomCable`); the three concepts OSDU already defines are pinned via `osdu_code`, the rest project as PascalCase extension codes. */
export type SeismicAcquisitionMethod = "marine towed streamer" | "ocean bottom cable" | "ocean bottom node" | "land vibroseis" | "land dynamite" | "vertical seismic profile" | "crosswell" | ExtensionLiteral;

/** How a seismic pick was made (OSDU SeismicPickingType) - manual | automatic (autotracked from seeds) | mixed; extensible. */
export type SeismicPickingKind = "manual" | "automatic" | "mixed" | ExtensionLiteral;

/** The seismic event a horizon follows (OSDU SeismicHorizonType) - peak | trough | zero crossing (either polarity) | envelope | first arrival; extensible. */
export type SeismicHorizonKind = "peak" | "trough" | "zero down" | "zero up" | "envelope" | "first arrival" | ExtensionLiteral;

/** RESQML 3.0.0 collection purposes ADDED to the EML 2.3 `CollectionKind` list (folder, project, realization, scenario, study - used verbatim), spelt as EML extension literals (`resqml:` namespace). The three simulation purposes are how a reservoir-simulation deck is bundled WITHOUT a deck object: `simulation model` = the static, grid-tied inputs (grid, properties, region arrays, tables, wells); `simulation case` = a model plus its initialisation / schedule / raw deck (ExternalDataset) that one Activity run consumes (Used); `simulation results` = what the run Generated (dynamic properties, summary tables). Everything simulator-specific stays in the deck file. */
export type CollectionKindExtension = "resqml:gate evidence" | "resqml:working set" | "resqml:delivery package" | "resqml:simulation model" | "resqml:simulation case" | "resqml:simulation results" | "resqml:representation only" | "resqml:earth model" | ExtensionLiteral;

/** Every literal an EML 2.3 `DataobjectCollection.Kind` (CollectionKindExt) may carry in a RESQML 3.0.0 store: the closed EML `CollectionKind` list (= the official OSDU CollectionPurpose codes Folder, Project, Realization, Scenario, Study) plus the RESQML extension literals of `CollectionKindExtension`. Projects to OSDU reference-data CollectionPurpose (the extension namespace is stripped before the Code rule: `resqml:simulation case` -> SimulationCase). */
export type CollectionPurpose = "folder" | "project" | "realization" | "scenario" | "study" | "resqml:gate evidence" | "resqml:working set" | "resqml:delivery package" | "resqml:simulation model" | "resqml:simulation case" | "resqml:simulation results" | "resqml:representation only" | "resqml:earth model" | ExtensionLiteral;

/** Where a data object sits in its curation/supersession lifecycle (PROV-O / OSDU lifecycle aligned). */
export type LifecycleStage = "proposed" | "active" | "superseded" | "archived" | "deprecated" | ExtensionLiteral;

/** How two sealed-framework contact patches / nodes are identical (RESQML 2.2 IdentityKind). */
export type IdentityKind = "collocation" | "previous collocation" | "equivalence" | "previous equivalence";

/** Relationship verb of a binary contact (RESQML 2.2 ContactVerb). */
export type ContactVerb = "stops" | "splits" | "crosses";

/** Side qualifier of a contact element (RESQML 2.2 ContactSide). */
export type ContactSide = "footwall" | "hanging wall" | "north" | "south" | "east" | "west" | "younger" | "older" | "both";

/** Secondary qualifier of a contact element (RESQML 2.2 ContactMode). */
export type ContactMode = "conformable" | "extended" | "unconformable";

/** Kind of cultural / administrative feature (RESQML 2.2 CulturalFeatureKind). */
export type CulturalKind = "fieldblock" | "licenses" | "pipeline" | "project boundaries" | "model frontier" | ExtensionLiteral;

/** Phase whose flux the streamlines trace (RESQML 2.2 StreamlineFlux). */
export type StreamlineFlux = "oil" | "gas" | "water" | "total" | "other" | ExtensionLiteral;

/** Processing maturity of the underlying values (raw vs corrected vs interpreted). */
export type DataMaturity = "raw" | "edited" | "corrected" | "interpreted" | "derived" | ExtensionLiteral;

/** Element type of a bulk array, enabling ETP Protocol 9 (DataArray) sub-array reads and server-side array stats/reduce/arith without parsing the payload. Complex element types carry one complex number per element (EM / acoustic phasors: UDAR phase-shift + attenuation as a complex ratio, seismic spectra); their PORTABLE FORM is the component-interleaved view - the component float type with a trailing dimension of 2 `[real, imaginary]` - used wherever the carrier has no native complex type (ETP Protocol 9 AnyArray, Parquet, JSONB, InlineBytes); HDF5 / Zarr / NumPy store them natively. `Dimensions` / `Count` always describe the COMPLEX elements, never the view. */
export type ArrayElementType = "double" | "float" | "int64" | "int32" | "int16" | "int8" | "uint8" | "boolean" | "complex128" | "complex64" | "string";

/** How a DataArrayPart's values are materialised. Only `external` and `jagged` need a backing resource; `constant`, `lattice` and `inline` are self-describing (no bulk file), which is how regular grids, uniform regions and small index sets avoid being written out at all. */
export type ArrayEncoding = "external" | "constant" | "lattice" | "jagged" | "inline";

/** Backing format of an external/jagged array, so a store can pick HDF5, columnar Parquet, cloud-native Zarr v3 or a Postgres/JSON `jsonb` body without a model change. */
export type ArrayStorageFormat = "hdf5" | "parquet" | "zarr" | "jsonb";

/** Kind of backing CONTAINER an ExternalDataset locates - broader than the per-array ArrayStorageFormat. Covers the classic single-EPC+external-HDF5 part AND the modern RDDMS/ETP + OSDU-dataset + cloud-native world the reservoir DDMS actually runs on (EPCA archives, Zarr stores on object storage, OSDU dataset records, ETP data-objects in a dataspace). */
export type ExternalResourceKind = "epc-hdf5" | "epca" | "zarr" | "parquet" | "simulation-deck" | "osdu-dataset" | "etp-dataobject" | ExtensionLiteral;

/** Index axis of a growing/streamed object, enabling ETP Protocol 6 (GrowingObject) and 21/22 (Channel streaming) range reads. Codes cover the OSDU/WITSML DataIndexKind set for lossless log-channel round-trip. */
export type ChannelIndexKind = "measured depth" | "true vertical depth" | "pass indexed depth" | "time" | "elapsed time" | "date time" | "temperature" | "pressure" | "scalar";

/** How the time steps of a PropertySet relate the member properties to a TimeSeries (EML TimeSetKind). Governs PropertySet.TimeSetKind so the grouping semantics of a dynamic/ensemble set are validated, not free text. */
export type TimeSetKind = "single time" | "time series" | "equivalent times" | "unordered";

/** Governed summary/statistic role carried explicitly on derived or representative properties (PropertyFacet.StatisticRole, with Kind=statistics). Projects to the official OSDU reference-data `FacetRole` (the open value list of AbstractFacet.FacetRoleID): `average` is the official code Average; p10 / p50 / p90 / standard deviation are proposed as the FacetRole 1.2.0 value-list minor (mapping/vocabulary_extensions.yaml, osdu/proposed-m28), so an OSDU record tags a P90 property as FacetIDs[{FacetTypeID: statistics, FacetRoleID: P90}] - no parallel StatisticRole reference-data kind. */
export type StatisticRole = "p10" | "p50" | "p90" | "average" | "standard deviation" | ExtensionLiteral;

/** Which geologic classification a Kind=geology facet conditions the value on (PropertyFacet.GeologicRole) - the typed twin of StatisticRole for the geology dimension. The free `Role` label may still name the local thing ("top Valysar Fm"); GeologicRole is what projects to the OSDU `FacetRole` code of FacetIDs[{FacetTypeID: geology, FacetRoleID}] so facies / lithology / unit conditioned properties are searchable as one classification across logs, grids and seismic picks. `stratigraphic unit` is the official code StratigraphicUnit; facies / lithology / depositional environment are proposed in the FacetRole 1.2.0 value-list minor (mapping/vocabulary_extensions.yaml). */
export type GeologicRole = "facies" | "lithology" | "depositional environment" | "stratigraphic unit" | ExtensionLiteral;

/** Which simulation region family a Kind=region DiscreteProperty indexes (PropertyFacet.RegionRole) - the generic, simulator-neutral form of the Eclipse-style SATNUM / PVTNUM / EQLNUM / FIPNUM / ROCKNUM / AQUNUM arrays. The cell value is the region index; the region-keyed Table (TableType SaturationFunction, PVT, Equilibration, RockCompressibility, Aquifer) carries the same index in a key column, so deck tables and grid arrays join without a dedicated object. Six roles cover every black-oil / compositional deck; anything else (e.g. MULTNUM, OPERNUM) is a `qualifier` facet. Projects to OSDU FacetRole codes SaturationRegion ... (FacetRole 1.2.0 proposal). */
export type RegionRole = "saturation" | "pvt" | "equilibration" | "fluid in place" | "rock" | "aquifer" | ExtensionLiteral;

/** Role of a one-at-a-time sensitivity case or derived property. No official OSDU reference-data exists; locally governed reference-data target. */
export type SensitivityRole = "base case" | "low case" | "high case" | "one-at-a-time variant" | ExtensionLiteral;

/** Sampling/distribution family used by an uncertainty parameter definition. No official OSDU reference-data exists; locally governed reference-data target. */
export type DistributionFamily = "uniform" | "loguniform" | "triangular" | "normal" | "lognormal" | "truncated normal" | "discrete" | "beta" | "constant" | "empirical" | "histogram" | ExtensionLiteral;

/** Spatial axis / domain along which a positional-uncertainty distribution applies. Lets one PositionUncertainty carry an independent distribution per axis (e.g. a directional MD-vs-TVD depth band) instead of a single isotropic radius. The 'radial' code reproduces the former isotropic 3D confidence sphere. No official OSDU reference-data exists; locally governed reference-data target. */
export type UncertaintyDomain = "measured depth" | "true vertical depth" | "easting" | "northing" | "elevation" | "radial" | ExtensionLiteral;

/** Method by which an input-parameter correlation coefficient was derived (correlation / shared risk between uncertain inputs). */
export type CorrelationMethod = "pearson linear" | "spearman rank" | "copula";

/** The role/type of a stratigraphic column, projected onto the official OSDU reference-data `StratigraphicRoleType` (FIXED, osdu:wks:reference-data--StratigraphicRoleType:1.0.0). Codes are the seven authoritative StratigraphicRoleType values. */
export type StratigraphicRole = "Chronostratigraphic" | "Lithostratigraphic" | "Biostratigraphic" | "Chemostratigraphic" | "Magnetostratigraphic" | "Seismicstratigraphic" | "Sequencestratigraphic" | ExtensionLiteral;

/** The kind of rank-unit occupied by a position in a stratigraphic column, projected onto the official OSDU reference-data `StratigraphicColumnRankUnitType` (OPEN, osdu:wks:reference-data--StratigraphicColumnRankUnitType:1.1.0, vendored in osdu/baseline). Governance is OPEN: the canonical core codes are listed; the OSDU workbook extends them (e.g. GTS2020 variants). Rank ORDER is not encoded in the code: it is the unit's RankIndex / the column rank's RankIndex (OSDU carries the same thing as the record's integer `Rank`, Sequence = 0, finer units negative down to Laminae = -13, coarser positive up to SuperSequence = 4). The sequence-stratigraphic branch therefore reaches far below Parasequence - every official sub-parasequence rank (Bedset, Bed, LaminaeSet, Laminae, ...) is listed here so that high-resolution / sub-parasequence correlation needs no local extension. */
export type StratigraphicRankKind = "Chronostratigraphic.Eonothem" | "Chronostratigraphic.Erathem" | "Chronostratigraphic.System" | "Chronostratigraphic.Series" | "Chronostratigraphic.Stage" | "Chronostratigraphic.Chronozone" | "Lithostratigraphic.Group" | "Lithostratigraphic.Formation" | "Lithostratigraphic.Member" | "Biostratigraphic.Biozone" | "Biostratigraphic.Biosubzone" | "Chemostratigraphic.Chemozone" | "Magnetostratigraphic.Magnetochron" | "Sequencestratigraphic.SuperSequence" | "Sequencestratigraphic.CompositeSequenceSet" | "Sequencestratigraphic.CompositeSequence" | "Sequencestratigraphic.SequenceSet" | "Sequencestratigraphic.Sequence" | "Sequencestratigraphic.LowstandSystemsTract" | "Sequencestratigraphic.TransgressiveSystemsTract" | "Sequencestratigraphic.HighstandSystemsTract" | "Sequencestratigraphic.Parasequence" | "Sequencestratigraphic.ComplexSet" | "Sequencestratigraphic.Complex" | "Sequencestratigraphic.Channel" | "Sequencestratigraphic.StoreySet" | "Sequencestratigraphic.Storey" | "Sequencestratigraphic.Bedset" | "Sequencestratigraphic.Bed" | "Sequencestratigraphic.LaminaeSet" | "Sequencestratigraphic.Laminae" | ExtensionLiteral;

/** RESQML 3.0.0 facet dimensions ADDED to the EML 2.3 `FacetKind` list (which is used verbatim). `geology` marks a facet whose Role names a geologic classification (facies, lithology, depositional environment, sequence-stratigraphic unit, ...) and whose full description is the PropertyFacet.Geology / GeologicReference chapter; `region` marks a simulation-region index facet (RegionRole). Both are proposed as OSDU FacetType 1.1.0 (osdu/proposed-m28). */
export type PropertyFacetKindExtension = "geology" | "region";

/** The kind of qualifier a PropertyFacet / ColumnFacet carries: the EML 2.3 `FacetKind` dimensions (conditions, direction, netgross, qualifier, side, statistics, what) plus the RESQML 3.0.0 extension (geology, region). Projects to OSDU reference-data FacetType. */
export type PropertyFacetKind = "conditions" | "side" | "direction" | "netgross" | "qualifier" | "statistics" | "what" | "geology" | "region";

/** Fault movement/throw sense (ex-RESQML 2.2 ThrowKind); extensible (ex-ThrowKindExt). */
export type ThrowKind = "reverse" | "strike-slip" | "normal" | "thrust" | "scissor" | "variable" | ExtensionLiteral;

/** Sequence-stratigraphic surface classification (ex-RESQML 2.2) - MFS, sequence boundary, ravinement, etc. */
export type SequenceSurfaceKind = "flooding" | "maximum flooding" | "regressive" | "maximum regressive" | "transgressive" | "maximum transgressive" | "abandonment" | "correlative conformity" | "ravinement" | "sequence boundary" | ExtensionLiteral;

/** Classification of a biostratigraphic marker pick (fossil datum), projected onto the official OSDU reference-data `BiostratigraphicEventType` (osdu:wks:reference-data--BiostratigraphicEventType:1.0.0, vendored in osdu/baseline; formal review L-3 corrected the earlier misspelt pin). Governance is OPEN/extensible: the authoritative StrataBugs/OSDU core codes are listed; operators extend with scheme-specific events. Not a RESQML 2.2 vocabulary - carried natively so OSDU biostrat picks survive the bridge instead of collapsing to free text in the marker name. */
export type BiostratigraphicEvent = "FDO" | "TOP" | "BASE" | "LDO" | "FCO" | "LCO" | "FAO" | "LAO" | "LSAO" | ExtensionLiteral;

/** How the internal layering of a stratigraphic unit is laid out between its bounding surfaces. The four geometric modes are the RESQML 2.2 closed list = official OSDU `DepositionGeometryType` 1.0.0 (vendored in osdu/baseline). 3.0.0 opens the vocabulary (OPEN/extensible, proposed as DepositionGeometryType 1.1.0) with two DATA-DRIVEN modes: `natural` (layering follows the unit's own geologic record, e.g. a well-correlated isochron stack) and `relative geologic time` (layering is the iso-surfaces of a seismic Relative Geologic Time volume). For both, the governing data object is StratigraphicUnitFeature.DepositionModeSource. */
export type DepositionMode = "proportional between top and bottom" | "parallel to bottom" | "parallel to top" | "parallel to another boundary" | "natural" | "relative geologic time" | ExtensionLiteral;

/** Depositional environment of a stratigraphic unit (OSDU DepositionalEnvironment, 94 official codes grouped by Gross environment). Seeded with the Gross-family heads; full list = OSDU OPEN manifest. */
export type DepositionalEnvironment = "Alluvial" | "Erg" | "Lacustrine" | "GlacigenicUndiff" | "Delta" | "Estuary" | "TideDominatedCoast" | "BarrierIsland" | "Shoreface" | "Shelf" | "UpperSlope" | "LowerSlope" | "BasinFloor" | "CarbonatePlatformUndifferentiated" | "RampUndifferentiated" | "Basinal" | "EvaporiteUndifferentiated" | ExtensionLiteral;

/** Depositional sub-environment (OSDU DepositionalSubEnvironment, 111 official codes). Rolls up to a DepositionalEnvironment through the M28 1.1.0 DepositionalEnvironmentID (derived from the official IntegerCode aliases). Seeded with the codes used by the examples / facies legends. */
export type DepositionalSubEnvironment = "AlluvialFan" | "Fluvial" | "Overbank" | "DuneComplex" | "DeltaFront" | "DeltaTop" | "Prodelta" | "Lagoon" | "Foreshore" | "Shoreface" | "Offshore" | "ChannelComplex" | "LobeComplex" | "Hemipelagic" | "Pelagic" | ExtensionLiteral;

/** Sediment / rock system axis factored out of OSDU DepositionalGrossEnvironment (M28 proposal reference-data--DepositionalSystemType 1.0.0); orthogonal to the physiographic setting (Continental / ParalicShallowMarine / DeepMarine). */
export type DepositionalSystemType = "Clastic" | "Carbonate" | "Evaporite" | "Volcanic" | "Intrusive" | "Metamorphic" | "Mixed" | ExtensionLiteral;

/** Rock type of a geologic unit / wellbore interval (OSDU LithologyType 1.1.0, 139 official dotted codes `Category.Family.Rock[.Variant]`, e.g. Sedimentite.Clastic.Sandstone.Arkose). Seeded with the family heads used by the examples; full list = OSDU OPEN manifest. */
export type LithologyType = "Sedimentite.Clastic.Sandstone" | "Sedimentite.Clastic.Siltstone" | "Sedimentite.Clastic.Shale" | "Sedimentite.Clastic.Claystone" | "Sedimentite.Clastic.Mudstone" | "Sedimentite.Clastic.Conglomerate" | "Sedimentite.Carbonate.Limestone" | "Sedimentite.Carbonate.Dolostone" | "Sedimentite.Carbonate.Marl" | "Sedimentite.Evaporite.Salt" | "Sedimentite.Evaporite.Anhydrite" | "Sedimentite.Coal" | "Magmatite.Extrusive.Basalt" | "Magmatite.Intrusive.Granite" | "Metamorphite.Gneiss" | ExtensionLiteral;

/** Free-form lithology modifier tag (OSDU LithologyQualifier, 113 official codes in `QualifierCategory.Value` form: Composition.Glauconitic, Texture.Bioturbated, Cement.Calcite, Genesis.Marine, Mineral.Pyrite, Sorting.Well, Grain-Type.Ooid, ...). Use the TYPED attributes (GrainSize*, Diagenesis) for the grain-size and diagenesis families; this bag carries everything else. Seeded with one head per family. */
export type LithologyQualifier = "Composition.Argillaceous" | "Composition.Calcaerous" | "Texture.Bioturbated" | "Texture.Carbonate.Grainstone" | "Cement.Calcite" | "Genesis.Marine" | "Mineral.Glauconite" | "Sorting.Well" | "Grain-Type.Bioclastic" | "Sample.Unconsolidated" | ExtensionLiteral;

/** Grain-size class of a clastic rock - the `Grain-Size.*` family of OSDU LithologyQualifier. The official 1.0.0 list has only Fine | Medium | Coarse; the Udden-Wentworth classes below are the M28 LithologyQualifier 1.1.0 proposal (mapping/vocabulary_extensions.yaml) so granulometry can be stated to the resolution core / cuttings descriptions actually use. Codes are ordered finest to coarsest; GrainSizeTop / GrainSizeBase + GrainSizeTrend describe a fining- or coarsening-upward interval without a curve, GrainSizeFunction points at one. */
export type GrainSizeClass = "Grain-Size.Clay" | "Grain-Size.Silt" | "Grain-Size.VeryFineSand" | "Grain-Size.Fine" | "Grain-Size.Medium" | "Grain-Size.Coarse" | "Grain-Size.VeryCoarseSand" | "Grain-Size.Granule" | "Grain-Size.Pebble" | "Grain-Size.Cobble" | "Grain-Size.Boulder" | ExtensionLiteral;

/** Vertical grain-size trend of an interval, read base -> top (log-motif vocabulary; no OSDU counterpart, carried in the extension bag). */
export type GrainSizeTrend = "fining upward" | "coarsening upward" | "uniform" | "symmetric" | "irregular";

/** Post-depositional (diagenetic) process that modified the rock - the `Diagenesis.*` family proposed for OSDU LithologyQualifier 1.1.0 (M28, mapping/vocabulary_extensions.yaml). Cement MINERALOGY is not duplicated here: it is the official `Cement.*` family, carried in LithologyQualifier (e.g. Diagenesis.Cementation + Cement.Calcite). */
export type DiageneticProcess = "Diagenesis.Compaction" | "Diagenesis.Cementation" | "Diagenesis.Dissolution" | "Diagenesis.Dolomitisation" | "Diagenesis.Dedolomitisation" | "Diagenesis.Recrystallisation" | "Diagenesis.Silicification" | "Diagenesis.Pyritisation" | "Diagenesis.Kaolinitisation" | "Diagenesis.Illitisation" | "Diagenesis.Chloritisation" | "Diagenesis.Albitisation" | "Diagenesis.Stylolitisation" | "Diagenesis.Fracturing" | ExtensionLiteral;

/** Whether a geologic unit's material is intrusive or non-intrusive (ex-RESQML 2.2). */
export type MaterialEmplacement = "intrusive" | "non-intrusive" | ExtensionLiteral;

/** Qualitative 3-D shape of a geobody (ex-RESQML 2.2 Shape3d). */
export type Shape3d = "sheet" | "dyke" | "dome" | "mushroom" | "channel" | "delta" | "dune" | "fan" | "reef" | "wedge" | ExtensionLiteral;

/** Geologic/structural meaning of a polyline (ex-RESQML 2.2 LineRole). */
export type LineRole = "fault center line" | "pick" | "inner ring" | "outer ring" | "trajectory" | "interpretation line" | "contact" | "depositional line" | "erosion line" | "contour" | "pillar" | "break line" | "structural closure" | "culture" | ExtensionLiteral;

/** Role of a surface representation (ex-RESQML 2.2 SurfaceRole). */
export type SurfaceRole = "map" | "pick" | ExtensionLiteral;

/** Dominant cell geometry of a 3-D grid (ex-RESQML 2.2 CellShape). */
export type CellShape = "tetrahedral" | "pyramidal" | "prism" | "hexahedral" | "polyhedral" | ExtensionLiteral;

/** Whether measured depths are driller's or logger's depths (RESQML 2.2 / WITSML MdDomain). */
export type MdDomain = "driller" | "logger" | ExtensionLiteral;

/** What a `VerticalMeasurement.Measurement` value IS: the datum's elevation (positive up, against the vertical CRS) or a depth along a path (OSDU VerticalMeasurementPath); extensible. */
export type VerticalMeasurementPath = "elevation" | "measured depth" | "true vertical depth" | "true vertical height" | ExtensionLiteral;

/** Fluid-contact marker pick kind along a wellbore (RESQML 2.2 / WITSML FluidMarker). */
export type FluidMarker = "gas down to" | "gas up to" | "oil down to" | "oil up to" | "water down to" | "water up to" | ExtensionLiteral;

/** Stratigraphic discipline of a wellbore marker pick, projected onto the official OSDU reference-data `MarkerType` (OPEN, osdu:wks:reference-data--MarkerType:1.0.0). The seven non-deprecated OSDU codes are listed; the deprecated CamelCase aliases (BioStratigraphy, LithoStratigraphy, Seismic, ...) are not carried. */
export type MarkerKind = "Lithostratigraphy" | "Chronostratigraphy" | "Biostratigraphy" | "SequenceStratigraphy" | "FluidStratigraphy" | "Magnetostratigraphy" | "Unspecified" | ExtensionLiteral;

/** Directional-survey tool / error-model family of a deviation survey, projected onto the official OSDU reference-data `SurveyToolType` (OPEN, osdu:wks:reference-data--SurveyToolType:1.0.0, OWSG/ISCWSA tool codes). The common land/platform families are seeded; the OSDU workbook extends them (floating-rig `_Fl_` variants, additional corrections). */
export type SurveyToolKind = "MWD+SRGM_A001Mc" | "MWD+HRGM_B001Mc" | "MWD+IFR1_A005Mc" | "MWD+IFR1+SAG+MS_A010Mc" | "EMS+SRGM_A014Mc" | "GYRO-MWD_A019Gb" | "GYRO-NS_A020Gb" | "GYRO-NS-CT_A021Gc" | "DIPMETER_A018Mb" | "INC-ONLY_A027Ub" | "BLIND_A026Ua" | "UNKNOWN_A029Ub" | "ZERO-ERROR_A030Ua" | ExtensionLiteral;

/** Stratigraphic/structural relationship a genetic boundary has with adjacent units (ex-HorizonInterpretation BoundaryRelation; OSDU BoundaryRelationType). Core codes: the 2.x conformable / unconformable pair (the 2.0.1 sided unconformity codes fold onto `unconformable`, mapping/resqml_version_migration.yaml enum_values) plus the two unconformity faces erosion / baselap; extensible so OSDU termination codes (onlap, downlap, toplap, truncation, ...) round-trip losslessly. */
export type BoundaryRelation = "conformable" | "unconformable" | "erosion" | "baselap" | ExtensionLiteral;

/** Kind of fluid contact / free level (ex-RESQML 2.2 FluidContact; OSDU FluidContactType). */
export type FluidContact = "free water contact" | "gas oil contact" | "gas water contact" | "water oil contact" | "seal" | ExtensionLiteral;

/** Interpretation domain (ex-RESQML 2.x Interpretation.Domain; OSDU DomainType) - depth | time | mixed. */
export type InterpretationDomain = "depth" | "time" | "mixed" | ExtensionLiteral;

/** Cross-sectional shape of a column in a column-layer / IJK grid (RESQML 2.2 ColumnShape; OSDU ColumnShapeType). */
export type ColumnShape = "triangular" | "quadrilateral" | "polygonal";

/** Geometric shape of grid coordinate-line pillars (RESQML 2.2 PillarShape; OSDU PillarShapeType). */
export type PillarShape = "vertical" | "straight" | "curved";

/** Monotonicity/orientation of the K (layer) axis of a column-layer grid (RESQML 2.2 KDirection; OSDU KDirectionType, IjkGridRepresentation.KDirectionID). */
export type KDirection = "down" | "up" | "not monotonic" | ExtensionLiteral;

/** Fluid phase a rock-fluid unit represents (RESQML 2.2 Phase; OSDU FluidPhaseType, official codes Aquifer | GasCap | OilColumn | Seal) - aquifer | gas cap | oil column | seal. */
export type RockFluidPhase = "aquifer" | "gas cap" | "oil column" | "seal" | ExtensionLiteral;

/** Opening state of a wellbore, verbatim from the authoritative OSDU reference-data `WellboreOpeningStateType` (FIXED). Capitalized to match the OSDU catalog strings exactly, consistent with the other pure-OSDU well enums (WellboreTrajectoryType, WellActivityPhase). */
export type WellboreOpeningState = "Open" | "Closed" | "Squeeze" | ExtensionLiteral;

/** Acquisition method of a log curve (WITSML 2.x Channel.LoggingMethod / ChannelClass; OSDU `LoggingService` reference values). Extensible so vendor terms round-trip (WP-3). */
export type LoggingMethod = "LWD" | "MWD" | "wireline" | "slickline" | "coiled tubing" | "mud logging" | "production logging" | "computed" | ExtensionLiteral;

/** Geometric meaning of a non-element array axis (`AxisDefinition.Role`): the reference frame its coordinate values are measured in. Wellbore-relative roles are defined at each frame node of the supporting WellboreFrame (trajectory tangent / vertical plane through the tangent / high side); absolute roles are world coordinates in the representation CRS. Extensible so vendor axes round-trip (WP-3). */
export type AxisRole = "tvd offset" | "normal offset" | "lateral offset" | "along-hole offset" | "tvdss" | "radial distance" | "toolface azimuth" | "azimuth" | "transmitter spacing" | "frequency" | "layer index" | "component" | "realization" | "time" | ExtensionLiteral;

/** Geometric type/shape of a wellbore trajectory. Codes are the OSDU `WellboreTrajectoryType` reference values verbatim (hierarchical `Parent.Child` form, e.g. `Inclined.SType`); extensible for lossless round-trip. */
export type WellboreTrajectoryType = "Vertical" | "Inclined" | "Directional" | "Horizontal" | "Inclined.DeepInclined" | "Inclined.SType" | "Inclined.SlantHole" | "Horizontal.Level" | "Horizontal.ToeDown" | "Horizontal.ToeUp" | "Horizontal.Undulating" | ExtensionLiteral;

/** Well-construction / operational activity phase (OSDU WellActivityPhaseType). Lightweight bounded vocabulary; extensible so any OSDU term round-trips losslessly. */
export type WellActivityPhase = "Location/Site Prep" | "Conductor" | "Surface" | "Intermediate" | "Production" | "Completion" | "Lower Completion" | "Upper Completion" | "Well Test" | "Intervention/Workover" | "Tieback" | "Subsea" | "Wellhead/Tree" | "Clean/Displace" | "Suspend" | "Resume" | "Temporary Abandonment" | "Permanent Abandonment" | "Rig Move" | "Mobilisation" | "Demobilise" | "Prepare" | "Non-Well" | ExtensionLiteral;

/** The kind of a `ModelInterpretation` (the single interpretation container of 3.0.0): which RESQML 2.x organization interpretation it stands for and which OSDU work-product-component it projects to (kindmap predicate `model_kind`). Governed enum; no official OSDU reference-data equivalent. */
export type ModelKind = "structural" | "stratigraphic" | "stratigraphic-occurrence" | "rock-fluid" | "earth-model" | ExtensionLiteral;

/** How members of an organization or units of a stratigraphic column are ordered. Governed enum replacing the former free-text string. */
export type OrderingCriteria = "age" | "apparent depth" | "measured depth";

/** Whether a colour map interpolates continuously between entries (scalar fields, DEM/z) or looks up discrete integer codes (categorical fields, e.g. lithology from a map image). 2.2 Continuous/DiscreteColorMap. */
export type ColorMapKind = "continuous" | "discrete";

/** Colour space a continuous colour map interpolates in (2.2 InterpolationDomain). */
export type ColorInterpolationDomain = "rgb" | "hsv";

/** How a continuous colour map maps the value axis to colours (2.2 InterpolationMethod). */
export type ColorInterpolationMethod = "linear" | "logarithmic";

export type ActivityParameterKind = "dataObject" | "double" | "integer" | "string" | "timestamp" | "subActivity";

export type AliasIdentifierKind = "abbreviation" | "acronym" | "common name" | "industry code" | "industry name" | "lease identifier" | "local language name" | "preferred name" | "project number" | "regulatory identifier" | "regulatory name" | "short name" | "subscription well name" | "unique identifier" | "wellbore number" | ExtensionLiteral;

export type AreaUom = "acre" | "b" | "cm2" | "ft2" | "ha" | "in2" | "km2" | "m2" | "mi[US]2" | "mi2" | "mm2" | "section" | "um2" | "yd2" | ExtensionLiteral;

/** Direction of positive increase in the coordinate value for a coordinate system axis (from ISO 19111) */
export type AxisDirectionKind = "aft" | "away-from" | "clockwise" | "column-negative" | "column-positive" | "counter-clockwise" | "display-down" | "display-left" | "display-right" | "display-up" | "down" | "east" | "east-north-east" | "east-south-east" | "forward" | "future" | "geocentric x" | "geocentric y" | "geocentric z" | "north" | "north-east" | "north-north-east" | "north-north-west" | "north-west" | "past" | "port" | "row-negative" | "row-positive" | "south" | "south-east" | "south-south-east" | "south-south-west" | "south-west" | "starboard" | "towards" | "up" | "west" | "west-north-west" | "west-south-west";

/** Defines the coordinate system axis order of the global CRS using the axis names (from EPSG database). */
export type AxisOrder2d = "easting northing" | "easting southing" | "southing easting" | "northing easting" | "westing southing" | "southing westing" | "northing westing" | "westing northing";

/** The list of enumerated values for a collection. */
export type CollectionKind = "folder" | "project" | "realization" | "scenario" | "study" | ExtensionLiteral;

/** A list of lifecycle states like actual, required, planned, predicted, etc. These are used to qualify any top-level element (from Epicentre 2.1). */
export type ExistenceKind = "actual" | "planned" | "simulated" | "test" | ExtensionLiteral;

/** Enumerations of the type of qualifier that applies to a property type to provide additional context about the nature of the property. For example, may include conditions, direction, qualifiers, or statistics. Facets are used in RESQML to provide qualifiers to existing property types, which minimizes the need to create specialized property types. */
export type FacetKind = "conditions" | "side" | "direction" | "netgross" | "qualifier" | "statistics" | "what";

/** Indexable elements for the different representations. The indexing of each element depends upon the specific representation. To order and reference the elements of a representation, RESQML makes extensive use of the concept of indexing. Both one-dimensional and multi-dimensional arrays of elements are used. So that all elements may be referenced in a consistent and uniform fashion, each multi-dimensional index must have a well-defined 1D index. Attributes below identify the IndexableElements, though not all elements apply to all types of representations. Indexable elements are used to: - attach geometry and properties to a representation. - identify portions of a representation when expressing a representation identity. - construct a sub-representation from an existing representation. For the table of indexable elements and the representations to which they apply, see the RESQML Technical Usage Guide. */
export type IndexableElement = "cells" | "intervals from datum" | "column edges" | "columns" | "contacts" | "coordinate lines" | "edges" | "edges per column" | "enumerated elements" | "faces" | "faces per cell" | "interval edges" | "intervals" | "I0" | "I0 edges" | "J0" | "J0 edges" | "layers" | "lines" | "nodes" | "nodes per cell" | "nodes per edge" | "nodes per face" | "patches" | "pillars" | "regions" | "representation" | "subnodes" | "triangles";

export type IntegerType = "arrayOfInt8" | "arrayOfUInt8" | "arrayOfInt16LE" | "arrayOfInt32LE" | "arrayOfInt64LE" | "arrayOfUInt16LE" | "arrayOfUInt32LE" | "arrayOfUInt64LE" | "arrayOfInt16BE" | "arrayOfInt32BE" | "arrayOfInt64BE" | "arrayOfUInt16BE" | "arrayOfUInt32BE" | "arrayOfUInt64BE";

export type LegacyUnitOfMeasure = "1000scf/d" | "1000scf/mo" | "1000scf/stb" | "1000scm" | "1000scm/d" | "1000scm/mo" | "1000stb" | "1000stb/d" | "1000stb/mo" | "1E6scf" | "1E6scf/d" | "1E6scf/mo" | "1E6scf/stb" | "1E6scm" | "1E6scm/d" | "1E6scm/mo" | "1E6stb" | "1E6stb/acre" | "1E6stb/acre.ft" | "1E6stb/d" | "1E6stb/mo" | "1E9scf" | "acre.ft/1E6stb" | "bbl/1000scf" | "bbl/1E6scf" | "bbl/scf" | "bbl/stb" | "ft3/scf" | "ft3/stb" | "galUS/1000scf" | "kg/scm" | "kscf" | "lbm/1000scf" | "lbm/1E6scf" | "m3/scm" | "ml/scm" | "Pa/scm" | "psi/1000scf" | "psi/1E6scf" | "psia" | "psig" | "scf" | "scf/bbl" | "scf/d" | "scf/ft2" | "scf/ft3" | "scf/scf" | "scf/stb" | "scm" | "scm/d" | "scm/h" | "scm/m2" | "scm/m3" | "scm/mo" | "scm/s" | "scm/scm" | "scm/stb" | "stb" | "stb/1000scf" | "stb/1000scm" | "stb/1E6scf" | "stb/1E6scm" | "stb/acre" | "stb/bbl" | "stb/d" | "stb/mo" | "stb/scm" | "stb/stb";

export type LengthUom = "0.1 ft" | "0.1 ft[US]" | "0.1 in" | "0.1 yd" | "1/16 in" | "1/2 ft" | "1/32 in" | "1/64 in" | "10 ft" | "10 in" | "10 km" | "100 ft" | "100 km" | "1000 ft" | "30 ft" | "30 m" | "angstrom" | "chain" | "chain[BnA]" | "chain[BnB]" | "chain[Cla]" | "chain[Ind37]" | "chain[Se]" | "chain[SeT]" | "chain[US]" | "cm" | "dam" | "dm" | "Em" | "fathom" | "fm" | "ft" | "ft[BnA]" | "ft[BnB]" | "ft[Br36]" | "ft[Br65]" | "ft[Cla]" | "ft[GC]" | "ft[Ind]" | "ft[Ind37]" | "ft[Ind62]" | "ft[Ind75]" | "ft[Se]" | "ft[SeT]" | "ft[US]" | "fur[US]" | "Gm" | "hm" | "in" | "in[US]" | "km" | "link" | "link[BnA]" | "link[BnB]" | "link[Cla]" | "link[Se]" | "link[SeT]" | "link[US]" | "m" | "m[Ger]" | "mi" | "mi[naut]" | "mi[nautUK]" | "mi[US]" | "mil" | "mm" | "Mm" | "nm" | "pm" | "rod[US]" | "Tm" | "um" | "yd" | "yd[BnA]" | "yd[BnB]" | "yd[Cla]" | "yd[Ind]" | "yd[Ind37]" | "yd[Ind62]" | "yd[Ind75]" | "yd[Se]" | "yd[SeT]" | "yd[US]" | ExtensionLiteral;

/** Measure class values. The list of standard values is contained in the WITSML enumValues.xml file. */
export type MeasureClass = "absorbed dose" | "activity of radioactivity" | "activity of radioactivity per volume" | "amount of substance" | "amount of substance per amount of substance" | "amount of substance per area" | "amount of substance per time" | "amount of substance per time per area" | "amount of substance per volume" | "angle per length" | "angle per volume" | "angular acceleration" | "angular velocity" | "api gamma ray" | "api gravity" | "api neutron" | "area" | "area per amount of substance" | "area per area" | "area per count" | "area per mass" | "area per time" | "area per volume" | "attenuation per frequency interval" | "capacitance" | "cation exchange capacity" | "data transfer speed" | "diffusion coefficient" | "diffusive time of flight" | "digital storage" | "dimensionless" | "dipole moment" | "dose equivalent" | "dynamic viscosity" | "electric charge" | "electric charge per area" | "electric charge per mass" | "electric charge per volume" | "electric conductance" | "electric conductivity" | "electric current" | "electric current density" | "electric field strength" | "electric potential difference" | "electric resistance" | "electric resistance per length" | "electrical resistivity" | "electromagnetic moment" | "energy" | "energy length per area" | "energy length per time area temperature" | "energy per area" | "energy per length" | "energy per mass" | "energy per mass per time" | "energy per volume" | "force" | "force area" | "force length per length" | "force per force" | "force per length" | "force per volume" | "frequency" | "frequency interval" | "heat capacity" | "heat flow rate" | "heat transfer coefficient" | "illuminance" | "inductance" | "isothermal compressibility" | "kinematic viscosity" | "length" | "length per angle" | "length per length" | "length per mass" | "length per pressure" | "length per temperature" | "length per time" | "length per volume" | "light exposure" | "linear acceleration" | "linear thermal expansion" | "logarithmic power ratio" | "logarithmic power ratio per length" | "luminance" | "luminous efficacy" | "luminous flux" | "luminous intensity" | "magnetic dipole moment" | "magnetic field strength" | "magnetic flux" | "magnetic flux density" | "magnetic flux density per length" | "magnetic permeability" | "magnetic vector potential" | "mass" | "mass length" | "mass per area" | "mass per energy" | "mass per length" | "mass per mass" | "mass per time" | "mass per time per area" | "mass per time per length" | "mass per volume" | "mass per volume per length" | "mass per volume per pressure" | "mass per volume per temperature" | "mobility" | "molar energy" | "molar heat capacity" | "molar volume" | "molecular weight" | "moment of force" | "moment of inertia" | "momentum" | "normalized power" | "permeability length" | "permeability rock" | "permittivity" | "plane angle" | "potential difference per power drop" | "power" | "power per area" | "power per power" | "power per volume" | "pressure" | "pressure per flowrate" | "pressure per flowrate squared" | "pressure per pressure" | "pressure per time" | "pressure per volume" | "pressure squared" | "pressure squared per force time per area" | "pressure time per volume" | "quantity of light" | "radiance" | "radiant intensity" | "reciprocal area" | "reciprocal electric potential difference" | "reciprocal force" | "reciprocal length" | "reciprocal mass" | "reciprocal mass time" | "reciprocal pressure" | "reciprocal time" | "reciprocal volume" | "reluctance" | "second moment of area" | "signaling event per time" | "solid angle" | "specific heat capacity" | "temperature interval" | "temperature interval per length" | "temperature interval per pressure" | "temperature interval per time" | "thermal conductance" | "thermal conductivity" | "thermal diffusivity" | "thermal insulance" | "thermal resistance" | "thermodynamic temperature" | "thermodynamic temperature per thermodynamic temperature" | "time" | "time per length" | "time per mass" | "time per time" | "time per volume" | "vertical coordinate" | "volume" | "volume flow rate per volume flow rate" | "volume per area" | "volume per length" | "volume per mass" | "volume per pressure" | "volume per rotation" | "volume per time" | "volume per time length" | "volume per time per area" | "volume per time per length" | "volume per time per pressure" | "volume per time per pressure length" | "volume per time per time" | "volume per time per volume" | "volume per volume" | "volumetric heat transfer coefficient" | "volumetric thermal expansion" | "unitless";

/** The kinds of north references likely to be encountered in oil & gas data. A north reference is a clear definition of what is meant by the word "north" (and by extension all of the compass points). Some of this wording is from the NGS Geodetic Glossary. true north - the common name of what is formally called geodetic north. This is along the rotational axis of the earth, and cannot be easily measured in the field. The rigorous definition of geodetic north is "the positive direction of that line parallel to the Earth's axis of rotation and perpendicularly to the left of an observer facing in the direction of the Earth's rotation." True north is normally computed from an imperfect measurement of north. astronomic north - An estimate of true north derived from astronomic observations. This differs from true north slightly because astronomic instruments rely on gravity to define "up" (the vertical) while the earth's gravity field is seldom perfectly vertical. A "Laplace correction" is applied to the astronomic north to get geodetic north. Astronomic north is seldom used in oil & gas operations. magnetic north - The direction of the Earth's magnetic north pole. A "declination" correction is applied to calculate true north from magnetic north. Since the Earth's magnetic north pole is constantly in motion, the date and time an observation is made are critically important to be able to find the correct declination value to be used. compass north - A raw reading of the north-seeking end of a needle or other magnetic component of a compass. This differs from magnetic north because of the influence of iron and other magnetic materials which disturb the Earth's magnetic field close to the compass instrument. There may be a correction applied to compass north to realize a magnetic north reading. This kind of north is encountered in older oil & gas data. grid north - The direction of the north lines on a map projection. In most projections there is only one north line which points to true geodetic north, the central meridian in a UTM projection, for example. At any point on a grid there can be a "convergence angle" defined which relates the grid north to true geodetic north. Grid north is not measured in the field; it must be calculated. plant north - A direction in a local engineering coordinate reference system which is normally oriented more or less north. This is used in industrial facilities (like gas plants or offshore platforms) and for smaller areas like drilling pads. Distances and directions in this local system are easier to handle without need for a professional land surveyor because the need for accuracy is less and the distances involved are limited. In this case a surveyor might determine the location of a corner of the facility and the angle between true north and the apparent north of the facility. */
export type NorthReferenceKind = "astronomic north" | "compass north" | "grid north" | "magnetic north" | "plant north" | "true north";

export type OSDULineageRelationshipKind = "direct" | "indirect" | "reference";

export type PlaneAngleUom = "0.001 seca" | "ccgr" | "cgr" | "dega" | "gon" | "krad" | "mila" | "mina" | "Mrad" | "mrad" | "rad" | "rev" | "seca" | "urad" | ExtensionLiteral;

export type QuantityClassKind = "absorbed dose" | "activity of radioactivity" | "activity of radioactivity per volume" | "amount of substance" | "amount of substance per amount of substance" | "amount of substance per area" | "amount of substance per time" | "amount of substance per time per area" | "amount of substance per volume" | "angle per length" | "angle per volume" | "angular acceleration" | "angular velocity" | "api gamma ray" | "api gravity" | "api neutron" | "area" | "area per amount of substance" | "area per area" | "area per count" | "area per mass" | "area per time" | "area per volume" | "attenuation per frequency interval" | "capacitance" | "cation exchange capacity" | "data transfer speed" | "diffusion coefficient" | "diffusive time of flight" | "digital storage" | "dimensionless" | "dipole moment" | "dose equivalent" | "dynamic viscosity" | "electric charge" | "electric charge per area" | "electric charge per mass" | "electric charge per volume" | "electric conductance" | "electric conductivity" | "electric current" | "electric current density" | "electric field strength" | "electric potential difference" | "electric resistance" | "electric resistance per length" | "electrical resistivity" | "electromagnetic moment" | "energy" | "energy length per area" | "energy length per time area temperature" | "energy per area" | "energy per length" | "energy per mass" | "energy per mass per time" | "energy per volume" | "force" | "force area" | "force length per length" | "force per force" | "force per length" | "force per volume" | "frequency" | "frequency interval" | "heat capacity" | "heat flow rate" | "heat transfer coefficient" | "illuminance" | "inductance" | "isothermal compressibility" | "kinematic viscosity" | "length" | "length per angle" | "length per length" | "length per mass" | "length per pressure" | "length per temperature" | "length per time" | "length per volume" | "light exposure" | "linear acceleration" | "linear thermal expansion" | "logarithmic power ratio" | "logarithmic power ratio per length" | "luminance" | "luminous efficacy" | "luminous flux" | "luminous intensity" | "magnetic dipole moment" | "magnetic field strength" | "magnetic flux" | "magnetic flux density" | "magnetic flux density per length" | "magnetic permeability" | "magnetic vector potential" | "mass" | "mass length" | "mass per area" | "mass per energy" | "mass per length" | "mass per mass" | "mass per time" | "mass per time per area" | "mass per time per length" | "mass per volume" | "mass per volume per length" | "mass per volume per pressure" | "mass per volume per temperature" | "mobility" | "molar energy" | "molar heat capacity" | "molar volume" | "molecular weight" | "moment of force" | "moment of inertia" | "momentum" | "normalized power" | "pressure per flowrate" | "pressure per flowrate squared" | "permeability length" | "permeability rock" | "permittivity" | "plane angle" | "potential difference per power drop" | "power" | "power per area" | "power per power" | "power per volume" | "pressure" | "pressure per pressure" | "pressure per time" | "pressure per volume" | "pressure squared" | "pressure squared per force time per area" | "pressure time per volume" | "quantity of light" | "radiance" | "radiant intensity" | "reciprocal area" | "reciprocal electric potential difference" | "reciprocal force" | "reciprocal length" | "reciprocal mass" | "reciprocal mass time" | "reciprocal pressure" | "reciprocal time" | "reciprocal volume" | "reluctance" | "second moment of area" | "signaling event per time" | "solid angle" | "specific heat capacity" | "temperature interval" | "temperature interval per length" | "temperature interval per pressure" | "temperature interval per time" | "thermal conductance" | "thermal conductivity" | "thermal diffusivity" | "thermal insulance" | "thermal resistance" | "thermodynamic temperature" | "thermodynamic temperature per thermodynamic temperature" | "time" | "time per length" | "time per mass" | "time per time" | "time per volume" | "vertical coordinate" | "volume" | "volume flow rate per volume flow rate" | "volume per area" | "volume per length" | "volume per mass" | "volume per pressure" | "volume per rotation" | "volume per time" | "volume per time length" | "volume per time per area" | "volume per time per length" | "volume per time per pressure" | "volume per time per pressure length" | "volume per time per time" | "volume per time per volume" | "volume per volume" | "volumetric heat transfer coefficient" | "volumetric thermal expansion" | "unitless" | "not a measure" | ExtensionLiteral;

/** This enumeration holds the normal wellbore datum references plus Well head and well surface location, the two common reference points not along a wellbore. */
export type ReferencePointKind = "casing flange" | "crown valve" | "derrick floor" | "ground level" | "kelly bushing" | "kickoff point" | "lowest astronomical tide" | "mean high water" | "mean higher high water" | "mean low water" | "mean lower low water" | "mean sea level" | "mean tide level" | "rotary bushing" | "rotary table" | "seafloor" | "wellhead" | "well surface location" | ExtensionLiteral;

export type TimeUom = "1/2 ms" | "100 ka[t]" | "a" | "a[t]" | "ca" | "cs" | "d" | "ds" | "Ea[t]" | "fa" | "Ga[t]" | "h" | "hs" | "ka[t]" | "Ma[t]" | "min" | "ms" | "na" | "ns" | "ps" | "s" | "Ta[t]" | "us" | "wk" | ExtensionLiteral;

/** This is a list of the valid units of measure across all the measure classes. Its intended use is to ensure that a valid unit of measure string is used in cases where the measure class is not known in advance or is otherwise not explicitly modeled in the XML schema. */
export type UnitOfMeasure = "%" | "%[area]" | "%[mass]" | "%[molar]" | "%[vol]" | "(bbl/d)/(bbl/d)" | "(m3/d)/(m3/d)" | "(m3/s)/(m3/s)" | "0.001 bbl/ft3" | "0.001 bbl/m3" | "0.001 d/ft3" | "0.001 gal[UK]/bbl" | "0.001 gal[UK]/gal[UK]" | "0.001 gal[US]/bbl" | "0.001 gal[US]/ft3" | "0.001 gal[US]/gal[US]" | "0.001 h/ft" | "0.001 kPa2/cP" | "0.001 lbm/bbl" | "0.001 lbm/gal[UK]" | "0.001 lbm/gal[US]" | "0.001 psi/ft" | "0.001 pt[UK]/bbl" | "0.001 seca" | "0.01 bbl/bbl" | "0.01 dega/ft" | "0.01 degF/ft" | "0.01 dm3/km" | "0.01 ft/ft" | "0.01 grain/ft3" | "0.01 L/kg" | "0.01 L/km" | "0.01 lbf/ft" | "0.01 lbf/ft2" | "0.01 lbm/ft2" | "0.01 psi/ft" | "0.1 ft" | "0.1 ft[US]" | "0.1 gal[US]/bbl" | "0.1 in" | "0.1 L/bbl" | "0.1 lbm/bbl" | "0.1 pt[US]/bbl" | "0.1 yd" | "1/(kg.s)" | "1/16 in" | "1/2 ft" | "1/2 ms" | "1/30 cm3/min" | "1/30 dega/ft" | "1/30 dega/m" | "1/30 lbf/m" | "1/30 m/m" | "1/30 N/m" | "1/32 in" | "1/64 in" | "1/a" | "1/angstrom" | "1/bar" | "1/bbl" | "1/cm" | "1/d" | "1/degC" | "1/degF" | "1/degR" | "1/ft" | "1/ft2" | "1/ft3" | "1/g" | "1/gal[UK]" | "1/gal[US]" | "1/H" | "1/h" | "1/in" | "1/K" | "1/kg" | "1/km2" | "1/kPa" | "1/L" | "1/lbf" | "1/lbm" | "1/m" | "1/m2" | "1/m3" | "1/mi" | "1/mi2" | "1/min" | "1/mm" | "1/ms" | "1/N" | "1/nm" | "1/Pa" | "1/pPa" | "1/psi" | "1/s" | "1/upsi" | "1/us" | "1/uV" | "1/V" | "1/wk" | "1/yd" | "10 ft" | "10 in" | "10 km" | "10 kN" | "10 Mg/m3" | "100 ft" | "100 ft/dega" | "100 ka[t]" | "100 km" | "1000 bbl" | "1000 bbl.ft/d" | "1000 bbl/d" | "1000 ft" | "1000 ft/h" | "1000 ft/s" | "1000 ft3" | "1000 ft3/(d.ft)" | "1000 ft3/(psi.d)" | "1000 ft3/bbl" | "1000 ft3/d" | "1000 gal[UK]" | "1000 gal[US]" | "1000 lbf.ft" | "1000 m3" | "1000 m3/(d.m)" | "1000 m3/(h.m)" | "1000 m3/d" | "1000 m3/h" | "1000 m3/m3" | "1000 m4/d" | "1E12 ft3" | "1E6 (ft3/d)/(bbl/d)" | "1E-6 acre.ft/bbl" | "1E6 bbl" | "1E6 bbl/(acre.ft)" | "1E6 bbl/acre" | "1E6 bbl/d" | "1E-6 bbl/ft3" | "1E-6 bbl/m3" | "1E6 Btu[IT]" | "1E6 Btu[IT]/h" | "1E6 ft3" | "1E6 ft3/(acre.ft)" | "1E6 ft3/bbl" | "1E6 ft3/d" | "1E-6 gal[US]" | "1E6 lbm/a" | "1E6 m3" | "1E-6 m3/(m3.degC)" | "1E-6 m3/(m3.degF)" | "1E6 m3/d" | "1E-9 1/ft" | "1E9 bbl" | "1E9 ft3" | "30 ft" | "30 ft/dega" | "30 m" | "30 m/dega" | "A" | "a" | "A.h" | "A.m2" | "A.s" | "A.s/kg" | "A.s/m3" | "A/cm2" | "A/ft2" | "A/m" | "A/m2" | "A/mm" | "A/mm2" | "a[t]" | "acre" | "acre.ft" | "ag" | "aJ" | "angstrom" | "at" | "atm" | "atm/ft" | "atm/h" | "atm/hm" | "atm/m" | "B" | "b" | "B.W" | "b/cm3" | "B/m" | "B/O" | "bar" | "bar/(1000m3/day)" | "bar/(1000m3/day)2" | "bar/(m3/day)" | "bar/(m3/day)2" | "bar/h" | "bar/km" | "bar/m" | "bar2" | "bar2/cP" | "bbl" | "bbl/(acre.ft)" | "bbl/(d.acre.ft)" | "bbl/(d.ft)" | "bbl/(ft.psi.d)" | "bbl/(kPa.d)" | "bbl/(psi.d)" | "bbl/acre" | "bbl/bbl" | "bbl/d" | "bbl/d2" | "bbl/ft" | "bbl/ft3" | "bbl/h" | "bbl/h2" | "bbl/in" | "bbl/m3" | "bbl/mi" | "bbl/min" | "bbl/psi" | "bbl/ton[UK]" | "bbl/ton[US]" | "Bd" | "bit" | "bit/s" | "Bq" | "Bq/kg" | "Bq/m3" | "Btu[IT]" | "Btu[IT].in/(h.ft2.degF)" | "Btu[IT]/(h.ft.degF)" | "Btu[IT]/(h.ft2)" | "Btu[IT]/(h.ft2.degF)" | "Btu[IT]/(h.ft2.degR)" | "Btu[IT]/(h.ft3)" | "Btu[IT]/(h.ft3.degF)" | "Btu[IT]/(h.m2.degC)" | "Btu[IT]/(hp.h)" | "Btu[IT]/(lbm.degF)" | "Btu[IT]/(lbm.degR)" | "Btu[IT]/(lbmol.degF)" | "Btu[IT]/(s.ft2)" | "Btu[IT]/(s.ft2.degF)" | "Btu[IT]/(s.ft3)" | "Btu[IT]/(s.ft3.degF)" | "Btu[IT]/bbl" | "Btu[IT]/ft3" | "Btu[IT]/gal[UK]" | "Btu[IT]/gal[US]" | "Btu[IT]/h" | "Btu[IT]/lbm" | "Btu[IT]/lbmol" | "Btu[IT]/min" | "Btu[IT]/s" | "Btu[th]" | "Btu[UK]" | "byte" | "byte/s" | "C" | "C.m" | "C/cm2" | "C/cm3" | "C/g" | "C/kg" | "C/m2" | "C/m3" | "C/mm2" | "C/mm3" | "ca" | "cA" | "cal[IT]" | "cal[th]" | "cal[th]/(g.K)" | "cal[th]/(h.cm.degC)" | "cal[th]/(h.cm2)" | "cal[th]/(h.cm2.degC)" | "cal[th]/(h.cm3)" | "cal[th]/(mol.degC)" | "cal[th]/(s.cm.degC)" | "cal[th]/(s.cm2.degC)" | "cal[th]/(s.cm3)" | "cal[th]/cm3" | "cal[th]/g" | "cal[th]/h" | "cal[th]/kg" | "cal[th]/lbm" | "cal[th]/mL" | "cal[th]/mm3" | "cC" | "ccal[th]" | "ccgr" | "cd" | "cd/m2" | "cEuc" | "ceV" | "cF" | "cg" | "cgauss" | "cgr" | "cGy" | "cH" | "chain" | "chain[BnA]" | "chain[BnB]" | "chain[Cla]" | "chain[Ind37]" | "chain[Se]" | "chain[SeT]" | "chain[US]" | "cHz" | "Ci" | "cJ" | "cm" | "cm/a" | "cm/s" | "cm/s2" | "cm2" | "cm2/g" | "cm2/s" | "cm3" | "cm3/cm3" | "cm3/g" | "cm3/h" | "cm3/L" | "cm3/m3" | "cm3/min" | "cm3/s" | "cm4" | "cmH2O[4degC]" | "cN" | "cohm" | "cP" | "cPa" | "crd" | "cS" | "cs" | "cSt" | "cT" | "ct" | "cu" | "cV" | "cW" | "cWb" | "cwt[UK]" | "cwt[US]" | "d" | "D" | "D.ft" | "D.m" | "D/(Pa.s)" | "d/bbl" | "D/cP" | "d/ft3" | "d/m3" | "D[API]" | "dA" | "dam" | "daN" | "daN.m" | "dAPI" | "dB" | "dB.mW" | "dB.MW" | "dB.W" | "dB/ft" | "dB/km" | "dB/m" | "dB/O" | "dC" | "dcal[th]" | "dega" | "dega/ft" | "dega/h" | "dega/m" | "dega/min" | "dega/s" | "degC" | "degC.m2.h/kcal[th]" | "degC/ft" | "degC/h" | "degC/hm" | "degC/km" | "degC/kPa" | "degC/m" | "degC/min" | "degC/s" | "degF" | "degF.ft2.h/Btu[IT]" | "degF/ft" | "degF/h" | "degF/m" | "degF/min" | "degF/psi" | "degF/s" | "degR" | "dEuc" | "deV" | "dF" | "dgauss" | "dGy" | "dH" | "dHz" | "dJ" | "dm" | "dm/s" | "dm3" | "dm3/(kW.h)" | "dm3/kg" | "dm3/kmol" | "dm3/m" | "dm3/m3" | "dm3/MJ" | "dm3/s" | "dm3/s2" | "dm3/t" | "dN" | "dN.m" | "dohm" | "dP" | "dPa" | "drd" | "dS" | "ds" | "dT" | "dV" | "dW" | "dWb" | "dyne" | "dyne.cm2" | "dyne.s/cm2" | "dyne/cm" | "dyne/cm2" | "EA" | "Ea[t]" | "EC" | "Ecal[th]" | "EEuc" | "EeV" | "EF" | "Eg" | "Egauss" | "EGy" | "EH" | "EHz" | "EJ" | "EJ/a" | "Em" | "EN" | "Eohm" | "EP" | "EPa" | "Erd" | "erg" | "erg/a" | "erg/cm2" | "erg/cm3" | "erg/g" | "erg/kg" | "erg/m3" | "ES" | "ET" | "Euc" | "eV" | "EW" | "EWb" | "F" | "F/m" | "fa" | "fA" | "fathom" | "fC" | "fcal[th]" | "fEuc" | "feV" | "fF" | "fg" | "fgauss" | "fGy" | "fH" | "fHz" | "fJ" | "floz[UK]" | "floz[US]" | "fm" | "fN" | "fohm" | "footcandle" | "footcandle.s" | "fP" | "fPa" | "frd" | "fS" | "ft" | "fT" | "ft/bbl" | "ft/d" | "ft/dega" | "ft/degF" | "ft/ft" | "ft/ft3" | "ft/gal[US]" | "ft/h" | "ft/in" | "ft/lbm" | "ft/m" | "ft/mi" | "ft/min" | "ft/ms" | "ft/psi" | "ft/rad" | "ft/rev" | "ft/s" | "ft/s2" | "ft/us" | "ft[BnA]" | "ft[BnB]" | "ft[Br36]" | "ft[Br65]" | "ft[Cla]" | "ft[GC]" | "ft[Ind]" | "ft[Ind37]" | "ft[Ind62]" | "ft[Ind75]" | "ft[Se]" | "ft[SeT]" | "ft[US]" | "ft2" | "ft2/h" | "ft2/in3" | "ft2/lbm" | "ft2/s" | "ft3" | "ft3/(d.ft)" | "ft3/(ft.psi.d)" | "ft3/(min.ft2)" | "ft3/(s.ft2)" | "ft3/bbl" | "ft3/d" | "ft3/d2" | "ft3/ft" | "ft3/ft2" | "ft3/ft3" | "ft3/h" | "ft3/h2" | "ft3/kg" | "ft3/lbm" | "ft3/lbmol" | "ft3/min" | "ft3/min2" | "ft3/rad" | "ft3/s" | "ft3/s2" | "ft3/sack[94lbm]" | "fur[US]" | "fV" | "fW" | "fWb" | "g" | "g.ft/(cm3.s)" | "g.m/(cm3.s)" | "g/cm3" | "g/cm4" | "g/dm3" | "g/gal[UK]" | "g/gal[US]" | "g/kg" | "g/L" | "g/m3" | "g/mol" | "g/s" | "g/t" | "GA" | "Ga[t]" | "Gal" | "gal[UK]" | "gal[UK]/(h.ft)" | "gal[UK]/(h.ft2)" | "gal[UK]/(h.in)" | "gal[UK]/(h.in2)" | "gal[UK]/(min.ft)" | "gal[UK]/(min.ft2)" | "gal[UK]/d" | "gal[UK]/ft3" | "gal[UK]/h" | "gal[UK]/h2" | "gal[UK]/lbm" | "gal[UK]/mi" | "gal[UK]/min" | "gal[UK]/min2" | "gal[US]" | "gal[US]/(h.ft)" | "gal[US]/(h.ft2)" | "gal[US]/(h.in)" | "gal[US]/(h.in2)" | "gal[US]/(min.ft)" | "gal[US]/(min.ft2)" | "gal[US]/bbl" | "gal[US]/d" | "gal[US]/ft" | "gal[US]/ft3" | "gal[US]/h" | "gal[US]/h2" | "gal[US]/lbm" | "gal[US]/mi" | "gal[US]/min" | "gal[US]/min2" | "gal[US]/sack[94lbm]" | "gal[US]/ton[UK]" | "gal[US]/ton[US]" | "gAPI" | "gauss" | "gauss/cm" | "GBq" | "GC" | "Gcal[th]" | "GEuc" | "GeV" | "gf" | "GF" | "Gg" | "Ggauss" | "GGy" | "GH" | "GHz" | "GJ" | "Gm" | "GN" | "gn" | "Gohm" | "gon" | "GP" | "GPa" | "GPa/cm" | "GPa2" | "grain" | "grain/ft3" | "grain/gal[US]" | "Grd" | "GS" | "GT" | "GV" | "GW" | "GW.h" | "GWb" | "Gy" | "H" | "h" | "h/ft3" | "h/km" | "H/m" | "h/m3" | "ha" | "ha.m" | "hbar" | "hg" | "hL" | "hm" | "hN" | "hp" | "hp.h" | "hp.h/bbl" | "hp.h/lbm" | "hp/ft3" | "hp/in2" | "hp[elec]" | "hp[hyd]" | "hp[hyd]/in2" | "hp[metric]" | "hp[metric].h" | "hs" | "Hz" | "in" | "in/(in.degF)" | "in/a" | "in/min" | "in/s" | "in/s2" | "in[US]" | "in2" | "in2/ft2" | "in2/in2" | "in2/s" | "in3" | "in3/ft" | "in4" | "inH2O[39degF]" | "inH2O[60degF]" | "inHg[32degF]" | "inHg[60degF]" | "J" | "J.m/(s.m2.K)" | "J.m/m2" | "J/(g.K)" | "J/(kg.K)" | "J/(mol.K)" | "J/(s.m2.degC)" | "J/cm2" | "J/dm3" | "J/g" | "J/K" | "J/kg" | "J/m" | "J/m2" | "J/m3" | "J/mol" | "J/s" | "K" | "K.m2/kW" | "K.m2/W" | "K/km" | "K/m" | "K/Pa" | "K/s" | "K/W" | "kA" | "ka[t]" | "kC" | "kcal[th]" | "kcal[th].m/cm2" | "kcal[th]/(h.m.degC)" | "kcal[th]/(h.m2.degC)" | "kcal[th]/(kg.degC)" | "kcal[th]/cm3" | "kcal[th]/g" | "kcal[th]/h" | "kcal[th]/kg" | "kcal[th]/m3" | "kcal[th]/mol" | "kcd" | "kdyne" | "kEuc" | "keV" | "kF" | "kg" | "kg.m" | "kg.m/cm2" | "kg.m/s" | "kg.m2" | "kg/(kW.h)" | "kg/(m.s)" | "kg/(m2.s)" | "kg/d" | "kg/dm3" | "kg/dm4" | "kg/h" | "kg/J" | "kg/kg" | "kg/L" | "kg/m" | "kg/m2" | "kg/m3" | "kg/m4" | "kg/min" | "kg/MJ" | "kg/mol" | "kg/s" | "kg/sack[94lbm]" | "kg/t" | "kgauss" | "kgf" | "kgf.m" | "kgf.m/cm2" | "kgf.m/m" | "kgf.m2" | "kgf.s/m2" | "kgf/cm" | "kgf/cm2" | "kgf/kgf" | "kgf/m2" | "kgf/mm2" | "kGy" | "kH" | "kHz" | "Kibyte" | "kJ" | "kJ.m/(h.m2.K)" | "kJ/(h.m2.K)" | "kJ/(kg.K)" | "kJ/(kmol.K)" | "kJ/dm3" | "kJ/kg" | "kJ/kmol" | "kJ/m3" | "klbf" | "klbm" | "klbm/in" | "klx" | "km" | "km/cm" | "km/dm3" | "km/h" | "km/L" | "km/s" | "km2" | "km3" | "kmol" | "kmol/h" | "kmol/m3" | "kmol/s" | "kN" | "kN.m" | "kN.m2" | "kN/m" | "kN/m2" | "knot" | "kohm" | "kohm.m" | "kP" | "kPa" | "kPa.s/m" | "kPa/h" | "kPa/hm" | "kPa/m" | "kPa/min" | "kPa2" | "kPa2/cP" | "kpsi" | "kpsi2" | "krad" | "krd" | "kS" | "kS/m" | "kT" | "kV" | "kW" | "kW.h" | "kW.h/(kg.degC)" | "kW.h/dm3" | "kW.h/kg" | "kW.h/m3" | "kW/(m2.K)" | "kW/(m3.K)" | "kW/cm2" | "kW/m2" | "kW/m3" | "kWb" | "L" | "L/(bar.min)" | "L/h" | "L/kg" | "L/kmol" | "L/m" | "L/m3" | "L/min" | "L/mol" | "L/s" | "L/s2" | "L/t" | "L/ton[UK]" | "lbf" | "lbf.ft" | "lbf.ft/bbl" | "lbf.ft/gal[US]" | "lbf.ft/in" | "lbf.ft/in2" | "lbf.ft/lbm" | "lbf.ft/min" | "lbf.ft/s" | "lbf.in" | "lbf.in/in" | "lbf.in2" | "lbf.s/ft2" | "lbf.s/in2" | "lbf/ft" | "lbf/ft2" | "lbf/ft3" | "lbf/gal[US]" | "lbf/in" | "lbf/lbf" | "lbm" | "lbm.ft" | "lbm.ft/s" | "lbm.ft2" | "lbm.ft2/s2" | "lbm/(ft.h)" | "lbm/(ft.s)" | "lbm/(ft2.h)" | "lbm/(ft2.s)" | "lbm/(gal[UK].ft)" | "lbm/(gal[US].ft)" | "lbm/(hp.h)" | "lbm/bbl" | "lbm/d" | "lbm/ft" | "lbm/ft2" | "lbm/ft3" | "lbm/ft4" | "lbm/gal[UK]" | "lbm/gal[US]" | "lbm/h" | "lbm/in3" | "lbm/lbmol" | "lbm/min" | "lbm/s" | "lbmol" | "lbmol/(h.ft2)" | "lbmol/(s.ft2)" | "lbmol/ft3" | "lbmol/gal[UK]" | "lbmol/gal[US]" | "lbmol/h" | "lbmol/s" | "link" | "link[BnA]" | "link[BnB]" | "link[Cla]" | "link[Se]" | "link[SeT]" | "link[US]" | "lm" | "lm.s" | "lm/m2" | "lm/W" | "lx" | "lx.s" | "m" | "m/(m.K)" | "m/cm" | "m/d" | "m/dega" | "m/h" | "m/K" | "m/kg" | "m/km" | "m/kPa" | "m/m" | "m/m3" | "m/min" | "m/ms" | "m/Pa" | "m/rad" | "m/rev" | "m/s" | "m/s2" | "m[Ger]" | "m2" | "m2/(kPa.d)" | "m2/(Pa.s)" | "m2/cm3" | "m2/d" | "m2/g" | "m2/h" | "m2/kg" | "m2/m2" | "m2/m3" | "m2/mol" | "m2/s" | "m3" | "m3/(bar.d)" | "m3/(bar.h)" | "m3/(bar.min)" | "m3/(d.m)" | "m3/(h.m)" | "m3/(ha.m)" | "m3/(kPa.d)" | "m3/(kPa.h)" | "m3/(kW.h)" | "m3/(m3.K)" | "m3/(Pa.s)" | "m3/(psi.d)" | "m3/(s.ft)" | "m3/(s.m)" | "m3/(s.m2)" | "m3/(s.m3)" | "m3/bbl" | "m3/d" | "m3/d2" | "m3/g" | "m3/h" | "m3/J" | "m3/kg" | "m3/km" | "m3/kmol" | "m3/kPa" | "m3/m" | "m3/m2" | "m3/m3" | "m3/min" | "m3/mol" | "m3/Pa" | "m3/rad" | "m3/rev" | "m3/s" | "m3/s2" | "m3/t" | "m3/ton[UK]" | "m3/ton[US]" | "m4" | "m4/s" | "MA" | "mA" | "mA/cm2" | "mA/ft2" | "Ma[t]" | "mbar" | "MBq" | "MC" | "mC" | "mC/m2" | "Mcal[th]" | "mcal[th]" | "mCi" | "mD" | "mD.ft" | "mD.ft2/(lbf.s)" | "mD.in2/(lbf.s)" | "mD.m" | "mD/(Pa.s)" | "mD/cP" | "mEuc" | "MEuc" | "MeV" | "meV" | "MF" | "mF" | "mg" | "Mg" | "Mg/a" | "Mg/d" | "mg/dm3" | "mg/g" | "mg/gal[US]" | "Mg/h" | "Mg/in" | "mg/J" | "mg/kg" | "mg/L" | "Mg/m2" | "mg/m3" | "Mg/m3" | "Mg/min" | "mGal" | "mgauss" | "Mgauss" | "Mgf" | "mgn" | "MGy" | "mGy" | "MH" | "mH" | "MHz" | "mHz" | "mi" | "mi/gal[UK]" | "mi/gal[US]" | "mi/h" | "mi/in" | "mi[naut]" | "mi[nautUK]" | "mi[US]" | "mi[US]2" | "mi2" | "mi3" | "Mibyte" | "mil" | "mil/a" | "mila" | "min" | "min/ft" | "min/m" | "mina" | "MJ" | "mJ" | "MJ/a" | "mJ/cm2" | "MJ/kg" | "MJ/kmol" | "MJ/m" | "mJ/m2" | "MJ/m3" | "mL" | "mL/gal[UK]" | "mL/gal[US]" | "mL/mL" | "mm" | "Mm" | "mm/(mm.K)" | "mm/a" | "mm/s" | "mm2" | "mm2/mm2" | "mm2/s" | "mm3" | "mm3/J" | "mmHg[0degC]" | "mmol" | "MN" | "mN" | "mN.m2" | "mN/km" | "mN/m" | "Mohm" | "mohm" | "mol" | "mol.m2/(mol.s)" | "mol/(s.m2)" | "mol/m2" | "mol/m3" | "mol/mol" | "mol/s" | "MP" | "mP" | "MPa" | "mPa" | "mPa.s" | "MPa.s/m" | "MPa/h" | "MPa/m" | "Mpsi" | "mrad" | "Mrad" | "Mrd" | "mrd" | "mrem" | "mrem/h" | "ms" | "MS" | "mS" | "ms/cm" | "mS/cm" | "ms/ft" | "ms/in" | "mS/m" | "ms/m" | "ms/s" | "mSv" | "mSv/h" | "mT" | "mT/dm" | "mV" | "MV" | "mV/ft" | "mV/m" | "mW" | "MW" | "MW.h" | "MW.h/kg" | "MW.h/m3" | "mW/m2" | "mWb" | "MWb" | "N" | "N.m" | "N.m/m" | "N.m2" | "N.s/m2" | "N/m" | "N/m2" | "N/m3" | "N/mm2" | "N/N" | "nA" | "na" | "nAPI" | "nC" | "ncal[th]" | "nCi" | "nEuc" | "neV" | "nF" | "ng" | "ng/g" | "ng/l" | "ng/m3" | "ng/mg" | "ng/ml" | "ngauss" | "nGy" | "nH" | "nHz" | "nJ" | "nm" | "nm/s" | "nN" | "nohm" | "nohm.mil2/ft" | "nohm.mm2/m" | "nP" | "nPa" | "nrd" | "nS" | "ns" | "ns/ft" | "ns/m" | "nT" | "nV" | "nW" | "nWb" | "O" | "Oe" | "ohm" | "ohm.cm" | "ohm.m" | "ohm.m2/m" | "ohm/m" | "ozf" | "ozm" | "ozm[troy]" | "P" | "pA" | "Pa" | "Pa.s" | "Pa.s.m3/kg" | "Pa.s/m3" | "Pa.s2/m3" | "Pa/(1000m3/day)" | "Pa/(1000m3/day)2" | "Pa/(m3/day)" | "Pa/(m3/day)2" | "Pa/h" | "Pa/m" | "Pa/m3" | "Pa/s" | "Pa2" | "Pa2/(Pa.s)" | "pC" | "pcal[th]" | "pCi" | "pCi/g" | "pdl" | "pdl.cm2" | "pdl.ft" | "pdl/cm" | "pEuc" | "peV" | "pF" | "pg" | "pgauss" | "pGy" | "pHz" | "pJ" | "pm" | "pN" | "pohm" | "pP" | "pPa" | "ppk" | "ppm" | "ppm[mass]" | "ppm[vol]" | "ppm[vol]/degC" | "ppm[vol]/degF" | "prd" | "pS" | "ps" | "psi" | "psi.d/bbl" | "psi.s" | "psi/(1000000ft3/day)" | "psi/(1000000ft3/day)2" | "psi/(1000ft3/day)" | "psi/(1000ft3/day)2" | "psi/(bbl/day)" | "psi/(bbl/day)2" | "psi/ft" | "psi/h" | "psi/m" | "psi/min" | "psi2" | "psi2.d/(cP.ft3)" | "psi2/cP" | "pT" | "pt[UK]" | "pt[UK]/(hp.h)" | "pt[US]" | "pV" | "pW" | "pWb" | "qt[UK]" | "qt[US]" | "quad" | "quad/a" | "rad" | "rad/ft" | "rad/ft3" | "rad/m" | "rad/m3" | "rad/s" | "rad/s2" | "rd" | "rem" | "rem/h" | "rev" | "rev/ft" | "rev/m" | "rev/s" | "rod[US]" | "rpm" | "rpm/s" | "S" | "s" | "s/cm" | "s/ft" | "s/ft3" | "s/in" | "s/kg" | "s/L" | "S/m" | "s/m" | "s/m3" | "s/qt[UK]" | "s/qt[US]" | "s/s" | "sack[94lbm]" | "seca" | "section" | "sr" | "St" | "Sv" | "Sv/h" | "Sv/s" | "t" | "T" | "t/a" | "t/d" | "t/h" | "T/m" | "t/m3" | "t/min" | "TA" | "Ta[t]" | "TBq" | "TC" | "Tcal[th]" | "TD[API]" | "TD[API].m" | "TD[API]/(Pa.s)" | "TEuc" | "TeV" | "TF" | "Tg" | "Tgauss" | "TGy" | "TH" | "therm[EC]" | "therm[UK]" | "therm[US]" | "THz" | "TJ" | "TJ/a" | "Tm" | "TN" | "Tohm" | "ton[UK]" | "ton[UK]/a" | "ton[UK]/d" | "ton[UK]/h" | "ton[UK]/min" | "ton[US]" | "ton[US]/a" | "ton[US]/d" | "ton[US]/ft2" | "ton[US]/h" | "ton[US]/min" | "tonf[UK]" | "tonf[UK].ft2" | "tonf[UK]/ft" | "tonf[UK]/ft2" | "tonf[US]" | "tonf[US].ft" | "tonf[US].ft2" | "tonf[US].mi" | "tonf[US].mi/bbl" | "tonf[US].mi/ft" | "tonf[US]/ft" | "tonf[US]/ft2" | "tonf[US]/in2" | "tonRefrig" | "torr" | "TP" | "TPa" | "Trd" | "TS" | "TT" | "TV" | "TW" | "TW.h" | "TWb" | "uA" | "uA/cm2" | "uA/in2" | "ubar" | "uC" | "ucal[th]" | "ucal[th]/(s.cm2)" | "ucal[th]/s" | "uCi" | "uEuc" | "ueV" | "uF" | "uF/m" | "ug" | "ug/cm3" | "ug/g" | "ug/mg" | "ugauss" | "uGy" | "uH" | "uH/m" | "uHz" | "uJ" | "um" | "um/s" | "um2" | "um2.m" | "umHg[0degC]" | "umol" | "uN" | "unitless" | "uohm" | "uohm/ft" | "uohm/m" | "uP" | "uPa" | "upsi" | "urad" | "urd" | "us" | "uS" | "us/ft" | "us/in" | "us/m" | "uT" | "uV" | "uV/ft" | "uV/m" | "uW" | "uW/m3" | "uWb" | "V" | "V/B" | "V/dB" | "V/m" | "W" | "W.m2.K/(J.K)" | "W/(m.K)" | "W/(m2.K)" | "W/(m2.sr)" | "W/(m3.K)" | "W/cm2" | "W/K" | "W/kW" | "W/m2" | "W/m3" | "W/mm2" | "W/sr" | "W/W" | "Wb" | "Wb.m" | "Wb/m" | "Wb/mm" | "wk" | "yd" | "yd[BnA]" | "yd[BnB]" | "yd[Cla]" | "yd[Ind]" | "yd[Ind37]" | "yd[Ind62]" | "yd[Ind75]" | "yd[Se]" | "yd[SeT]" | "yd[US]" | "yd2" | "yd3" | ExtensionLiteral;

export type VerticalDirection = "up" | "down";

/** These values represent the status of a well or wellbore. */
export type WellStatus = "abandoned" | "active" | "active -- injecting" | "active -- producing" | "completed" | "drilling" | "partially plugged" | "permitted" | "plugged and abandoned" | "proposed" | "sold" | "suspended" | "temporarily abandoned" | "testing" | "tight" | "working over" | "unknown";

/** One axis of a lattice (implicit) array: a constant step repeated Count times, so a regular axis costs no bulk storage. */
export interface LatticeOffset {
  $type: "LatticeOffset";
  Value: number;
  Count: number;
}

/** Activation history of a set of members over a time series: ToggleIndex lists, per member, the time-series indices at which the member toggles between active and inactive (RESQML 2.2 Activation). */
export interface Activation {
  $type: "Activation";
  ToggleIndex: DataArrayPart;
  TimeSeries: DataObjectReference;
}

/** A typed, resolvable reference to one bulk array (or sub-array). The Encoding selects how values materialise: `external` (dense values in an HDF5/Parquet/Zarr/JSONB resource), `jagged` (ragged rows), `constant`, `lattice` (implicit affine) and `inline` are self-describing and need no bulk file. Carries enough metadata for an ETP Protocol 9 (DataArray) store to serve GetDataSubarrays range reads and server-side stats/reduce/arith without parsing the payload. Referential rules (checked by resqml_common.refcheck): external/jagged REQUIRE PathInResource (+ StorageFormat); constant REQUIRES ConstantValue; lattice REQUIRES StartValue+Offsets; inline REQUIRES InlineValues (numeric/boolean ElementType), InlineStrings (ElementType string) or InlineBytes (any numeric ElementType, little-endian packed base64 - the compact form for a few-thousand-element array in a JSON body); and Count must equal the product of Dimensions. */
export interface DataArrayPart {
  $type: "DataArrayPart";
  Encoding: ArrayEncoding;
  ElementType: ArrayElementType;
  Dimensions?: number[];
  Count?: number;
  PathInResource?: string;
  StorageFormat?: ArrayStorageFormat;
  ExternalDataset?: DataObjectReference;
  ChunkDimensions?: number[];
  ConstantValue?: number;
  StartValue?: number;
  Offsets?: LatticeOffset[];
  CumulativeLengthPath?: string;
  InlineValues?: number[];
  InlineStrings?: string[];
  InlineBytes?: string;
}

/** Semantics of ONE non-element dimension of a multi-dimensional property array (WITSML 2.x `Channel.AxisDefinition` analogue, WP-3 D-31). A property whose `DataArrayPart.Dimensions` has rank > 1 carries one `AxisDefinition` per dimension beyond the indexable-element dimension, in storage order (fastest-varying last), so an azimuthal-resistivity `[node, spacing, frequency, azimuth-bin]` tensor, an inversion section `[node, up, lateral]` or a DoD envelope `[node, angle]` is self-describing without consulting a WITSML twin. `Values` holds the coordinate of each step along the axis and uses the existing `lattice` / `inline` encodings for regular axes at zero bulk cost. Null for scalar-per-element properties - no effect on existing use cases. */
export interface AxisDefinition {
  $type: "AxisDefinition";
  Order: number;
  Count: number;
  Name?: string;
  PropertyKind?: DataObjectReference;
  Uom?: string;
  Values?: DataArrayPart;
  Role?: AxisRole;
  RaggedCounts?: DataArrayPart;
}

/** Implicit geometry of a grid that follows a wellbore (geosteering inversion curtain / volume, look-around image): the grid's FIRST axis is the station axis of `Frame` - one grid node per WellboreFrame node, positioned on the trajectory - and every further grid axis is a wellbore-relative offset described by one `Axis` entry, reusing `AxisDefinition` (Role tvd offset | normal offset | lateral offset | along-hole offset | radial distance | toolface azimuth ..., `Values` = node coordinate per step, shared or per station). Node positions are DERIVED at read time: station position + offsets in the local frame at that station (trajectory tangent, vertical plane through the tangent, high side), the lateral/normal plane rotated to `SectionAzimuth` when given. Counts: `Grid2d` SlowAxisCount = Frame.NodeCount and FastAxisCount = Axis[1].Count (one Axis); `Grid3d` Ijk.Ni = Frame.NodeCount - 1, Nj = Axis[1].Count - 1, Nk = Axis[2].Count - 1 (two Axis). Makes the UDAR curtain/volume a first-class grid - indexable cells/nodes for properties, SubRepresentation, grid intersection and Envelope - without materialising nodes (WP-3 D-32 Option B, reopened 2026-11-24 as a generic grid option, not a new class). An explicit `node_geometry` array MAY still be given as a materialised cache and MUST then agree with the derived geometry. Property-only tensors on the WellboreFrame (Option A) remain valid and unchanged. */
export interface WellboreAlignment {
  $type: "WellboreAlignment";
  Frame: DataObjectReference;
  Axis?: AxisDefinition[];
  SectionAzimuth?: DataObjectReference;
}

/** Append/streaming metadata for a growing representation, enabling ETP Protocol 6 (GrowingObject) and 21/22 (Channel) clients to discover the active index range and subscribe to incremental change. */
export interface GrowingObject {
  $type: "GrowingObject";
  IndexKind: ChannelIndexKind;
  StartIndex?: number;
  EndIndex?: number;
  IsActive?: boolean;
  LastAppend?: string;
  IndexUom?: string;
  StartDateTime?: string;
  EndDateTime?: string;
}

/** One axis of a `PointLattice` (RESQML 2.2 Point3dLatticeDimension / 2.0.1 Point3dOffset): the unit step `Direction` in the CRS and the per-step `Spacing` lengths along it (a 1-D array: constant / lattice encoding for a regular axis, external or inline for an irregular one; step count = node count along the axis - 1). */
export interface LatticeAxis {
  $type: "LatticeAxis";
  Direction: Point3d;
  Spacing: DataArrayPart;
}

/** Implicit regular point geometry (RESQML 2.x Point3dLatticeArray): an `Origin` and one `Axis` per lattice dimension, slowest-varying first. A node's position is Origin + sum over axes of (cumulative Spacing up to its index) x Direction. The 3.0.0 home of the regular Grid2d / Grid3d / seismic-lattice geometry that 2.x expressed as a point-lattice array, so a regular geometry still needs no bulk file. */
export interface PointLattice {
  $type: "PointLattice";
  Origin: Point3d;
  Axis?: LatticeAxis[];
  AllAxesOrthogonal?: boolean;
}

/** One point in the owning representation's `Crs` (RESQML 2.x Point3d): the three ordinates in CRS axis order. Scalar metadata point only (tie-ins, datum locations); bulk point sets are `GeometryProperty` arrays. */
export interface Point3d {
  $type: "Point3d";
  Coordinate1: number;
  Coordinate2: number;
  Coordinate3: number;
}

/** Axis-aligned bounding box of a representation, enabling spatial (bbox) pre-filtering of discovery/range reads without opening the bulk geometry. */
export interface SpatialEnvelope {
  $type: "SpatialEnvelope";
  MinX: number;
  MinY: number;
  MaxX: number;
  MaxY: number;
  MinZ?: number;
  MaxZ?: number;
  Crs?: DataObjectReference;
}

/** Optional structured (IJK) addressing on the single Grid3d. Present iff the grid is corner-point/IJK; absent for a purely unstructured grid. Carries the column/layer dimensions and the truncation flag that the removed IjkGrid / TruncatedIjkGrid subclasses used to encode. */
export interface IjkOption {
  $type: "IjkOption";
  Ni: number;
  Nj: number;
  Nk: number;
  IsTruncated?: boolean;
  ColumnShape?: ColumnShape;
  PillarShape?: PillarShape;
  KDirection?: KDirection;
  IsRightHanded?: boolean;
  IsRadial?: boolean;
  IsRadialComplete?: boolean;
  PillarCount?: number;
  ColumnCount?: number;
  KGapCount?: number;
  SplitPillarCount?: number;
  SplitCoordinateLineCount?: number;
  SplitNodeCount?: number;
  NodeIsColocatedInKDirection?: boolean;
  NodeIsColocatedOnKEdge?: boolean;
}

/** Explicit, queryable property facet replacing title-only or collection-only conventions for scenario/statistic/sensitivity/correlation semantics. A facet of Kind `geology` opens the geologic chapter: Role names the classification the value is conditioned on (a facies code, a lithology, an environment, a sequence-stratigraphic unit), Geology spells it out, GeologicReference points at the governing feature / legend table. */
export interface PropertyFacet {
  $type: "PropertyFacet";
  Role?: string;
  Kind?: PropertyFacetKind;
  StatisticRole?: StatisticRole;
  RegionRole?: RegionRole;
  GeologicRole?: GeologicRole;
  CorrelationGroup?: string;
  SensitivityRole?: SensitivityRole;
  Distribution?: Distribution;
  Geology?: GeologicDescription;
  GeologicReference?: DataObjectReference;
}

/** One named numeric parameter of an uncertainty distribution definition. */
export interface DistributionParameter {
  $type: "DistributionParameter";
  Name: string;
  Value: number;
  Uom?: string;
}

/** One cumulative-probability point of a distribution (a governed statistic facet carried as data rather than a fixed enum). Generalises the StatisticRole p10/p50/p90 facets to any probability so asymmetric bands round-trip losslessly (e.g. Pozo mdP05/mdP95, P50, or P16/P84 for a 68% interval). */
export interface DistributionPercentile {
  $type: "DistributionPercentile";
  Probability: number;
  Value: number;
  Uom?: string;
}

/** Structured uncertainty-distribution definition attached to a typed activity parameter, a facet, a table column or a positional-uncertainty axis. Generic by design: Family + named Parameters + optional Mode + explicit Percentile points + asymmetric Lower/Upper support bounds cover symmetric, skewed, bounded and discrete uncertainties without per-use-case fields. Non-parametric distributions carry their data as ordinary array parts (`Values` / `Weights` / `CumulativeProbability`, inline for a few hundred elements, external for an ensemble): `empirical` = a sample set (Values = the samples, optional per-sample Weights, optional ECDF), `histogram` = binned (Values = N+1 bin edges, Weights = N counts or densities). Percentile points may summarise either alongside. */
export interface Distribution {
  $type: "Distribution";
  Family: DistributionFamily;
  Parameter?: DistributionParameter[];
  Mode?: number;
  Percentile?: DistributionPercentile[];
  LowerBound?: number;
  UpperBound?: number;
  Uom?: string;
  Values?: DataArrayPart;
  Weights?: DataArrayPart;
  CumulativeProbability?: DataArrayPart;
}

/** Positional uncertainty along one spatial axis, carried as a generic Distribution. One component per Domain lets a location express a directional, asymmetric band (e.g. independent MD and TVD depth uncertainty) or - with a single 'radial' component - the former isotropic confidence sphere. */
export interface UncertaintyComponent {
  $type: "UncertaintyComponent";
  Domain: UncertaintyDomain;
  Distribution: Distribution;
  ConfidenceInterval?: number;
}

/** Positional (location) uncertainty of a point / node / marker, expressed as one or more per-axis uncertainty distributions (ex-OSDU AbstractLocationUncertainty). Replaces the former single isotropic Radius3D sphere: an isotropic case is now a single component with Domain='radial', while a directional depth band is separate 'measured depth' and 'true vertical depth' components. Reuses Distribution so asymmetric bands, percentiles and confidence intervals round-trip losslessly. */
export interface PositionUncertainty {
  $type: "PositionUncertainty";
  Component?: UncertaintyComponent[];
}

/** Structured dependency between two uncertain inputs of an ensemble/design (correlation / shared risk). Quantifies what the free-text PropertyFacet.CorrelationGroup tag can only name. */
export interface ParameterCorrelation {
  $type: "ParameterCorrelation";
  FirstParameter: string;
  SecondParameter: string;
  CorrelationCoefficient: number;
  Method?: CorrelationMethod;
}

/** One rank level of a stratigraphic `ModelInterpretation` (Kind = stratigraphic): the rank's identity, position and unit kind. Which units sit at the rank is NOT repeated here - every `UnitReading` row of the ModelInterpretation states its `RankIndex`, so the rank's ordered unit list is the ModelInterpretation's `Unit` rows with that RankIndex, in order (one home for membership). Projects onto the official OSDU StratigraphicColumnRankInterpretation (osdu:wks:work-product-component--StratigraphicColumnRankInterpretation:1.3.0); RankKind projects onto the official reference-data StratigraphicColumnRankUnitType. The rank is a nested complex of its ModelInterpretation but carries its own `Uuid` so interval sets, occurrence organizations and the 2.x<->3.0.0 bridge can address an individual rank by reference (an *identified complex*: addressed by a `RowReference` naming the owning ModelInterpretation and this Uuid, never by a bare DOR - rows are not data objects; `resqml_common.refcheck` RI-1 resolves the row through its owner). The interpretation Domain is the ModelInterpretation's. */
export interface StratigraphicRank {
  $type: "StratigraphicRank";
  Uuid: string;
  RankIndex: number;
  Name?: string;
  RankKind?: StratigraphicRankKind;
  StratigraphicRole?: StratigraphicRole[];
}

/** Reference to an *identified row* - a `Uuid`-bearing complex nested in a data object (`StratigraphicRank`, the `*Reading` rows of a ModelInterpretation, `WellboreMarker`) - through the data object that owns it. `Owner` is an ordinary EML DataObjectReference and the only thing a store resolves (referential integrity, graph links, GetDataObjects); `RowUuid` selects the row inside it. Rows are not data objects, so a bare DataObjectReference never targets one: that would force every ETP store to keep a secondary row index, which breaks stateless, horizontally scaled stores. The reference is self-describing instead - any node resolves it by fetching `Owner` and matching `RowUuid`. The attribute that carries a RowReference declares the row class it admits in its `target` (RUM: `target` on a RowReference attribute lists identified complexes, `target` on a DataObjectReference attribute lists data-object classes). */
export interface RowReference {
  $type: "RowReference";
  Owner: DataObjectReference;
  RowUuid: string;
}

/** A vertical reference measurement (elevation/depth) against a named vertical reference (KB, MSL, ground level ...). Mirrors the OSDU VerticalMeasurement / SeismicReferenceElevation structure so well datums survive the RESQML<->OSDU bridge rather than being flattened to a single number. */
export interface VerticalMeasurement {
  $type: "VerticalMeasurement";
  Measurement?: number;
  Uom?: string;
  VerticalReference?: string;
  Path?: VerticalMeasurementPath;
  Source?: string;
  Crs?: DataObjectReference;
}

/** Per-curve log header a well-log channel carries beyond its bulk array and UoM, so a LAS (~Curve / ~Parameter), DLIS (Channel / Parameter set) or OSDU WellLog `Curves[]` entry round-trips without flattening its provenance to free text. Generic: carried optionally by ANY `AbstractProperty` via `LogMetadata`; non-log properties simply leave it null. */
export interface LogCurveMetadata {
  $type: "LogCurveMetadata";
  NullValue?: number;
  LongName?: string;
  ApiCode?: string;
  ServiceCompany?: string;
  LoggingToolKind?: string;
  RunNumber?: string;
  TopIndex?: Measure;
  BaseIndex?: Measure;
  PassNumber?: string;
  LoggingMethod?: LoggingMethod;
  SensorOffset?: Measure;
}

/** 2.2 merge target of 201 Genetic/Tectonic/Fluid/Geobody boundary features. */
export interface BoundaryFeature {
  $type: "BoundaryFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
}

/** A wellbore. RESQML owns only the subsurface tie; the operational wellbore is a WITSML object, referenced via the cross-standard interface (OSDU master-data--Wellbore). */
export interface Wellbore {
  $type: "Wellbore";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  WitsmlWellbore?: DataObjectReference;
  WitsmlWell?: DataObjectReference;
  UniqueIdentifier?: string;
  Operator?: string;
  SpudDate?: string;
  Datum?: VerticalMeasurement;
  Status?: WellStatus;
  OpeningState?: WellboreOpeningState;
  ActivityPhase?: WellActivityPhase;
  IsDrilled?: boolean;
}

/** seismic acquisition lattice with acquisition metadata. The inline/crossline labelling (first label, label increment, count per axis) is the 2.0.1 flat form - the SEG-Y / IOGP P6 idiom - and is the source of the OSDU SeismicBinGrid P6 origin/increment fields and the SeismicHorizon Inline/Crossline Min/Max range. */
export interface SeismicLatticeFeature {
  $type: "SeismicLatticeFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  FirstInlineIndex?: number;
  InlineIndexIncrement?: number;
  InlineCount?: number;
  FirstCrosslineIndex?: number;
  CrosslineIndexIncrement?: number;
  CrosslineCount?: number;
  InlineLabels?: DataArrayPart;
  CrosslineLabels?: DataArrayPart;
  IsPartOf?: DataObjectReference;
  AcquisitionMethod?: SeismicAcquisitionMethod;
  CoveragePercent?: number;
  SurveyReference?: DataObjectReference;
  AcquisitionDate?: string;
}

/** One coherent, versioned SET OF READINGS of a model's features - the single interpretation object of 3.0.0 (replaces the 2.x per-feature *Interpretation objects, the *OrganizationInterpretation objects and StratigraphicColumn). `Kind` says which organization it is (structural | stratigraphic | stratigraphic-occurrence | rock-fluid | earth-model) and selects the OSDU work-product-component it projects to; the typed row lists (`Fault`, `Boundary`, `Unit`, `Member`) hold one reading per feature, each row keeping the 2.x interpretation uuid. A feature is read AT MOST ONCE per ModelInterpretation (transitively through `SubInterpretation`); competing readings are different ModelInterpretations. Representations and properties situate themselves with `Context` -> this ModelInterpretation and resolve their reading as (Context, Feature) - no reading is ever referenced or copied. Which attributes a Kind may use is one data-driven table (rule IC09 `params.kinds`): a structural organization has faults, frontiers and a tectonic setting, a stratigraphic one has ranks and ordered units, an occurrence names the rank it occurs from, an earth model only composes sub-interpretations; composition (`SubInterpretation`) itself is open to every Kind - the same class, never a free-for-all. */
export interface ModelInterpretation {
  $type: "ModelInterpretation";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  OlderPossibleAge?: Measure;
  YoungerPossibleAge?: Measure;
  MeanPossibleAge?: Measure;
  ChronoTop?: DataObjectReference;
  ChronoBottom?: DataObjectReference;
  Kind: ModelKind;
  Feature?: DataObjectReference;
  Domain?: InterpretationDomain;
  OrderingCriteria?: OrderingCriteria;
  TectonicSetting?: string;
  Fault?: FaultReading[];
  Boundary?: BoundaryReading[];
  Unit?: UnitReading[];
  Rank?: StratigraphicRank[];
  Member?: FeatureReading[];
  Contact?: BinaryContact[];
  TopFrontier?: DataObjectReference[];
  BottomFrontier?: DataObjectReference[];
  SideFrontier?: DataObjectReference[];
  SubInterpretation?: DataObjectReference[];
  OccurrenceOf?: RowReference;
}

/** One reading of a fault / fracture inside a ModelInterpretation (RESQML 2.x FaultInterpretation). The seal reading, geometry summary and throw sense of THIS interpretation; the fault's identity and kind are on its TectonicBoundaryFeature. */
export interface FaultReading {
  $type: "FaultReading";
  OlderPossibleAge?: Measure;
  YoungerPossibleAge?: Measure;
  MeanPossibleAge?: Measure;
  ChronoTop?: DataObjectReference;
  ChronoBottom?: DataObjectReference;
  Uuid: string;
  Feature: DataObjectReference;
  IsListric?: boolean;
  IsSealed?: boolean;
  SealState?: SealState;
  TransmissibilityMultiplier?: number;
  SealMechanism?: string;
  ThrowKind?: ThrowKind[];
  MaximumThrow?: Measure;
  MaximumStrikeSlip?: Measure;
  FaultLength?: Measure;
  SurfaceArea?: Measure;
  RepresentativeDipAngle?: Measure;
  RepresentativeDipDirection?: Measure;
  DipDirectionNorthReference?: NorthReferenceKind;
}

/** One reading of a genetic boundary (horizon / geobody boundary) or fluid contact inside a ModelInterpretation (RESQML 2.x Horizon / GeobodyBoundary / FluidBoundaryInterpretation, plus the rank of 2.x BoundaryFeatureInterpretationPlusItsRank). The boundary's identity, genetic kind and contact kind are facts on its feature. */
export interface BoundaryReading {
  $type: "BoundaryReading";
  OlderPossibleAge?: Measure;
  YoungerPossibleAge?: Measure;
  MeanPossibleAge?: Measure;
  ChronoTop?: DataObjectReference;
  ChronoBottom?: DataObjectReference;
  Uuid: string;
  Feature: DataObjectReference;
  RankIndex?: number;
  BoundaryRelation?: BoundaryRelation[];
  SequenceSurface?: SequenceSurfaceKind;
  IsConformableAbove?: boolean;
  IsConformableBelow?: boolean;
  StratigraphicRole?: StratigraphicRole[];
  SurfaceArea?: Measure;
}

/** One reading of a geologic unit - stratigraphic unit, rock-fluid unit or geobody - inside a ModelInterpretation (RESQML 2.x StratigraphicUnit / RockFluidUnit / GeobodyInterpretation). Rock description, deposition and thickness as read HERE; the unit's identity, phase and geobody kind are facts on its feature. */
export interface UnitReading {
  $type: "UnitReading";
  OlderPossibleAge?: Measure;
  YoungerPossibleAge?: Measure;
  MeanPossibleAge?: Measure;
  ChronoTop?: DataObjectReference;
  ChronoBottom?: DataObjectReference;
  DepositionalEnvironment?: DepositionalEnvironment;
  DepositionalSubEnvironment?: DepositionalSubEnvironment;
  DepositionalSystemType?: DepositionalSystemType;
  Uuid: string;
  Feature: DataObjectReference;
  RankIndex?: number;
  MinimumThickness?: Measure;
  MaximumThickness?: Measure;
  DepositionMode?: DepositionMode;
  DepositionModeSource?: DataObjectReference;
  DepositionGeometry?: Shape3d;
  DepositionalFacies?: string;
  MaterialEmplacement?: MaterialEmplacement;
  Lithology?: LithologyDescription;
  StratigraphicRole?: StratigraphicRole[];
  TopBoundary?: DataObjectReference;
  BaseBoundary?: DataObjectReference;
}

/** One reading of a feature that has no typed row - wellbore, cultural or generic feature, or a member of an earth model (RESQML 2.x WellboreInterpretation / GenericFeatureInterpretation). Carries only the shared reading fields. */
export interface FeatureReading {
  $type: "FeatureReading";
  OlderPossibleAge?: Measure;
  YoungerPossibleAge?: Measure;
  MeanPossibleAge?: Measure;
  ChronoTop?: DataObjectReference;
  ChronoBottom?: DataObjectReference;
  Uuid: string;
  Feature: DataObjectReference;
}

/** One side of a binary contact: the feature plus the side/mode qualifiers (RESQML 2.2 ContactElement). */
export interface ContactElement {
  $type: "ContactElement";
  Feature: DataObjectReference;
  Qualifier?: ContactSide;
  SecondaryQualifier?: ContactMode;
}

/** Subject <verb> DirectObject contact relationship between two members of an organization (RESQML 2.2 BinaryContactInterpretationPart). */
export interface BinaryContact {
  $type: "BinaryContact";
  Index?: number;
  Subject: ContactElement;
  Verb: ContactVerb;
  DirectObject: ContactElement;
  PartOf?: DataObjectReference;
}

/** A surface made of one or more triangle patches. */
export interface TriangulatedSet {
  $type: "TriangulatedSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  SurfaceRole?: SurfaceRole;
  PatchCount: number;
  Boundaries?: PatchBoundary[];
}

/** wellbore frame with depth summary for metadata-only discovery. */
export interface WellboreFrame {
  $type: "WellboreFrame";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  VerticalReference?: VerticalMeasurement;
  Trajectory?: DataObjectReference;
  StratigraphicInterpretation?: DataObjectReference;
  RockFluidInterpretation?: DataObjectReference;
  WitsmlLog?: DataObjectReference;
  TvdDatum?: number;
  TvdReference?: DataObjectReference;
  TvdCrs?: DataObjectReference;
  NodeCount: number;
  MinMd?: Measure;
  MaxMd?: Measure;
  SamplingInterval?: Measure;
  IndexKind?: ChannelIndexKind;
  ReferenceChannel?: DataObjectReference;
  GrowingObject?: GrowingObject;
  TimeCrs?: DataObjectReference;
  SeismicReferenceDatum?: number;
  WeatheringVelocity?: number;
  CorrectionAverageVelocity?: number;
  CorrectionTimeShift?: number;
  SecondaryIndexChannel?: DataObjectReference[];
}

/** Wellbore trajectory geometry. The authoritative survey/trajectory is a WITSML object; RESQML carries the geometry used by the geomodel and links back to WITSML. */
export interface WellboreTrajectory {
  $type: "WellboreTrajectory";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  VerticalReference?: VerticalMeasurement;
  WitsmlTrajectory?: DataObjectReference;
  MdDatum?: DataObjectReference;
  MdDomain?: MdDomain;
  AzimuthReference?: NorthReferenceKind;
  SurveyType?: string;
  TrajectoryType?: WellboreTrajectoryType;
  KnotCount?: number;
  DeviationSurvey?: DataObjectReference;
  MdIntervalComment?: string;
  LineKindIndex?: number;
  ParentTrajectory?: DataObjectReference;
  KickoffMd?: Measure;
  ParentMd?: Measure;
  StartMd?: Measure;
  FinishMd?: Measure;
}

/** Floating-point property with a unit of measure. */
export interface ContinuousProperty {
  $type: "ContinuousProperty";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Count: number;
  IndexableElement: IndexableElement;
  SupportingRepresentation: DataObjectReference;
  Context?: DataObjectReference[];
  PropertyKind?: DataObjectReference;
  Mnemonic?: string;
  LogMetadata?: LogCurveMetadata;
  RealizationIndex?: number;
  Facet?: PropertyFacet[];
  GeologicTime?: string;
  GeologicYearOffset?: number;
  UseInterval?: boolean;
  LabelPerComponent?: string[];
  LocalCrs?: DataObjectReference;
  TimeStep?: TimeIndex;
  ArrayParts?: DataArrayPart[];
  PatchIndex?: number;
  ReferencedElement?: IndexableElement;
  ReferencedRepresentation?: DataObjectReference;
  ArrayRole?: string;
  AxisDefinition?: AxisDefinition[];
  Uom: string;
  Statistics?: FloatingPointArrayStatistics;
}

/** one SCAL (Kr/Pc) function within a set. */
export interface SaturationFunction {
  $type: "SaturationFunction";
  FunctionKind: SaturationFunctionKind;
  Process?: SaturationProcess;
  WettingPhase: FluidPhase;
  NonWettingPhase: FluidPhase;
  Table: DataObjectReference;
}

/** a set of SCAL functions (relative permeability / capillary pressure). */
export interface SaturationFunctionSet {
  $type: "SaturationFunctionSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Function?: SaturationFunction[];
  FluidCharacterization?: DataObjectReference;
}

/** An uncertain numeric activity parameter: the EML 2.3 `AbstractActivityParameter` contract (Title, Index, Selection, IsUncertain, Key) plus a structured uncertainty distribution for ensemble / design-matrix workflows (uncertainty-ranking guidance: a distribution for every input). */
export interface UncertainQuantityParameter {
  $type: "UncertainQuantityParameter";
  Title: string;
  Index?: number;
  Selection?: string;
  IsUncertain: boolean;
  Key?: AbstractParameterKey[];
  Distribution: Distribution;
  Uom?: string;
}

/** A recorded activity (interpretation run, simulation, conditioning job) that produced or revised data objects: the EML 2.3 `Activity` (ActivityDescriptor -> ActivityTemplate, Parent, typed Parameter) used verbatim, plus the PROV-O lineage edges that resolve `Provenance.WasGeneratedBy` and anchor lineage in the knowledge graph. */
export interface ProvenanceActivity {
  $type: "ProvenanceActivity";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Parent?: DataObjectReference;
  ActivityDescriptor: DataObjectReference;
  Parameter?: AbstractActivityParameter[];
  StartTime?: string;
  EndTime?: string;
  WasAssociatedWith?: string[];
  Used?: DataObjectReference[];
  Generated?: DataObjectReference[];
  Correlation?: ParameterCorrelation[];
}

/** A boundary of genetic (depositional) origin - horizon or geobody boundary. Its readings (age, boundary relation, sequence-stratigraphic role, conformity) are `BoundaryReading` rows of the ModelInterpretations that read it. */
export interface GeneticBoundaryFeature {
  $type: "GeneticBoundaryFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  GeneticKind?: GeneticBoundaryKind;
}

/** A boundary of tectonic origin - fault or fracture. Its readings (seal state, throw, geometry summary) are `FaultReading` rows of the ModelInterpretations that read it. */
export interface TectonicBoundaryFeature {
  $type: "TectonicBoundaryFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  TectonicKind?: TectonicBoundaryKind;
}

/** A fluid contact (gas-oil, oil-water, gas-water, free water level). */
export interface FluidBoundaryFeature {
  $type: "FluidBoundaryFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  FluidContact: FluidContact;
}

/** A 3D geological body (channel, reef, intrusion, salt) - a geologic unit, as GeobodyInterpretation specialises GeologicUnitInterpretation in RESQML 2.x. Its readings (shape, lithology, deposition) are `UnitReading` rows. */
export interface GeobodyFeature {
  $type: "GeobodyFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  GeobodyKind?: string;
}

/** A volume of rock of distinct geologic character - the geologic specialisation of `RockVolumeFeature` (so every unit, geobody and rock-fluid unit is one rock-volume family). Its rock description, emplacement and deposition are readings (`UnitReading` rows of a ModelInterpretation), not facts of the feature. */
export interface GeologicUnitFeature {
  $type: "GeologicUnitFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
}

/** A geologic unit defined by stratigraphy (chrono / litho / bio). Its position in a column (rank, order), age, thickness and deposition are `UnitReading` rows of the stratigraphic ModelInterpretation(s) that read it - one unit may sit in several columns. */
export interface StratigraphicUnitFeature {
  $type: "StratigraphicUnitFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
}

/** A rock volume characterised by its fluid content (reservoir/seal phase region) - a geologic unit, as RockFluidUnitInterpretation specialises GeologicUnitInterpretation in RESQML 2.x. */
export interface RockFluidUnitFeature {
  $type: "RockFluidUnitFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  Phase?: RockFluidPhase;
}

/** A 2D seismic line acquisition feature. */
export interface SeismicLineFeature {
  $type: "SeismicLineFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  AcquisitionMethod?: SeismicAcquisitionMethod;
  TraceCount?: number;
  IsPartOf?: DataObjectReference;
  ShotPointLine?: DataObjectReference;
  TraceLabels?: DataArrayPart;
  NearestShotPointIndices?: DataArrayPart;
}

/** The single 3-D cell grid (pairs with the 2-D surface grid `Grid2d`). A fully unstructured grid defined by explicit cells/faces/nodes; a structured (corner-point/IJK) grid is just an unstructured grid that additionally advertises IJK addressing via the optional `Ijk` option. Replaces the removed AbstractGridRepresentation / IjkGridRepresentation / TruncatedIjkGridRepresentation / column-layer spine. */
export interface Grid3d {
  $type: "Grid3d";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  CellCount?: number;
  NodeCount: number;
  FaceCount: number;
  Ijk?: IjkOption;
  CellShape?: CellShape;
  ParentGrid?: DataObjectReference;
  ParentWindow?: ParentWindow;
  StratigraphicInterpretation?: DataObjectReference;
  RockFluidInterpretation?: DataObjectReference;
  OriginalGrid?: DataObjectReference[];
  TruncationCellCount?: number;
  TruncationFaceCount?: number;
  TruncationNodeCount?: number;
  WellboreAlignment?: WellboreAlignment;
}

/** Refinement/coarsening of ONE axis of a child grid against its parent (RESQML 2.2 Regrid): the parent index the window starts at and, per interval, how many parent cells map onto how many child cells. */
export interface Regrid {
  $type: "Regrid";
  InitialIndexOnParentGrid: number;
  IntervalCount?: number;
  ParentCountPerInterval?: DataArrayPart;
  ChildCountPerInterval?: DataArrayPart;
  ChildCellWeights?: DataArrayPart;
}

/** Local-grid-refinement window of a child Grid3d onto its ParentGrid (RESQML 2.2 AbstractParentWindow family folded onto one complex). An IJK child carries IRegrid/JRegrid/KRegrid; a column-layer child carries KRegrid plus the `parent_column_index` array role; a fully unstructured child carries the `parent_cell_index` role. Bulk per-cell arrays (omitted parent cells, overlap volumes) are array-profile roles on the child grid. */
export interface ParentWindow {
  $type: "ParentWindow";
  IRegrid?: Regrid;
  JRegrid?: Regrid;
  KRegrid?: Regrid;
  CellOverlapCount?: number;
  OverlapVolumeUom?: string;
}

/** Boundary rings of one patch of a surface (RESQML 2.2 PatchBoundaries): the outer ring and inner rings (holes), each a polyline representation. */
export interface PatchBoundary {
  $type: "PatchBoundary";
  ReferencedPatch: number;
  OuterRing?: DataObjectReference;
  InnerRing?: DataObjectReference[];
}

/** A regular 2D (lattice) grid representing a surface - e.g. a depth/time map. */
export interface Grid2d {
  $type: "Grid2d";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  SurfaceRole?: SurfaceRole;
  FastAxisCount: number;
  SlowAxisCount: number;
  Boundaries?: PatchBoundary[];
  WellboreAlignment?: WellboreAlignment;
}

/** A set of points (scattered data, control points). */
export interface PointSet {
  $type: "PointSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  NodeCount: number;
}

/** A set of polylines (fault sticks, contour sets). */
export interface PolylineSet {
  $type: "PolylineSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  PatchCount: number;
  ClosedPolylines?: boolean;
  LineRole?: LineRole;
  LineCount?: number;
  StreamlineFlux?: StreamlineFlux;
  StreamlineTimeStep?: TimeIndex;
  StreamlineWellbore?: DataObjectReference[];
  Grid?: DataObjectReference[];
}

/** A single polyline (a well path section, a contour). */
export interface Polyline {
  $type: "Polyline";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  NodeCount: number;
  IsClosed?: boolean;
  LineRole?: LineRole;
}

/** A representation derived by selecting indexable elements of a supporting representation. */
export interface SubRepresentation {
  $type: "SubRepresentation";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  ElementCount: number;
  SupportingRepresentation: DataObjectReference;
  IndexableElement?: IndexableElement;
}

/** Connections (faces) between cells of one or more grids - fault transmissibility carriers. */
export interface GridConnectionSet {
  $type: "GridConnectionSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  ConnectionCount: number;
  Grid?: DataObjectReference[];
  ConnectionFeature?: DataObjectReference[];
}

/** A set grouping other representations (e.g. a surface framework's patches). */
export interface RepresentationSet {
  $type: "RepresentationSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  Representation?: DataObjectReference[];
  IsHomogeneous?: boolean;
  Activation?: Activation;
}

/** A frame of markers (pick depths) along a wellbore. */
export interface WellboreMarkerFrame {
  $type: "WellboreMarkerFrame";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  VerticalReference?: VerticalMeasurement;
  Trajectory?: DataObjectReference;
  StratigraphicInterpretation?: DataObjectReference;
  RockFluidInterpretation?: DataObjectReference;
  WitsmlLog?: DataObjectReference;
  TvdDatum?: number;
  TvdReference?: DataObjectReference;
  TvdCrs?: DataObjectReference;
  NodeCount: number;
  Marker?: DataObjectReference[];
  MarkerEntry?: WellboreMarker[];
  TimeSeries?: DataObjectReference;
}

/** A single marker (formation pick) along a wellbore frame: a named pick at a measured depth, optionally tied to a boundary feature and/or geologic unit. Mirrors the OSDU WellboreMarkerSet Markers[] entries so pick names/depths survive the bridge without a separate property array; every element name is the OSDU Markers[] property name (minus the `Marker` prefix where OSDU carries one) - no RESQML-only element is introduced except the RESQML 2.x ports (BoundaryFeature, GeologicUnit, BoundaryKind, FluidContact, Qualifier, WitsmlMarker, PositionUncertainty, AzimuthReference). The reading a pick realises is resolved as (frame `Context` ModelInterpretation, BoundaryFeature) - never referenced here. An *identified complex*: its `Uuid` lets a `RowReference` (WellboreInterval.StartMarker / StopMarker, MarkerBoundary.Marker) address an individual pick through the owning WellboreMarkerFrame; a pick is never a bare DOR target (rows are not data objects). Depths: MeasuredDepth is along-hole from the frame's VerticalReference; SubSeaVerticalDepth is TVD below mean sea level (OSDU MarkerSubSeaVerticalDepth) and therefore datum-free. */
export interface WellboreMarker {
  $type: "WellboreMarker";
  Uuid: string;
  Name: string;
  MeasuredDepth?: Measure;
  SubSeaVerticalDepth?: Measure;
  Date?: string;
  Interpreter?: string;
  ObservationNumber?: number;
  Missing?: string;
  SurfaceDipAngle?: Measure;
  SurfaceDipAzimuth?: Measure;
  AzimuthReference?: NorthReferenceKind;
  BoundaryFeature?: DataObjectReference;
  GeologicUnit?: DataObjectReference;
  WitsmlMarker?: DataObjectReference;
  Kind?: MarkerKind;
  FluidMarker?: FluidMarker;
  BiostratigraphicEvent?: BiostratigraphicEvent;
  BiostratigraphicDiscipline?: string;
  BoundaryKind?: BoundaryKind;
  FluidContact?: FluidContact;
  Qualifier?: BoundaryRelation;
  PositionUncertainty?: PositionUncertainty;
}

/** One boundary between two intervals of a WellboreIntervalSet (RESQML 2.2 MarkerBoundary): which pick realises it, in which marker frame, and the geologic / fluid semantics read at it. Pick-level descriptors (kind, fluid contact, qualifier, boundary feature) live on the referenced WellboreMarker; the boundary carries its own copy only when no Marker is referenced (RESQML 2.2 MarkerBoundary without MarkerSet) - when both are present they MUST agree. */
export interface MarkerBoundary {
  $type: "MarkerBoundary";
  Index?: number;
  MarkerSet?: DataObjectReference;
  BoundaryKind?: BoundaryKind;
  FluidContact?: FluidContact;
  FluidMarker?: FluidMarker;
  Qualifier?: BoundaryRelation;
  Marker?: RowReference;
  WitsmlMarker?: DataObjectReference;
  WitsmlMarkerSet?: DataObjectReference;
  BoundaryFeature?: DataObjectReference;
}

/** A wellbore blocked against grid cells (perforation/completion-to-cell mapping). */
export interface BlockedWellbore {
  $type: "BlockedWellbore";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  Trajectory?: DataObjectReference;
  StratigraphicInterpretation?: DataObjectReference;
  RockFluidInterpretation?: DataObjectReference;
  WitsmlLog?: DataObjectReference;
  TvdDatum?: number;
  TvdReference?: DataObjectReference;
  TvdCrs?: DataObjectReference;
  CellCount: number;
  Grid?: DataObjectReference[];
  IntervalCount?: number;
}

/** Raw deviation survey (MD/inclination/azimuth stations) for a wellbore. */
export interface DeviationSurvey {
  $type: "DeviationSurvey";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  VerticalReference?: VerticalMeasurement;
  StationCount: number;
  MdDatum?: DataObjectReference;
  IsFinal?: boolean;
  SurveyTool?: SurveyToolKind;
  AzimuthReference?: NorthReferenceKind;
  FirstStationLocation?: Point3d;
  StartMd?: Measure;
  FinishMd?: Measure;
  TimeStep?: TimeIndex;
  WitsmlDeviationSurvey?: DataObjectReference;
}

/** A watertight framework of surfaces (no gaps along shared edges). The structural ModelInterpretation it realises is its inherited `Context`. */
export interface SealedSurfaceFramework {
  $type: "SealedSurfaceFramework";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  Representation?: DataObjectReference[];
  IsHomogeneous?: boolean;
  Activation?: Activation;
  Contact?: FrameworkContact[];
  ContactIdentity?: ContactIdentity[];
}

/** The nodes of ONE member representation that lie on a framework contact (RESQML 2.2 ContactPatch). */
export interface ContactPatch {
  $type: "ContactPatch";
  RepresentationIndex: number;
  SupportingRepresentationNodes?: DataArrayPart;
}

/** One contact of a surface framework (RESQML 2.2 SealedContact / NonSealedContact). */
export interface FrameworkContact {
  $type: "FrameworkContact";
  Index?: number;
  IdentityKind?: IdentityKind;
  IdenticalNodeIndices?: DataArrayPart;
  Patch?: ContactPatch[];
  Geometry?: DataObjectReference;
}

/** A set of framework contacts declared identical (RESQML 2.2 ContactIdentity). */
export interface ContactIdentity {
  $type: "ContactIdentity";
  IdentityKind: IdentityKind;
  ContactIndices?: DataArrayPart;
  IdenticalNodeIndices?: DataArrayPart;
}

/** A surface framework without the sealed (watertight) guarantee. */
export interface NonSealedSurfaceFramework {
  $type: "NonSealedSurfaceFramework";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  Representation?: DataObjectReference[];
  IsHomogeneous?: boolean;
  Activation?: Activation;
  Contact?: FrameworkContact[];
}

/** A sealed framework partitioned into watertight volume regions (for volumetrics). */
export interface SealedVolumeFramework {
  $type: "SealedVolumeFramework";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  Representation?: DataObjectReference[];
  IsHomogeneous?: boolean;
  Activation?: Activation;
  Contact?: FrameworkContact[];
  ContactIdentity?: ContactIdentity[];
  VolumeRegionCount?: number;
  BasedOn?: DataObjectReference;
  Region?: VolumeRegion[];
}

/** A closed shell made of oriented patches of the BasedOn framework's surfaces (RESQML 2.2 VolumeShell). */
export interface VolumeShell {
  $type: "VolumeShell";
  RepresentationIndices?: DataArrayPart;
  PatchIndicesOfRepresentation?: DataArrayPart;
  SideIsPlus?: DataArrayPart;
}

/** One watertight volume region of a sealed volume framework (RESQML 2.2 VolumeRegion). */
export interface VolumeRegion {
  $type: "VolumeRegion";
  Index?: number;
  Represents?: DataObjectReference;
  ExternalShell: VolumeShell;
  InternalShell?: VolumeShell[];
}

/** A projected CRS identified by EPSG code TOGETHER with the EPSG coordinate transformation that takes its (legacy) geodetic datum to the target geographic datum - the OGC WKT2 BOUNDCRS / OSDU `BoundProjected:EPSG::<EpsgCode>_EPSG::<TransformationEpsgCode>` (persistable reference type `EBC`). Member of the EML 2.3 `ProjectedCrs.AbstractProjectedCrs` choice next to `ProjectedEpsgCrs`; use it instead of `ProjectedEpsgCrs` whenever the datum has more than one published transformation to WGS84 (rule IC19), e.g. ED50 / UTM 31N = `EpsgCode` 23031 + `TransformationEpsgCode` 1612 (ED50 to WGS 84 (23), North Sea, 1 m). A consumer that ignores the transformation still has the plain EPSG code; one that honours it converts to WGS84 deterministically and offline (any EPSG-backed library - PROJ, GeoTools, Apache SIS - resolves both codes). */
export interface ProjectedBoundEpsgCrs {
  $type: "ProjectedBoundEpsgCrs";
  EpsgCode: number;
  TransformationEpsgCode: number;
  TargetGeographicEpsgCode?: number;
}

/** Integer-valued property (facies codes, region ids). */
export interface DiscreteProperty {
  $type: "DiscreteProperty";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Count: number;
  IndexableElement: IndexableElement;
  SupportingRepresentation: DataObjectReference;
  Context?: DataObjectReference[];
  PropertyKind?: DataObjectReference;
  Mnemonic?: string;
  LogMetadata?: LogCurveMetadata;
  RealizationIndex?: number;
  Facet?: PropertyFacet[];
  GeologicTime?: string;
  GeologicYearOffset?: number;
  UseInterval?: boolean;
  LabelPerComponent?: string[];
  LocalCrs?: DataObjectReference;
  TimeStep?: TimeIndex;
  ArrayParts?: DataArrayPart[];
  PatchIndex?: number;
  ReferencedElement?: IndexableElement;
  ReferencedRepresentation?: DataObjectReference;
  ArrayRole?: string;
  AxisDefinition?: AxisDefinition[];
  NullValue?: number;
  Lookup?: DataObjectReference;
  Statistics?: IntegerArrayStatistics;
}

/** Integer codes resolved to labels through a lookup table. */
export interface CategoricalProperty {
  $type: "CategoricalProperty";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Count: number;
  IndexableElement: IndexableElement;
  SupportingRepresentation: DataObjectReference;
  Context?: DataObjectReference[];
  PropertyKind?: DataObjectReference;
  Mnemonic?: string;
  LogMetadata?: LogCurveMetadata;
  RealizationIndex?: number;
  Facet?: PropertyFacet[];
  GeologicTime?: string;
  GeologicYearOffset?: number;
  UseInterval?: boolean;
  LabelPerComponent?: string[];
  LocalCrs?: DataObjectReference;
  TimeStep?: TimeIndex;
  ArrayParts?: DataArrayPart[];
  PatchIndex?: number;
  ReferencedElement?: IndexableElement;
  ReferencedRepresentation?: DataObjectReference;
  ArrayRole?: string;
  AxisDefinition?: AxisDefinition[];
  Lookup: DataObjectReference;
  Statistics?: IntegerArrayStatistics;
}

/** Free-text property attached to indexable elements. */
export interface CommentProperty {
  $type: "CommentProperty";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Count: number;
  IndexableElement: IndexableElement;
  SupportingRepresentation: DataObjectReference;
  Context?: DataObjectReference[];
  PropertyKind?: DataObjectReference;
  Mnemonic?: string;
  LogMetadata?: LogCurveMetadata;
  RealizationIndex?: number;
  Facet?: PropertyFacet[];
  GeologicTime?: string;
  GeologicYearOffset?: number;
  UseInterval?: boolean;
  LabelPerComponent?: string[];
  LocalCrs?: DataObjectReference;
  TimeStep?: TimeIndex;
  ArrayParts?: DataArrayPart[];
  PatchIndex?: number;
  ReferencedElement?: IndexableElement;
  ReferencedRepresentation?: DataObjectReference;
  ArrayRole?: string;
  AxisDefinition?: AxisDefinition[];
  Language?: string;
  Statistics?: StringArrayStatistics;
}

/** Geometry as a property. The node (XYZ) geometry of its SupportingRepresentation, carried like any other property: the coordinate bulk lives in the inherited `ArrayParts` (DataArrayPart), with the same ETP sub-array reads, realization and versioning as other properties. A representation keeps only topology/counts + a default CRS + envelope; its geometry is this property (IndexableElement = nodes). Supersedes special-cased geometry arrays. Each geometry names the CRS its coordinates are expressed in through the inherited `LocalCrs` (D-55), falling back to the representation's `Crs` when absent - so one representation can carry geometries in several CRSs (depth and time domain, two projected frames) with the shared topology stated once. The ONE carrier of per-element POSITIONS (Point3d arrays) in 3.0.0, primary or not: the defining geometry (IsPrimaryGeometry = true), deformed / alternative-domain / time-stepped positions, additional grid points, pillar lines, supporting XY - all are GeometryProperty instances distinguished by `ArrayRole`, `IsPrimaryGeometry`, `LocalCrs` / `SeismicSupport` (D-54). Per-element 3-VECTORS that are not positions (tangents, normals, displacements) are a `ContinuousProperty` with `Count` = 3, `LabelPerComponent` and a `Uom` - a vector is a value, not a point. */
export interface GeometryProperty {
  $type: "GeometryProperty";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Count: number;
  IndexableElement: IndexableElement;
  SupportingRepresentation: DataObjectReference;
  Context?: DataObjectReference[];
  PropertyKind?: DataObjectReference;
  Mnemonic?: string;
  LogMetadata?: LogCurveMetadata;
  RealizationIndex?: number;
  Facet?: PropertyFacet[];
  GeologicTime?: string;
  GeologicYearOffset?: number;
  UseInterval?: boolean;
  LabelPerComponent?: string[];
  LocalCrs?: DataObjectReference;
  TimeStep?: TimeIndex;
  ArrayParts?: DataArrayPart[];
  PatchIndex?: number;
  ReferencedElement?: IndexableElement;
  ReferencedRepresentation?: DataObjectReference;
  ArrayRole?: string;
  AxisDefinition?: AxisDefinition[];
  Dimension?: number;
  IsPrimaryGeometry?: boolean;
  Lattice?: PointLattice;
  SupportingGeometry?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  PositionUncertainty?: PositionUncertainty;
}

/** A named grouping of properties (e.g. a time series or realization ensemble). */
export interface PropertySet {
  $type: "PropertySet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  TimeSetKind?: TimeSetKind;
  HasMultipleRealizations?: boolean;
  Property?: DataObjectReference[];
  ParentSet?: DataObjectReference[];
}

/** A volume of rock bounded by surfaces (RESQML RockVolumeFeature) - the root of the rock-volume feature family: `GeologicUnitFeature` and through it the stratigraphic-unit, geobody and rock-fluid-unit features extend it (2.2 kept them as siblings; 3.0.0 makes the family a class so the OSDU LocalRockVolumeFeature projection and the `MasterFeature` same-family rule read it off the hierarchy). Kindmap role rock-volume. */
export interface RockVolumeFeature {
  $type: "RockVolumeFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
}

/** The earth-model FEATURE (RESQML Model): the identity of a model as a thing that exists - what the ModelInterpretations interpreting it point at through `ModelInterpretation.Feature` (OSDU LocalModelFeature, the FeatureID of every *OrganizationInterpretation / EarthModelInterpretation). Pure identity: membership and ordering are the readings of its ModelInterpretations, never listed here (one home). */
export interface Model {
  $type: "Model";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
}

/** A cultural / man-made spatial feature (2.2 CulturalFeature) - licence blocks, boundaries, infrastructure. Projects to the generic OSDU feature kind (no specific OSDU kind yet). */
export interface CulturalFeature {
  $type: "CulturalFeature";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  MasterFeature?: DataObjectReference;
  DefaultRepresentation?: DataObjectReference;
  IsWellKnown?: boolean;
  Kind?: CulturalKind;
}

/** A set of intervals along a wellbore (2.2 WellboreIntervalSet) - e.g. completion, lithology or zonation intervals keyed to a wellbore frame. New in 2.2; catalogued in 3.0.0 so the interval metadata survives the bridge. */
export interface WellboreIntervalSet {
  $type: "WellboreIntervalSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Feature?: DataObjectReference;
  Context?: DataObjectReference[];
  Crs?: DataObjectReference;
  SeismicSupport?: DataObjectReference;
  SeismicPickingKind?: SeismicPickingKind;
  DefaultProperty?: DataObjectReference;
  SeismicHorizonKind?: SeismicHorizonKind;
  Envelope?: SpatialEnvelope;
  VerticalReference?: VerticalMeasurement;
  IntervalCount?: number;
  Interval?: WellboreInterval[];
  Boundary?: MarkerBoundary[];
  StratigraphicInterpretation?: DataObjectReference;
  Rank?: RowReference;
}

/** One interval in a WellboreIntervalSet: an MD span, optionally bounded by markers and tied to geologic unit feature(s), carrying its own rock description (lithology, grain size top/base + trend or curve, diagenesis) and depositional context (the DepositionalContext mixin). Mirrors the OSDU WellboreIntervalSet Intervals[] entries; the description fields are the M28 WellboreIntervalSet 2.0.0 proposal (osdu/proposed-m28). The unit readings the interval realises are resolved as (set `Context` / `StratigraphicInterpretation`, GeologicUnit) - no interpretation is referenced here. */
export interface WellboreInterval {
  $type: "WellboreInterval";
  DepositionalEnvironment?: DepositionalEnvironment;
  DepositionalSubEnvironment?: DepositionalSubEnvironment;
  DepositionalSystemType?: DepositionalSystemType;
  Name?: string;
  StartMd?: Measure;
  StopMd?: Measure;
  StartMarker?: RowReference;
  StopMarker?: RowReference;
  GeologicUnit?: DataObjectReference[];
  Lithology?: LithologyDescription;
}

/** Reusable ROCK description shared by GeologicUnitFeature / GeobodyFeature (unit level), WellboreInterval (interval level) and PropertyFacet.Geology (property level): WHAT the rock is (LithologyType + qualifier tags), its GRANULOMETRY (grain-size class at top and base + vertical trend for a description, or a GrainSizeFunction curve for measured data) and what happened to it AFTERWARDS (Diagenesis + the Cement.* qualifiers). WHERE it was deposited is the DepositionalContext mixin of the owning element, never repeated here. Every code is an official OSDU reference-data value or an M28-proposed addition to one, so the description projects 1:1 onto AbstractGeologicUnitInterpretation (LithologyTypeID, LithologyQualifierIDs) with the grain-size / diagenesis codes riding LithologyQualifierIDs. */
export interface LithologyDescription {
  $type: "LithologyDescription";
  LithologyType?: LithologyType;
  LithologyQualifier?: LithologyQualifier[];
  GrainSizeTop?: GrainSizeClass;
  GrainSizeBase?: GrainSizeClass;
  GrainSizeTrend?: GrainSizeTrend;
  GrainSizeFunction?: DataObjectReference;
  Diagenesis?: DiageneticProcess[];
}

/** Self-contained geologic chapter for an element that has no feature of its own to point at: depositional context (mixin) + rock description. Used by PropertyFacet.Geology; features and wellbore intervals carry the same two parts flat (DepositionalContext mixin + Lithology attribute) instead. */
export interface GeologicDescription {
  $type: "GeologicDescription";
  DepositionalEnvironment?: DepositionalEnvironment;
  DepositionalSubEnvironment?: DepositionalSubEnvironment;
  DepositionalSystemType?: DepositionalSystemType;
  Lithology?: LithologyDescription;
}

/** An RGBA colour (2.2 HsvColor, re-expressed in web/OSDU-native sRGB). Each channel is a normalised fraction in [0,1]; Alpha is opacity (1 = opaque). Title optionally names the colour (e.g. a lithology label carried from an SLD rule or legend). */
export interface Color {
  $type: "Color";
  Red: number;
  Green: number;
  Blue: number;
  Alpha?: number;
  Title?: string;
}

/** One stop of a colour map: the property value (Index) and the Colour shown at it. For a discrete map Index is an integer-valued code; for a continuous map Index is the scalar property value at which the Colour is placed (2.2 Continuous/DiscreteColorMapEntry). */
export interface ColorMapEntry {
  $type: "ColorMapEntry";
  Index: number;
  Color: Color;
}

/** A named colour map (2.2 Continuous/DiscreteColorMap) placing colours along a property's value range so a representation's property - or a categorical image such as a fetched WMS map - can be drawn consistently. `Kind` selects continuous interpolation (scalar fields, DEM/z) vs discrete lookup (categorical codes, e.g. lithology). */
export interface ColorMap {
  $type: "ColorMap";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Kind: ColorMapKind;
  InterpolationDomain?: ColorInterpolationDomain;
  InterpolationMethod?: ColorInterpolationMethod;
  NullColor?: Color;
  AboveMaxColor?: Color;
  BelowMinColor?: Color;
  Entry?: ColorMapEntry[];
}

/** Display / graphical information (2.2 GraphicalInformationSet) - binds a colour map and display settings to the data object(s) it decorates so colour/z interpretation travels with the model (a property, a surface, or a categorical image such as a fetched WMS map) instead of being re-invented per viewer. New in 2.2; now carries the full 2.2 ColorInformation payload rather than only cataloguing the object. */
export interface DisplayInformationSet {
  $type: "DisplayInformationSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  TargetObject?: DataObjectReference[];
  ColorMap?: DataObjectReference;
  MinValue?: number;
  MaxValue?: number;
  UseLogarithmicMapping?: boolean;
  UseReverseMapping?: boolean;
  ValueVectorIndex?: number;
  Opacity?: number;
}

/** Facet of a table column (eml23 PropertyKindFacet): the facet dimension and its value. The richer resqml PropertyFacet is the property-side equivalent. */
export interface ColumnFacet {
  $type: "ColumnFacet";
  Kind: PropertyFacetKind;
  Facet: string;
}

/** One column of a Table (eml23 AbstractColumn/ColumnBasedTableColumn). A key (argument) or value column; bulk values ride the inherited DataArrayPart machinery (same HDF5/Parquet/Zarr + ETP Protocol 9 sub-array reads as properties), so a table costs no per-cell storage. Length of every column's array equals the table's row count. */
export interface TableColumn {
  $type: "TableColumn";
  Title?: string;
  Description?: string;
  Aliases?: ObjectAlias[];
  PropertyKind?: DataObjectReference;
  Uom?: string;
  ArrayParts?: DataArrayPart[];
  Distribution?: Distribution;
  Facet?: ColumnFacet[];
  ValueCountPerRow?: number;
}

/** An array-backed, column-oriented table (eml23 ColumnBasedTable; OSDU ColumnBasedTable). The RESQML-native, queryable catalog form for relperm/SCAL (Kr/Pc vs saturation), PVT, region lookups and volumetrics - subsuming the former single-column String/Double lookup objects (a lookup is a two-column Table). Key (argument) columns index the rows; value columns carry the dependent variables. All columns share one row count; bulk values live in the inherited DataArrayPart path so the table is ETP-streamable, realization-aware and versioned like any property. */
export interface Table {
  $type: "Table";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  TableType?: TableType;
  KeyColumn?: TableColumn[];
  Column?: TableColumn[];
}

/** Identifies the backing RESOURCE that an external/jagged array materialises from (generalises the EML EpcExternalPartReference / HdfProxy). Deliberately format- and transport-agnostic for the reservoir DDMS: not only the classic OLC EPC+HDF5 external part, but also EPCA archives, cloud-native Zarr stores, Parquet, OSDU dataset records and ETP data-objects in an RDDMS dataspace. Carries the locator (Uri), the container Kind, MIME and integrity (Checksum/SizeInBytes) so a DataArrayPart is self-locating and verifiable wherever the bulk actually lives. */
export interface ExternalDataset {
  $type: "ExternalDataset";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Field?: string[];
  Country?: string[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  Source?: string;
  CurationStatus?: string;
  SecurityClassification?: string;
  IsDiscoverable?: boolean;
  Tags?: string[];
  StoreLastWrite?: string;
  LifecycleStage?: LifecycleStage;
  DataMaturity?: DataMaturity;
  ValidFrom?: string;
  ValidTo?: string;
  ChangeReason?: string;
  Supersedes?: DataObjectReference[];
  SupersededBy?: DataObjectReference;
  WasDerivedFrom?: DataObjectReference[];
  WasGeneratedBy?: DataObjectReference;
  Iri?: string;
  Uri: string;
  Kind?: ExternalResourceKind;
  MimeType?: string;
  Checksum?: string;
  ChecksumAlgorithm?: string;
  SizeInBytes?: number;
  DatasetId?: string;
}

/** Instance of a given activity */
export interface Activity {
  $type: "Activity";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Parent?: DataObjectReference;
  ActivityDescriptor: DataObjectReference;
  Parameter?: AbstractActivityParameter[];
}

/** Description of one type of activity. */
export interface ActivityTemplate {
  $type: "ActivityTemplate";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Parameter?: ParameterTemplate[];
}

export interface AuthorityQualifiedName {
  $type: "AuthorityQualifiedName";
  Authority: string;
  Code?: string;
  Value: string;
}

/** An array of Boolean values defined by specifying explicitly which indices in the array are either true or false. This class is used to represent very sparse true or false data. */
export interface BooleanArrayFromIndexArray {
  $type: "BooleanArrayFromIndexArray";
  Statistics?: BooleanArrayStatistics[];
  Count: number;
  Indices: AbstractIntegerArray;
  IndexIsTrue: boolean;
  CountPerValue: number;
}

export interface BooleanArrayStatistics {
  $type: "BooleanArrayStatistics";
  ModePercentage?: number;
  ValuesMode?: boolean;
}

/** Represents an array of Boolean values where all values are identical. This an optimization for which an array of explicit Boolean values is not required. */
export interface BooleanConstantArray {
  $type: "BooleanConstantArray";
  Statistics?: BooleanArrayStatistics[];
  Value: boolean;
  Count: number;
}

/** Array of Boolean values provided explicitly by an HDF5 dataset. This text needs to be altered to say that nulls are not allowed in the underlying implementation */
export interface BooleanExternalArray {
  $type: "BooleanExternalArray";
  Statistics?: BooleanArrayStatistics[];
  CountPerValue: number;
  Values: ExternalDataArray;
}

export interface BooleanXmlArray {
  $type: "BooleanXmlArray";
  Statistics?: BooleanArrayStatistics[];
  CountPerValue: number;
  Values: string;
}

/** An ISO 19115 EIP-derived set of metadata attached to all specializations of AbstractObject to ensure the traceability of each individual independent (top level) element. */
export interface Citation {
  $type: "Citation";
  Title: string;
  Originator: string;
  Creation: string;
  Format: string;
  Editor?: string;
  LastUpdate?: string;
  Description?: string;
  EditorHistory?: string[];
  DescriptiveKeywords?: string;
}

/** Allows data objects to be associated in one or more collections. BUSINESS RULE : If two or more of the same data object collections are used in one CollectionsToDataobjectsAssociationSet, only one of those data object collections should be taken into account and the other ones must be ignored. */
export interface CollectionsToDataobjectsAssociationSet {
  $type: "CollectionsToDataobjectsAssociationSet";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  SingleCollectionAssociation?: SingleCollectionAssociation[];
}

/** WITSML - Custom or User Defined Element and Attributes Component Schema. Specify custom element, attributes, and types in the custom data area. */
export interface CustomData {
  $type: "CustomData";
  /** open content (xs:any): Clark-notation element name -> nested values */
  Any?: Record<string, unknown>;
}

/** Parameter referencing to a top level object. */
export interface DataObjectParameter {
  $type: "DataObjectParameter";
  Title: string;
  Index?: number;
  Selection?: string;
  IsUncertain: boolean;
  Key?: AbstractParameterKey[];
  DataObject: DataObjectReference;
}

/** A pointer to another Energistics data object. */
export interface DataObjectReference {
  $type: "DataObjectReference";
  Uuid: string;
  ObjectVersion?: string;
  QualifiedType: string;
  Title: string;
  EnergisticsUri?: string;
  LocatorUrl?: string[];
  ExtensionNameValue?: ExtensionNameValue[];
}

/** Allows multiple data objects to be grouped together into a collection. The relationships (between the data objects and the collection) are specified and managed using the SingleCollectionAssociation. */
export interface DataobjectCollection {
  $type: "DataobjectCollection";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Kind?: string;
  HomogeneousDatatype?: boolean;
}

/** Key used to identify a parameter value associated with a double value. */
export interface DoubleParameterKey {
  $type: "DoubleParameterKey";
  Value: number;
  Uom: string;
  CustomUnitDictionary?: DataObjectReference;
}

/** Parameter containing a double value. */
export interface DoubleQuantityParameter {
  $type: "DoubleQuantityParameter";
  Title: string;
  Index?: number;
  Selection?: string;
  IsUncertain: boolean;
  Key?: AbstractParameterKey[];
  Value: number;
  Uom: string;
  CustomUnitDictionary?: DataObjectReference;
}

/** Extension values Schema. The intent is to allow standard ML domain "named" extensions without having to modify the schema. A client or server can ignore any name that it does not recognize but certain metadata is required to allow generic clients or servers to process the value. */
export interface ExtensionNameValue {
  $type: "ExtensionNameValue";
  Name: string;
  Value: StringMeasure;
  MeasureClass?: MeasureClass;
  DTim?: string;
  Index?: number;
  Description?: string;
}

/** A concatenation of ExternalDataArrayParts, which are pointers to a whole or to a sub-selection of an existing array that is in a different file (than the Energistics data object). It generally and historically points to an HDF5 dataset in an Energistics Packaging Conventions (EPC) context. It is common to have only 1 ExternalDataArrayPart in an ExternalDataArray. */
export interface ExternalDataArray {
  $type: "ExternalDataArray";
  ExternalDataArrayPart?: ExternalDataArrayPart[];
}

/** Pointers to a whole or to a sub-selection of an existing array that is in a different file than the Energistics data object. */
export interface ExternalDataArrayPart {
  $type: "ExternalDataArrayPart";
  Count?: number[];
  PathInExternalFile: string;
  StartIndex?: number[];
  URI: string;
  MimeType?: string;
}

export interface FloatingPointArrayStatistics {
  $type: "FloatingPointArrayStatistics";
  ValidValueCount?: number;
  MinimumValue?: number;
  MaximumValue?: number;
  ValuesMean?: number;
  ValuesMedian?: number;
  ValuesMode?: number;
  ModePercentage?: number;
  ValuesStandardDeviation?: number;
}

/** This class is used to represent a time at several scales: - A mandatory and precise DateTime used to characterize a TimeStep in a TimeSeries - An optional Age Offset (corresponding to a geological event occurrence) in years. This age offset must be positive when it represents a GeologicalEvent occurrence in the past. This Age Offset is not required to be positive, to allow for the case of simulating future geological events. When geological time is used to represent a geological event occurrence, the DateTime must be set by the software writer at a date no earlier than 01/01/1950. Any DateTime (even the creation DateTime of the instance) can be set in this attribute field. */
export interface GeologicTime {
  $type: "GeologicTime";
  AgeOffsetAttribute?: number;
  DateTime: string;
}

export interface HorizontalAxes {
  $type: "HorizontalAxes";
  Direction1: AxisDirectionKind;
  Direction2: AxisDirectionKind;
  Uom: string;
  IsTime: boolean;
}

/** One-dimensional array of integer values obtained from the true elements of the Boolean mask. */
export interface IntegerArrayFromBooleanMaskArray {
  $type: "IntegerArrayFromBooleanMaskArray";
  Statistics?: IntegerArrayStatistics[];
  CountPerValue: number;
  Mask: AbstractBooleanArray;
}

export interface IntegerArrayStatistics {
  $type: "IntegerArrayStatistics";
  ValidValueCount?: number;
  MinimumValue?: number;
  MaximumValue?: number;
  ValuesMedian?: number;
  ValuesMode?: number;
  ModePercentage?: number;
}

/** Represents an array of integer values where all values are identical. This an optimization for which an array of explicit integer values is not required. */
export interface IntegerConstantArray {
  $type: "IntegerConstantArray";
  Statistics?: IntegerArrayStatistics[];
  Value: number;
  Count: number;
}

/** Array of integer values provided explicitly by an HDF5 dataset. The null value must be explicitly provided in the NullValue attribute of this class. */
export interface IntegerExternalArray {
  $type: "IntegerExternalArray";
  Statistics?: IntegerArrayStatistics[];
  ArrayIntegerType: IntegerType;
  NullValue: number;
  CountPerValue: number;
  Values: ExternalDataArray;
}

/** Represents an array of integers based on an origin and a multi-dimensional offset. The offset is based on a linearization of a multi-dimensional offset. If count(i) is the number of elements in the dimension i and offset(i) is the offset in the dimension i, then: globalOffsetInNDimension = startValue+ ni*offset(n) + n_1i*count(n)*offset(n-1) + .... + 0i*count(n)*count(n-1)*....count(1)*offset(0) */
export interface IntegerLatticeArray {
  $type: "IntegerLatticeArray";
  Statistics?: IntegerArrayStatistics[];
  StartValue: number;
  Offset?: IntegerConstantArray[];
}

/** Key used to identify a parameter value associated with an integer value. */
export interface IntegerParameterKey {
  $type: "IntegerParameterKey";
  Value: number;
}

/** Parameter containing an integer value. */
export interface IntegerQuantityParameter {
  $type: "IntegerQuantityParameter";
  Title: string;
  Index?: number;
  Selection?: string;
  IsUncertain: boolean;
  Key?: AbstractParameterKey[];
  Value: number;
}

export interface IntegerXmlArray {
  $type: "IntegerXmlArray";
  Statistics?: IntegerArrayStatistics[];
  CountPerValue: number;
  NullValue: number;
  Values: string;
}

export interface LocalEngineering2dCrs {
  $type: "LocalEngineering2dCrs";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Azimuth: Measure;
  AzimuthReference: NorthReferenceKind;
  OriginProjectedCoordinate1: number;
  OriginProjectedCoordinate2: number;
  HorizontalAxes: HorizontalAxes;
  OriginProjectedCrs: ProjectedCrs;
}

/** A local Engineering compound CRS is based on a LocalEngineering2dCRS + a vertical CRS. */
export interface LocalEngineeringCompoundCrs {
  $type: "LocalEngineeringCompoundCrs";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  VerticalCrs: DataObjectReference;
  OriginVerticalCoordinate: number;
  VerticalAxis: VerticalAxis;
  OriginUncertaintyVectorAtOneSigma?: Vector;
  LocalEngineering2dCrs: DataObjectReference;
}

/** Container for elemnts and types needed solely for intagration within OSDU. */
export interface OSDUIntegration {
  $type: "OSDUIntegration";
  LineageAssertions?: OSDULineageAssertion[];
  OwnerGroup?: string[];
  ViewerGroup?: string[];
  LegalTags?: string[];
  OSDUGeoJSON?: string;
  WGS84Latitude?: Measure;
  WGS84Longitude?: Measure;
  WGS84LocationMetadata?: OSDUSpatialLocationIntegration;
  Field?: string;
  Country?: string;
  State?: string;
  County?: string;
  City?: string;
  Region?: string;
  District?: string;
  Block?: string;
  Prospect?: string;
  Play?: string;
  Basin?: string;
}

/** Defines relationships with other objects (any kind of Resource) upon which this work product component depends. The assertion is directed only from the asserting WPC to ancestor objects, not children. It should not be used to refer to files or artefacts within the WPC -- the association within the WPC is sufficient and Artefacts are actually children of the main WPC file. */
export interface OSDULineageAssertion {
  $type: "OSDULineageAssertion";
  ID: string;
  LineageRelationshipKind: OSDULineageRelationshipKind;
}

/** Details about an OSDU Spatial Location. */
export interface OSDUSpatialLocationIntegration {
  $type: "OSDUSpatialLocationIntegration";
  SpatialLocationCoordinatesDate?: string;
  QuantitativeAccuracyBand?: string;
  QualitativeSpatialAccuracyType?: string;
  CoordinateQualityCheckPerformedBy?: string;
  CoordinateQualityCheckDateTime?: string;
  CoordinateQualityCheckRemark?: string[];
  AppliedOperation?: string[];
}

/** Use this to create multiple aliases for any object instance. Note that an Authority is required for each alias. */
export interface ObjectAlias {
  $type: "ObjectAlias";
  Authority: string;
  Identifier: string;
  IdentifierKind?: string;
  Description?: string;
  EffectiveDateTime?: string;
  TerminationDateTime?: string;
}

export interface ObjectParameterKey {
  $type: "ObjectParameterKey";
  DataObject: DataObjectReference;
}

/** Description of one parameter that participate in one type of activity. */
export interface ParameterTemplate {
  $type: "ParameterTemplate";
  AllowedKind?: ActivityParameterKind[];
  IsInput: boolean;
  KeyConstraint?: string[];
  IsOutput: boolean;
  Title: string;
  DataObjectContentType?: string;
  MaxOccurs: number;
  MinOccurs: number;
  Constraint?: string;
  DefaultValue?: AbstractActivityParameter[];
}

export interface ProjectedCrs {
  $type: "ProjectedCrs";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Uom?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  AxisOrder: AxisOrder2d;
  AbstractProjectedCrs: AbstractProjectedCrs;
}

/** This class contains the EPSG code for a projected CRS. */
export interface ProjectedEpsgCrs {
  $type: "ProjectedEpsgCrs";
  EpsgCode: number;
}

/** This class contains a code for a projected CRS according to a local authority. This would be used in a case where a company or regulatory regime has chosen not to use EPSG codes. */
export interface ProjectedLocalAuthorityCrs {
  $type: "ProjectedLocalAuthorityCrs";
  LocalAuthorityCrsName: AuthorityQualifiedName;
}

/** This class is used in a case where the coordinate reference system is either unknown or is intentionally not being transferred. In this case, the uom and AxisOrder need to be provided on the ProjectedCrs class. */
export interface ProjectedUnknownCrs {
  $type: "ProjectedUnknownCrs";
  Unknown: string;
}

/** ISO 19162-compliant well-known text for the projected CRS */
export interface ProjectedWktCrs {
  $type: "ProjectedWktCrs";
  WellKnownText: string;
}

/** Property kinds carry the semantics of property values. They are used to identify if the values are, for example, representing porosity, length, stress tensor, etc. Energistics provides a list of standard property kind that represent the basis for the commonly used properties in the E&P subsurface workflow. */
export interface PropertyKind {
  $type: "PropertyKind";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  IsAbstract: boolean;
  DeprecationDate?: string;
  QuantityClass: string;
  Parent?: DataObjectReference;
}

/** Indicates the data objects that are associated to a single collection. BUSINESS RULE: The same collection CANNOT be used in multiple SingleCollectionAssociations of the same CollectionsToDataobjectsAssociations. BUSINESS RULE : If two or more of the same data objects are used in one SingleCollectionAssociation, only one data object should be taken into account and the other ones must be ignored. */
export interface SingleCollectionAssociation {
  $type: "SingleCollectionAssociation";
  HomogeneousDatatype?: boolean;
  Dataobject?: DataObjectReference[];
  Collection: DataObjectReference;
}

export interface StringArrayStatistics {
  $type: "StringArrayStatistics";
  ModePercentage?: number;
  ValuesMode?: string;
}

export interface StringMeasure {
  $type: "StringMeasure";
  Uom?: string;
  Value: string;
}

/** Parameter containing a string value. */
export interface StringParameter {
  $type: "StringParameter";
  Title: string;
  Index?: number;
  Selection?: string;
  IsUncertain: boolean;
  Key?: AbstractParameterKey[];
  Value: string;
}

/** Key used to identify a parameter value associated with a string value. */
export interface StringParameterKey {
  $type: "StringParameterKey";
  Value: string;
}

/** Index into a time series. Used to specify time. (Not to be confused with time step.) */
export interface TimeIndex {
  $type: "TimeIndex";
  Index: number;
  TimeSeries: DataObjectReference;
}

/** Parameter containing a time index value. */
export interface TimeIndexParameter {
  $type: "TimeIndexParameter";
  Title: string;
  Index?: number;
  Selection?: string;
  IsUncertain: boolean;
  Key?: AbstractParameterKey[];
  TimeIndex: TimeIndex;
}

export interface TimeIndexParameterKey {
  $type: "TimeIndexParameterKey";
  TimeIndex: TimeIndex;
}

/** Stores an ordered list of times, for example, for time-dependent properties, geometries, or representations. It is used in conjunction with the time index to specify times for RESQML. Business Rule: If present TimeStep count must match Time count */
export interface TimeSeries {
  $type: "TimeSeries";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Time?: GeologicTime[];
  TimeStep?: AbstractIntegerArray;
  TimeSeriesParentage?: TimeSeriesParentage;
}

/** Indicates that a time series has the associated time series as a parent, i.e., that the series continues from the parent time series. */
export interface TimeSeriesParentage {
  $type: "TimeSeriesParentage";
  HasOverlap: boolean;
  ParentTimeIndex: TimeIndex;
}

export interface Vector {
  $type: "Vector";
  Component1: number;
  Component2: number;
  Component3: number;
}

export interface VerticalAxis {
  $type: "VerticalAxis";
  Direction: VerticalDirection;
  Uom: string;
  IsTime: boolean;
}

export interface VerticalCrs {
  $type: "VerticalCrs";
  Uuid: string;
  SchemaVersion: string;
  ObjectVersion?: string;
  Uom: string;
  Aliases?: ObjectAlias[];
  Citation: Citation;
  Existence?: string;
  ObjectVersionReason?: string;
  BusinessActivityHistory?: string[];
  OSDUIntegration?: OSDUIntegration;
  CustomData?: CustomData;
  ExtensionNameValue?: ExtensionNameValue[];
  Direction: VerticalDirection;
  AbstractVerticalCrs: AbstractVerticalCrs;
}

/** This class contains the EPSG code for a vertical CRS. */
export interface VerticalEpsgCrs {
  $type: "VerticalEpsgCrs";
  EpsgCode: number;
}

/** This class contains a code for a vertical CRS according to a local authority. This would be used in a case where a company or regulatory regime has chosen not to use EPSG codes. */
export interface VerticalLocalAuthorityCrs {
  $type: "VerticalLocalAuthorityCrs";
  LocalAuthorityCrsName: AuthorityQualifiedName;
}

/** This class is used in a case where the coordinate reference system is either unknown or is intentionally not being transferred. In this case, the uom and Direction need to be provided on the VerticalCrs class. */
export interface VerticalUnknownCrs {
  $type: "VerticalUnknownCrs";
  Unknown: string;
}

/** ISO 19162-compliant well-known text for the vertical CRS */
export interface VerticalWktCrs {
  $type: "VerticalWktCrs";
  WellKnownText: string;
}

// Closed sum types: the concrete classes a polymorphic member may hold, and
// DataObject = every top-level (root) data object type.
export type AbstractActivityParameter =
  | UncertainQuantityParameter
  | DataObjectParameter
  | DoubleQuantityParameter
  | IntegerQuantityParameter
  | StringParameter
  | TimeIndexParameter;
export type AbstractBooleanArray =
  | BooleanArrayFromIndexArray
  | BooleanConstantArray
  | BooleanExternalArray
  | BooleanXmlArray;
export type AbstractIntegerArray =
  | IntegerArrayFromBooleanMaskArray
  | IntegerConstantArray
  | IntegerExternalArray
  | IntegerLatticeArray
  | IntegerXmlArray;
export type AbstractParameterKey =
  | DoubleParameterKey
  | IntegerParameterKey
  | ObjectParameterKey
  | StringParameterKey
  | TimeIndexParameterKey;
export type AbstractProjectedCrs =
  | ProjectedBoundEpsgCrs
  | ProjectedEpsgCrs
  | ProjectedLocalAuthorityCrs
  | ProjectedUnknownCrs
  | ProjectedWktCrs;
export type AbstractVerticalCrs =
  | VerticalEpsgCrs
  | VerticalLocalAuthorityCrs
  | VerticalUnknownCrs
  | VerticalWktCrs;
export type DataObject =
  | Activity
  | ActivityTemplate
  | BlockedWellbore
  | BoundaryFeature
  | CategoricalProperty
  | CollectionsToDataobjectsAssociationSet
  | ColorMap
  | CommentProperty
  | ContinuousProperty
  | CulturalFeature
  | DataobjectCollection
  | DeviationSurvey
  | DiscreteProperty
  | DisplayInformationSet
  | ExternalDataset
  | FluidBoundaryFeature
  | GeneticBoundaryFeature
  | GeobodyFeature
  | GeologicUnitFeature
  | GeometryProperty
  | Grid2d
  | Grid3d
  | GridConnectionSet
  | LocalEngineering2dCrs
  | LocalEngineeringCompoundCrs
  | Model
  | ModelInterpretation
  | NonSealedSurfaceFramework
  | PointSet
  | Polyline
  | PolylineSet
  | ProjectedCrs
  | PropertyKind
  | PropertySet
  | ProvenanceActivity
  | RepresentationSet
  | RockFluidUnitFeature
  | RockVolumeFeature
  | SaturationFunctionSet
  | SealedSurfaceFramework
  | SealedVolumeFramework
  | SeismicLatticeFeature
  | SeismicLineFeature
  | StratigraphicUnitFeature
  | SubRepresentation
  | Table
  | TectonicBoundaryFeature
  | TimeSeries
  | TriangulatedSet
  | VerticalCrs
  | Wellbore
  | WellboreFrame
  | WellboreIntervalSet
  | WellboreMarkerFrame
  | WellboreTrajectory;
