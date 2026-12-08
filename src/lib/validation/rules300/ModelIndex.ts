/**
 * RESQML 3.0.0 model index over the generated `resqml.model.json`
 * (rddmsmg `gen/generate.py emit_model_index`): class hierarchy, flattened
 * attributes, DOR targets, enum / datatype literal contracts and the unit
 * dictionary. One instance is shared by every 3.0.0 graph engine; it is the
 * TypeScript twin of `resqml_common.refcheck.ModelIndex` / `enum_rules.EnumIndex`.
 */
import modelJson from "../resqml.model.json";

export type Obj = Record<string, any>;

export interface ModelAttribute {
    name: string;
    type: string;
    card: string;
    target?: string[];
}

export interface ModelClass {
    kind: "object" | "complex" | "abstract";
    extends?: string | null;
    mixins?: string[];
    attributes: ModelAttribute[];
}

interface ModelEnum { governance: "OPEN" | "FIXED"; codes: string[] }
interface ModelDatatype { base: string; members?: string[]; pattern?: string }
interface ModelUom { classes: string[]; base?: { quantity: string; coefficients: number[] } }

interface ModelDocument {
    version: string;
    extension_literal_type: string;
    classes: Record<string, ModelClass>;
    enums: Record<string, ModelEnum>;
    datatypes: Record<string, ModelDatatype>;
    uom: Record<string, ModelUom>;
}

/** `(codes, patterns, label)` admitted by an enum-typed slot. */
export interface LiteralContract {
    codes: Set<string>;
    patterns: RegExp[];
    label: string;
}

/** Bare class name of a `$type` / QualifiedType (`resqml30.obj_X` -> `X`). */
export function bareType(t: unknown): string | null {
    if (typeof t !== "string" || !t) return null;
    const dot = t.lastIndexOf(".");
    const local = dot >= 0 ? t.slice(dot + 1) : t;
    return local.startsWith("obj_") ? local.slice(4) : local;
}

export class ModelIndex {
    readonly classes: Record<string, ModelClass>;
    readonly enums: Record<string, ModelEnum>;
    readonly datatypes: Record<string, ModelDatatype>;
    readonly uom: Record<string, ModelUom>;
    private readonly extPattern: RegExp | null;
    private readonly contracts = new Map<string, LiteralContract | null>();
    private readonly descendants = new Map<string, string[]>();

    constructor(doc: ModelDocument = modelJson as unknown as ModelDocument) {
        this.classes = doc.classes;
        this.enums = doc.enums;
        this.datatypes = doc.datatypes;
        this.uom = doc.uom ?? {};
        const ext = doc.datatypes[doc.extension_literal_type]?.pattern;
        this.extPattern = ext ? new RegExp(ext) : null;
    }

    has(cls: string | null | undefined): cls is string {
        return !!cls && Object.prototype.hasOwnProperty.call(this.classes, cls);
    }

    kind(cls: string): ModelClass["kind"] | undefined {
        return this.classes[cls]?.kind;
    }

    /** Flattened attributes (the generator already resolves extends + mixins). */
    attrs(cls: string): ModelAttribute[] {
        return this.classes[cls]?.attributes ?? [];
    }

    attr(cls: string, name: string): ModelAttribute | undefined {
        return this.attrs(cls).find(a => a.name === name);
    }

    /** `cls` is `ancestor` or descends from it along `extends` (mixins excluded). */
    isA(cls: string | null | undefined, ancestor: string): boolean {
        let cur: string | null | undefined = cls;
        const seen = new Set<string>();
        while (cur && this.has(cur) && !seen.has(cur)) {
            if (cur === ancestor) return true;
            seen.add(cur);
            cur = this.classes[cur].extends;
        }
        return false;
    }

    /** Chain `cls`, parent, grandparent ... (root last). */
    ancestry(cls: string): string[] {
        const out: string[] = [];
        let cur: string | null | undefined = cls;
        while (cur && this.has(cur) && !out.includes(cur)) {
            out.push(cur);
            cur = this.classes[cur].extends;
        }
        return out;
    }

    /** `cls` or an ancestor inlines `mixin`. */
    hasMixin(cls: string | null | undefined, mixin: string): boolean {
        return !!cls && this.ancestry(cls).some(c => (this.classes[c].mixins ?? []).includes(mixin));
    }

    /** `wanted` is a class `cls` descends from, or a mixin it inlines (Python `is_a_or_mixes`). */
    isAOrMixes(cls: string | null | undefined, wanted: string): boolean {
        return this.has(wanted) ? this.isA(cls, wanted) : this.hasMixin(cls, wanted);
    }

    /** Attribute at a dotted `path` below `cls` (each step typed by the previous), or undefined. */
    attrAt(cls: string, path: string): ModelAttribute | undefined {
        let cur: string | null = cls;
        let spec: ModelAttribute | undefined;
        for (const step of path.split(".")) {
            spec = cur ? this.attr(cur, step) : undefined;
            if (!spec) return undefined;
            cur = this.has(spec.type) ? spec.type : null;
        }
        return spec;
    }

    /** DOR target classes of `cls.attr` (empty when not a DOR slot). */
    attrTargets(cls: string, attr: string): string[] {
        return this.attr(cls, attr)?.target ?? [];
    }

    /** Model class of the nested complex value held by `cls.attr`, if any. */
    childClass(cls: string, attr: string): string | null {
        const t = this.attr(cls, attr)?.type;
        return t && this.has(t) ? t : null;
    }

    /** Non-abstract classes descending from `cls` (inclusive). */
    concreteDescendants(cls: string): string[] {
        let out = this.descendants.get(cls);
        if (!out) {
            out = Object.keys(this.classes)
                .filter(c => this.classes[c].kind !== "abstract" && this.isA(c, cls))
                .sort();
            this.descendants.set(cls, out);
        }
        return out;
    }

    /**
     * Class of a nested complex value: its `$type` when it names a model class,
     * else the declared slot type when concrete, else its single concrete descendant.
     */
    concrete(declared: string, value: Obj): string | null {
        const tag = bareType(value?.$type);
        if (tag && this.has(tag)) return tag;
        if (this.has(declared) && this.classes[declared].kind !== "abstract") return declared;
        const kids = this.has(declared) ? this.concreteDescendants(declared) : [];
        return kids.length === 1 ? kids[0] : null;
    }

    /** Literal contract of an enum or enum-bearing union datatype; null otherwise. */
    contract(typeName: string): LiteralContract | null {
        if (this.contracts.has(typeName)) return this.contracts.get(typeName)!;
        let out: LiteralContract | null = null;
        const e = this.enums[typeName];
        const d = this.datatypes[typeName];
        if (e) {
            out = {
                codes: new Set(e.codes),
                patterns: e.governance === "OPEN" && this.extPattern ? [this.extPattern] : [],
                label: `${typeName} (${e.governance ?? "OPEN"})`,
            };
        } else if (d && d.base === "union") {
            const codes = new Set<string>();
            const patterns: RegExp[] = [];
            for (const m of d.members ?? []) {
                const sub = this.contract(m);
                if (sub) {
                    sub.codes.forEach(c => codes.add(c));
                    for (const p of sub.patterns) if (!patterns.includes(p)) patterns.push(p);
                    continue;
                }
                const pat = this.datatypes[m]?.pattern;
                if (pat) patterns.push(new RegExp(pat));
            }
            if (codes.size) out = { codes, patterns, label: `${typeName} (union)` };
        }
        this.contracts.set(typeName, out);
        return out;
    }

    // ── unit dictionary ────────────────────────────────────────────────────

    /** Quantity classes a unit symbol belongs to (`["length"]`, `["time"]`, ...). */
    quantityClasses(symbol: string | null | undefined): string[] {
        return symbol ? this.uom[symbol]?.classes ?? [] : [];
    }

    /** `[value in base unit, base quantity key]` or null when the unit is unknown. */
    toBase(value: number, symbol: string | null | undefined): [number, string] | null {
        const u = symbol ? this.uom[symbol] : undefined;
        if (!u?.base) return null;
        const [a, b, c, d] = u.base.coefficients;
        const den = c + d * value;
        if (den === 0) return null;
        return [(a + b * value) / den, u.base.quantity];
    }
}

let shared: ModelIndex | null = null;
/** Process-wide index over the bundled model (loaded on first use). */
export function modelIndex(): ModelIndex {
    if (!shared) shared = new ModelIndex();
    return shared;
}
