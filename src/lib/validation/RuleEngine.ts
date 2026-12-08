/**
 * RuleEngine - declarative RESQML rule evaluation for TypeScript.
 *
 * Executes the shared, language-neutral rule registry authored in
 * `rddmsmg/energistics/resqml/3.0.0/model/rules/resqml_rules.yaml` and vendored here as
 * `resqml_rules.json`. This is the TypeScript counterpart to the Python
 * engine (`resqml_converter/rule_engine.py`); both consume the SAME registry,
 * which is how the two validators stay in sync.
 *
 * Declarative rules (those with `check` / `checks`) are interpreted directly.
 * Rules carrying a `handler` run when the name is bound in `HANDLERS` below
 * (mirrors Python `strict_validation.RULE_HANDLERS` and the open-etp-server
 * C++ `RuleEngine`); unbound handlers (DOR / EPC / HDF5 / serialization layers
 * needing package or binary context) stay in the imperative validator.
 *
 * Objects are accessed through the `ObjectView` abstraction so the SAME rule
 * logic evaluates RESQML 2.x XML parts (`XmlView`) and RESQML 3.0.0 JSON
 * `$type` objects (`JsonView`).
 *
 * Edit rules in the YAML source only, then regenerate the JSON - never here.
 */

import {
    Severity,
    ValidationCategory,
    ValidationError,
    EpcObject,
    isStandardPropertyKindUuid,
} from "./ResqmlValidator";

import registryJson from "./resqml_rules.json";
import { EMPTY_LINEAGE, FieldAlias, Lineage, canonicalType } from "../model/resqml3/lineage";
import { ResqmlVersion, lineOfSchemaVersion } from "../builders/core";
import {
    ArraySidecar, BoundRule, Corpus, ENGINES, Engine300, Finding300, PACKAGE_LAYER_HANDLERS,
    bindRegistry, bindStandardPropertyKinds, modelIndex,
} from "./rules300";

bindStandardPropertyKinds(isStandardPropertyKindUuid);

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// ─── Registry types ──────────────────────────────────────────────────────────

interface Rule {
    id: string;
    title: string;
    category: string;
    severity: string;
    source?: string;
    applies_to?: { type_contains?: string[]; type_excludes?: string[]; lines?: string[] };
    check?: Predicate;
    checks?: Predicate[];
    handler?: string;
    params?: Record<string, any>;
    message: string;
}

/** Options for 3.0.0 corpus evaluation. */
export interface EvaluateJsonOptions {
    /** UUIDs resolvable outside the batch (store contents); defaults to the batch. */
    uuidIndex?: Set<string>;
    /** Array statistics for data-dependent rules (S17); omitted = those rules skip. */
    sidecar?: ArraySidecar;
}

interface Predicate {
    // leaf
    field?: string;
    op?: string;
    value?: any;
    null_ok?: boolean;
    // count
    count_of?: string;
    // reference
    ref?: string;
    must_resolve?: boolean;
    allow_standard_property_kind?: boolean;
    // iterate
    for_each?: string;
    satisfy?: Predicate;
    // compose
    all_of?: Predicate[];
    any_of?: Predicate[];
    not?: Predicate;
}

interface Registry {
    version: string;
    description?: string;
    rules: Rule[];
    lineage?: Lineage;
}

const REGISTRY = registryJson as unknown as Registry;
export { Lineage, canonicalType };

// ─── XML object view ─────────────────────────────────────────────────────────
//
// Resolves PascalCase logical field paths onto an EpcObject's raw XML, mirroring
// the reads the legacy validator performs. The LAST path segment is the XML
// local element name; `Uuid` and `SchemaVersion` are special-cased to the
// object identity / root attribute.

/** First text content of a (namespaced) element by local name. */
function xmlText(xml: string, localName: string): string | null {
    const re = new RegExp(`<(?:[\\w-]+:)?${localName}[^>]*>([^<]*)<\\/`, "i");
    const m = re.exec(xml);
    return m ? m[1].trim() : null;
}

/** Root element attribute (skips <?xml?> / comments). */
function xmlRootAttr(xml: string, attrName: string): string | null {
    const rootMatch = xml.match(/<(?!\?|!)([^\s>/]+)\s([^>]*?)>/);
    if (!rootMatch) return null;
    const attrRe = new RegExp(`${attrName}\\s*=\\s*["']([^"']*?)["']`);
    const m = attrRe.exec(rootMatch[2]);
    return m ? m[1] : null;
}

/** Extract each `<Type ...>...</Type>` block's inner XML (self-closing => ""). */
function xmlBlocks(xml: string, typeName: string): string[] {
    const blocks: string[] = [];
    const openClose = new RegExp(
        `<(?:[\\w-]+:)?${typeName}\\b[^>]*?>([\\s\\S]*?)<\\/(?:[\\w-]+:)?${typeName}>`,
        "gi"
    );
    let m: RegExpExecArray | null;
    while ((m = openClose.exec(xml)) !== null) blocks.push(m[1]);
    // self-closing occurrences
    const selfClose = new RegExp(`<(?:[\\w-]+:)?${typeName}\\b[^>]*?/>`, "gi");
    while ((m = selfClose.exec(xml)) !== null) blocks.push("");
    return blocks;
}

/** Whether a (namespaced) element with the given local name exists at all. */
function xmlHas(xml: string, localName: string): boolean {
    return new RegExp(`<(?:[\\w-]+:)?${localName}[\\s>/]`, "i").test(xml);
}

/** UUID inside a named reference element block. */
function refUuid(xml: string, elementName: string): string | null {
    const re = new RegExp(
        `<(?:[\\w-]+:)?${elementName}\\b[\\s\\S]*?<(?:[\\w-]+:)?(?:UUID|Uuid)[^>]*>([^<]+)<\\/`,
        "i"
    );
    const m = re.exec(xml);
    return m ? m[1].trim() : null;
}

// ─── Object views ────────────────────────────────────────────────────────────
//
// Substrate-neutral read access used by predicates and handlers. Field paths
// are the registry's PascalCase names; `Uuid` / `SchemaVersion` resolve to the
// object identity. A view over a nested block (for_each / blocks) keeps the
// owning object's identity.

export interface ObjectView {
    readonly uuid: string;
    /** Type as serialized (2.x kind or 3.0.0 class). */
    readonly objectType: string;
    /** 3.0.0 class the registry selectors are matched against. */
    readonly canonicalType: string;
    /**
     * RESQML line of the serialized object (`applies_to.lines` selector). A rule
     * over a structure with no 2.x lineage (3.0.0 reading rows) names the native
     * line only, so a 2.x view is not read through the lineage for it.
     */
    readonly line: ResqmlVersion | undefined;
    /** Scalar text of a field (null when absent). */
    fieldText(path: string): string | null;
    /** Every scalar occurrence of a repeated field, as integers (non-numeric dropped). */
    fieldInts(path: string): number[];
    /** Whether the field exists at all (containers or leaves). */
    has(path: string): boolean;
    /** Nested complex occurrences of a type / field (one sub-view each). */
    blocks(typeName: string): ObjectView[];
    /** UUID carried by a DataObjectReference field. */
    refUuid(fieldName: string): string | null;
}

function toInt(t: string | null): number | null {
    if (t === null) return null;
    const n = parseInt(t, 10);
    return isNaN(n) ? null : n;
}

/** RESQML 2.x XML part (or a nested element block), read through the lineage. */
export class XmlView implements ObjectView {
    readonly canonicalType: string;
    readonly line: ResqmlVersion | undefined;

    constructor(
        public readonly xml: string,
        public readonly uuid: string,
        public readonly objectType: string,
        private readonly lineage: Lineage = EMPTY_LINEAGE,
        line?: ResqmlVersion
    ) {
        this.canonicalType = canonicalType(objectType, lineage);
        this.line = line ?? lineOfSchemaVersion(xmlRootAttr(xml, "schemaVersion"));
    }

    private seg(path: string): string {
        return path.split(".").pop() as string;
    }

    /** Field alias applicable to this object for a 3.0.0 path, if any. */
    private alias(path: string): FieldAlias | undefined {
        return this.lineage.fields.find(
            a => a.v300 === path && (!a.owner || a.owner === this.canonicalType)
        );
    }

    /** 2.x element names to try for a registry path (aliases first, then the path tail). */
    private candidates(path: string): string[] {
        const a = this.alias(path);
        return a?.v2x ? [...a.v2x, this.seg(path)] : [this.seg(path)];
    }

    fieldText(path: string): string | null {
        if (path === "Uuid") return this.uuid || null;
        if (path === "SchemaVersion") return xmlRootAttr(this.xml, "schemaVersion");
        const a = this.alias(path);
        if (a?.count_of) return String(xmlBlocks(this.xml, a.count_of).length);
        for (const name of this.candidates(path)) {
            const t = xmlText(this.xml, name);
            if (t !== null) return t;
        }
        return null;
    }

    fieldInts(path: string): number[] {
        const a = this.alias(path);
        if (a?.count_of) return [xmlBlocks(this.xml, a.count_of).length];
        for (const name of this.candidates(path)) {
            const re = new RegExp(`<(?:[\\w-]+:)?${name}[^>]*>([^<]*)<\\/`, "gi");
            const out: number[] = [];
            let m: RegExpExecArray | null;
            while ((m = re.exec(this.xml)) !== null) {
                const n = toInt(m[1].trim());
                if (n !== null) out.push(n);
            }
            if (out.length) return out;
        }
        return [];
    }

    has(path: string): boolean {
        if (path === "Uuid") return !!this.uuid;
        if (path === "SchemaVersion") return xmlRootAttr(this.xml, "schemaVersion") !== null;
        const a = this.alias(path);
        if (a?.count_of) return xmlBlocks(this.xml, a.count_of).length > 0;
        return this.candidates(path).some(name => xmlHas(this.xml, name));
    }

    blocks(typeName: string): ObjectView[] {
        return xmlBlocks(this.xml, typeName).map(
            b => new XmlView(b, this.uuid, this.objectType, this.lineage, this.line)
        );
    }

    refUuid(fieldName: string): string | null {
        for (const name of this.candidates(fieldName)) {
            const u = refUuid(this.xml, name);
            if (u) return u;
        }
        return null;
    }
}

/** RESQML 3.0.0 JSON `$type` object (or a nested object). */
export class JsonView implements ObjectView {
    readonly uuid: string;
    readonly objectType: string;
    readonly canonicalType: string;
    /** A `$type` JSON body is the native 3.0.0 line. */
    readonly line: ResqmlVersion = "3.0.0";

    constructor(public readonly node: Record<string, any>, owner?: { uuid: string; objectType: string }) {
        this.uuid = owner?.uuid ?? String(node.Uuid ?? "");
        this.objectType = owner?.objectType ?? String(node.$type ?? "");
        this.canonicalType = this.objectType;
    }

    private get(path: string): any {
        let cur: any = this.node;
        for (const seg of path.split(".")) {
            if (cur === null || typeof cur !== "object") return undefined;
            cur = cur[seg];
        }
        return cur;
    }

    private static list(v: any): any[] {
        if (v === undefined || v === null) return [];
        return Array.isArray(v) ? v : [v];
    }

    fieldText(path: string): string | null {
        if (path === "Uuid") return this.uuid || null;
        if (path === "SchemaVersion") return this.node.SchemaVersion ?? null;
        const v = this.get(path);
        if (v === undefined || v === null || typeof v === "object") return null;
        return String(v);
    }

    fieldInts(path: string): number[] {
        return JsonView.list(this.get(path))
            .map(v => (typeof v === "number" ? Math.trunc(v) : toInt(String(v))))
            .filter((n): n is number => n !== null);
    }

    has(path: string): boolean {
        if (path === "Uuid") return !!this.uuid;
        const v = this.get(path);
        return v !== undefined && v !== null;
    }

    blocks(typeName: string): ObjectView[] {
        return JsonView.list(this.get(typeName))
            .filter(v => v && typeof v === "object")
            .map(v => new JsonView(v, this));
    }

    refUuid(fieldName: string): string | null {
        const v = this.get(fieldName);
        if (!v || typeof v !== "object") return null;
        const u = v.Uuid ?? v.UUID;
        return typeof u === "string" ? u : null;
    }
}

// ─── Predicate evaluation ────────────────────────────────────────────────────

const NUMERIC_OPS: Record<string, (a: number, b: number) => boolean> = {
    gt: (a, b) => a > b,
    ge: (a, b) => a >= b,
    lt: (a, b) => a < b,
    le: (a, b) => a <= b,
    eq: (a, b) => a === b,
    ne: (a, b) => a !== b,
};

interface EngineContext {
    uuidIndex: Set<string>; // lowercased
}

/** Evaluate a leaf `field` predicate; returns offending values ([] == ok). */
function evalLeafField(pred: Predicate, view: ObjectView): any[] {
    const path = pred.field as string;
    const op = pred.op as string;
    const nullOk = pred.null_ok !== false;

    if (op === "present") {
        return view.has(path) ? [] : [null];
    }
    if (op === "absent") {
        return view.has(path) ? [null] : [];
    }

    const raw = view.fieldText(path);
    // Membership is a statement about a value: a missing value is not a member
    // (Python `leaf_holds`: `None in [...]` is False), so `not: in` holds.
    if (raw === null) return op === "in" || !nullOk ? [null] : [];

    switch (op) {
        case "nonempty":
            return raw.trim() ? [] : [raw];
        case "is_uuid":
            return UUID_RE.test(raw) ? [] : [raw];
        case "matches":
            return new RegExp(pred.value).test(raw) ? [] : [raw];
        case "in": {
            const allowed = (pred.value as any[]).map(a =>
                typeof a === "string" ? a.toLowerCase() : a
            );
            return allowed.includes(raw.toLowerCase()) ? [] : [raw];
        }
        default: {
            if (op in NUMERIC_OPS) {
                const n = parseInt(raw, 10);
                if (isNaN(n)) return []; // non-numeric => satisfied (matches legacy guards)
                return NUMERIC_OPS[op](n, pred.value) ? [] : [n];
            }
            return [];
        }
    }
}

function evalPredicate(pred: Predicate, view: ObjectView, ctx: EngineContext): any[] {
    if (pred.all_of) {
        const out: any[] = [];
        for (const sub of pred.all_of) out.push(...evalPredicate(sub, view, ctx));
        return out;
    }
    if (pred.any_of) {
        for (const sub of pred.any_of) {
            if (evalPredicate(sub, view, ctx).length === 0) return []; // one satisfied
        }
        return [null];
    }
    if (pred.not) {
        return evalPredicate(pred.not, view, ctx).length === 0 ? [null] : [];
    }
    if (pred.for_each) {
        const out: any[] = [];
        for (const sub of view.blocks(pred.for_each)) {
            out.push(...evalPredicate(pred.satisfy as Predicate, sub, ctx));
        }
        return out;
    }
    if (pred.count_of) {
        const n = view.blocks(pred.count_of).length;
        const op = pred.op as string;
        return NUMERIC_OPS[op](n, pred.value) ? [] : [n];
    }
    if (pred.ref) {
        const uuid = view.refUuid(pred.ref);
        if (!uuid) return [];
        if (ctx.uuidIndex.has(uuid.toLowerCase())) return [];
        if (pred.allow_standard_property_kind && isStandardPropertyKindUuid(uuid)) return [];
        return [uuid];
    }
    if (pred.field) {
        return evalLeafField(pred, view);
    }
    return [];
}

// ─── Handlers ────────────────────────────────────────────────────────────────
//
// Registry rules whose logic is not a per-field predicate. Each handler returns
// one `{ value, xpath }` per finding (value fills `{value}` in the message).
// Names MUST match `handler:` in resqml_rules.yaml and the Python RULE_HANDLERS.

export interface HandlerFinding {
    value: string;
    xpath?: string;
}

export type RuleHandler = (view: ObjectView) => HandlerFinding[];

/**
 * Shape consistency between `AxisDefinition[]` and `ArrayParts[*].Dimensions`
 * (S20/S21/S22). Shared algorithm, kept 1:1 with Python
 * `strict_validation._axis_definition_findings` and the C++ RuleEngine:
 *
 *   S20  len(AxisDefinition) == rank(part.Dimensions) - 1   for every part
 *   S22  {axis.Order} == {1..N}                            (N = len(AxisDefinition))
 *   S21  axis.Count == part.Dimensions[axis.Order]          for every axis x part
 *
 * Dimension 0 is the indexable-element dimension; `Order` is 1-based among the
 * non-element dimensions, so it indexes `Dimensions` directly. S21 is only
 * evaluated for in-range (axis, part) pairs, so a rank mismatch yields S20 (and
 * S22 if applicable) rather than a cascade.
 */
function axisDefinitionFindings(view: ObjectView): Array<HandlerFinding & { ruleId: string }> {
    const axes = view.blocks("AxisDefinition");
    const parts = view.blocks("ArrayParts");
    const partDims = parts.map(p => p.fieldInts("Dimensions"));
    const nAxes = axes.length;
    const out: Array<HandlerFinding & { ruleId: string }> = [];

    partDims.forEach((dims, pi) => {
        if (dims.length === 0) return; // structural (JSON Schema) concern
        if (dims.length - 1 !== nAxes) {
            out.push({
                ruleId: "S20", xpath: `ArrayParts[${pi}].Dimensions`,
                value: `${nAxes} axis definition(s) vs Dimensions [${dims.join(", ")}] (rank ${dims.length})`,
            });
        }
    });

    const orders = axes.map(a => toInt(a.fieldText("Order")));
    if (nAxes > 0) {
        const sorted = orders.filter((o): o is number => o !== null).sort((a, b) => a - b);
        const expected = Array.from({ length: nAxes }, (_, i) => i + 1);
        if (sorted.length !== nAxes || sorted.some((o, i) => o !== expected[i])) {
            out.push({
                ruleId: "S22", xpath: "AxisDefinition[*].Order",
                value: `Order sequence [${orders.map(o => (o === null ? "null" : o)).join(", ")}]`,
            });
        }
    }

    axes.forEach((axis, ai) => {
        const order = toInt(axis.fieldText("Order"));
        const count = toInt(axis.fieldText("Count"));
        if (order === null || count === null) return;
        partDims.forEach((dims, pi) => {
            if (order >= 1 && order < dims.length && dims[order] !== count) {
                out.push({
                    ruleId: "S21", xpath: `AxisDefinition[${ai}].Count`,
                    value: `axis Order=${order} Count=${count} vs ArrayParts[${pi}].Dimensions[${order}]=${dims[order]}`,
                });
            }
        });
    });
    return out;
}

function axisHandler(ruleId: string): RuleHandler {
    return view => axisDefinitionFindings(view).filter(f => f.ruleId === ruleId);
}

export const HANDLERS: Record<string, RuleHandler> = {
    axis_definition_rank: axisHandler("S20"),
    axis_definition_extent: axisHandler("S21"),
    axis_definition_order: axisHandler("S22"),
};

// ─── Engine ──────────────────────────────────────────────────────────────────

export class RuleEngine {
    /** Declarative rules plus per-view handler rules bound in `handlers`. */
    private executable: Rule[];
    /** Corpus-level engines (3.0.0 JSON object sets), grouped by handler name. */
    private corpusRules = new Map<string, BoundRule[]>();
    private byId = new Map<string, Rule>();

    constructor(
        private registry: Registry = REGISTRY,
        private handlers: Record<string, RuleHandler> = HANDLERS,
        private engines: Record<string, Engine300> = ENGINES,
    ) {
        this.executable = registry.rules.filter(
            r => r.check || r.checks || (r.handler !== undefined && r.handler in handlers)
        );
        for (const r of registry.rules) {
            this.byId.set(r.id, r);
            if (r.handler !== undefined && r.handler in engines && !(r.handler in handlers)) {
                if (!this.corpusRules.has(r.handler)) this.corpusRules.set(r.handler, []);
                this.corpusRules.get(r.handler)!.push(r);
            }
        }
        bindRegistry(registry.rules);
    }

    /**
     * Handler names declared in the registry that nothing binds: neither a
     * per-view handler, nor a corpus engine, nor a package-layer check of the
     * imperative validator. Must be empty (asserted by tests).
     */
    unboundHandlers(): string[] {
        return [...new Set(this.registry.rules
            .filter(r => r.handler !== undefined
                && !(r.handler in this.handlers)
                && !(r.handler in this.engines)
                && !(r.handler in PACKAGE_LAYER_HANDLERS))
            .map(r => r.handler as string))];
    }

    /** Handler names served by `ResqmlValidator` package layers (EPC / HDF5 / XML). */
    packageLayerHandlers(): string[] {
        return this.registry.rules
            .filter(r => r.handler !== undefined && r.handler in PACKAGE_LAYER_HANDLERS)
            .map(r => r.handler as string);
    }

    private applies(rule: Rule, view: ObjectView): boolean {
        const sel = rule.applies_to;
        if (!sel) return true;
        const canonical = view.canonicalType;
        if (sel.type_contains && !sel.type_contains.some(t => canonical.includes(t))) {
            return false;
        }
        if (sel.type_excludes && sel.type_excludes.some(t => canonical.includes(t))) {
            return false;
        }
        if (sel.lines && (view.line === undefined || !sel.lines.includes(view.line))) {
            return false;
        }
        return true;
    }

    private message(rule: Rule, value: unknown, field?: string): string {
        const text = (v: unknown) => (v === null || v === undefined ? "" : String(v));
        let msg = rule.message.split("{value}").join(text(value));
        if (field !== undefined) msg = msg.split("{field}").join(field);
        return `[${rule.id}] ${msg}`;
    }

    private finding(rule: Rule, view: ObjectView, value: any): ValidationError {
        return {
            message: this.message(rule, value),
            severity: rule.severity as Severity,
            category: rule.category as ValidationCategory,
            object_uuid: view.uuid,
            object_type: view.objectType,
            rule_id: rule.id,
        };
    }

    private corpusFinding(f: Finding300): ValidationError | null {
        const rule = this.byId.get(f.ruleId);
        if (!rule) return null;
        // Engines report a detail even for rules whose message has no `{value}`
        // slot (S15, S17, D02...); keep it so the feedback stays actionable.
        const detail = rule.message.includes("{value}") || !f.value ? "" : `: ${f.value}`;
        return {
            message: this.message(rule, f.value, f.field) + detail,
            severity: rule.severity as Severity,
            category: rule.category as ValidationCategory,
            object_uuid: f.uuid ?? undefined,
            object_type: f.objectType ?? undefined,
            xpath: f.xpath,
            rule_id: rule.id,
        };
    }

    /** Core evaluation over substrate-neutral views. */
    evaluateViews(views: ObjectView[], uuidIndex?: Set<string>): ValidationError[] {
        const index =
            uuidIndex ?? new Set(views.map(v => v.uuid.toLowerCase()));
        const ctx: EngineContext = { uuidIndex: index };
        const errors: ValidationError[] = [];

        for (const view of views) {
            for (const rule of this.executable) {
                if (!this.applies(rule, view)) continue;
                if (rule.handler !== undefined) {
                    for (const f of this.handlers[rule.handler](view)) {
                        errors.push(this.finding(rule, view, f.value));
                    }
                    continue;
                }
                const preds = rule.checks ?? [rule.check as Predicate];
                for (const pred of preds) {
                    for (const value of evalPredicate(pred, view, ctx)) {
                        errors.push(this.finding(rule, view, value));
                    }
                }
            }
        }
        return errors;
    }

    /** RESQML 2.x EPC parts (XML), resolved through the registry lineage. */
    evaluate(objects: EpcObject[], uuidIndex?: Set<string>): ValidationError[] {
        const lineage = this.registry.lineage ?? EMPTY_LINEAGE;
        return this.evaluateViews(
            objects.map(o => new XmlView(o.xmlString, o.uuid, o.objectType, lineage)),
            uuidIndex
        );
    }

    /**
     * RESQML 3.0.0 JSON `$type` objects: declarative + per-view rules on each
     * object, then every corpus engine once over the whole batch (mirrors
     * Python `evaluate_rule_set` + `RULE_HANDLERS`).
     */
    evaluateJson(objects: Array<Record<string, any>>, options: EvaluateJsonOptions | Set<string> = {}): ValidationError[] {
        const opts: EvaluateJsonOptions = options instanceof Set ? { uuidIndex: options } : options;
        const errors = this.evaluateViews(objects.map(o => new JsonView(o)), opts.uuidIndex);
        const corpus: Corpus = { objects, index: modelIndex(), sidecar: opts.sidecar, knownUuids: opts.uuidIndex };
        for (const [handler, rules] of this.corpusRules) {
            for (const f of this.engines[handler](corpus, rules)) {
                const e = this.corpusFinding(f);
                if (e) errors.push(e);
            }
        }
        return errors;
    }
}
