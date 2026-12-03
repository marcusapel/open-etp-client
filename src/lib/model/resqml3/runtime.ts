// SPDX-License-Identifier: Apache-2.0
// Copyright (c) 2026 Energistics (an Open Group member) and the RDDMS contributors.
// Licensed under the Apache License, Version 2.0. See ../../../LICENSE.md.
/**
 * Model-agnostic codec runtime for the generated RESQML 3.0.0 TypeScript codecs.
 *
 * Hand-written, copied verbatim into the SDK by `tools/generate_sdks.py`; knows
 * nothing about the model. It provides the two wire adapters the generated
 * `codec.ts` is written against:
 *
 * - canonical scalar lexical forms (`formatDouble` & co.) - identical in every
 *   SDK language so that all codecs write byte-identical XML;
 * - a minimal namespace-aware XML tree (`XmlElement`) with its own parser (no
 *   DOM dependency, works in Node and browsers) and the canonical writer
 *   (UTF-8, two-space indent, one element per line, `<a></a>` for an empty text
 *   leaf, `<a/>` for an empty complex element, libxml2 escaping rules).
 *
 * JSON needs no adapter: the generated codec speaks plain objects / arrays.
 */

export const XSI_NS = "http://www.w3.org/2001/XMLSchema-instance";
export const XML_NS = "http://www.w3.org/XML/1998/namespace";
export const XML_DECLARATION = '<?xml version="1.0" encoding="UTF-8"?>\n';

export class CodecError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CodecError";
  }
}

// --------------------------------------------------------------------------- //
// Canonical scalar lexical forms
// --------------------------------------------------------------------------- //

/**
 * Shortest round-trip digits, fixed notation with >= 1 fractional digit when the
 * decimal exponent is in [-4, 16) (`1500.0`, `0.0001`), else `d[.ddd]e[+-]XX`
 * (`1e-05`, `1.5e+16`); `INF` / `-INF` / `NaN`. (= Python `repr(float)`.)
 */
export function formatDouble(value: number): string {
  if (Number.isNaN(value)) return "NaN";
  if (value === Infinity) return "INF";
  if (value === -Infinity) return "-INF";
  if (value === 0) return Object.is(value, -0) ? "-0.0" : "0.0";
  const sign = value < 0 ? "-" : "";
  // toExponential() without an argument yields the shortest digit string that
  // round-trips (ECMA-262 Number.prototype.toExponential, fractionDigits undefined).
  const [mant, expText] = Math.abs(value).toExponential().split("e");
  const exp = parseInt(expText, 10);
  const digits = mant.replace(".", "");
  let body: string;
  if (exp >= -4 && exp < 16) {
    const decpt = exp + 1; // digits before the decimal point
    if (decpt <= 0) body = "0." + "0".repeat(-decpt) + digits;
    else if (decpt >= digits.length) body = digits + "0".repeat(decpt - digits.length) + ".0";
    else body = digits.slice(0, decpt) + "." + digits.slice(decpt);
  } else {
    const m = digits.length > 1 ? digits[0] + "." + digits.slice(1) : digits;
    const a = Math.abs(exp);
    body = `${m}e${exp < 0 ? "-" : "+"}${a < 10 ? "0" + a : a}`;
  }
  return sign + body;
}

export function parseDouble(text: string): number {
  const t = text.trim();
  if (t === "INF") return Infinity;
  if (t === "-INF") return -Infinity;
  if (t === "NaN") return NaN;
  if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) throw new CodecError(`not an xs:double: ${JSON.stringify(text)}`);
  return Number(t);
}

export function formatInteger(value: number): string {
  if (!Number.isInteger(value)) throw new CodecError(`not an integer: ${value}`);
  return String(value);
}

export function parseInteger(text: string): number {
  const t = text.trim();
  if (!/^[+-]?\d+$/.test(t)) throw new CodecError(`not an integer: ${JSON.stringify(text)}`);
  const v = Number(t);
  if (!Number.isSafeInteger(v)) throw new CodecError(`integer out of the exactly representable range: ${t}`);
  return v;
}

export function formatBoolean(value: boolean): string {
  return value ? "true" : "false";
}

export function parseBoolean(text: string): boolean {
  const t = text.trim();
  if (t === "true" || t === "1") return true;
  if (t === "false" || t === "0") return false;
  throw new CodecError(`not an xs:boolean: ${JSON.stringify(text)}`);
}

export function jsonDouble(value: unknown): number {
  if (typeof value !== "number") throw new CodecError(`expected a number, got ${typeName(value)}`);
  return value;
}

export function jsonInteger(value: unknown): number {
  if (typeof value !== "number" || !Number.isInteger(value)) throw new CodecError(`expected an integer, got ${JSON.stringify(value)}`);
  return value;
}

export function jsonBoolean(value: unknown): boolean {
  if (typeof value !== "boolean") throw new CodecError(`expected a boolean, got ${JSON.stringify(value)}`);
  return value;
}

/** Text member from JSON: strings verbatim; a number or boolean written by a
 * lenient producer is normalised to its canonical lexical form. */
export function jsonText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "boolean") return formatBoolean(value);
  if (typeof value === "number") return Number.isInteger(value) ? formatInteger(value) : formatDouble(value);
  throw new CodecError(`expected text, got ${typeName(value)}`);
}

export function jsonObject(value: unknown, what: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new CodecError(`${what}: expected a JSON object, got ${typeName(value)}`);
  }
  return value as Record<string, unknown>;
}

export function jsonList(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [value];
}

/**
 * JSON text of a codec object, 2-space indented like `JSON.stringify(v, null, 2)`
 * but with every double a JavaScript `number` cannot spell through
 * `JSON.stringify` kept lossless: `-0` (the engine prints `0`) and the
 * non-finite values (`null` otherwise), spelled the way the Python reference
 * (`json.dumps`) does so the sign survives a JSON round trip.
 */
export function stringifyJson(value: unknown, indent = ""): string {
  if (value === null || value === undefined) return "null";
  if (typeof value === "number") {
    if (Object.is(value, -0)) return "-0.0";
    if (Number.isNaN(value)) return "NaN";
    if (!Number.isFinite(value)) return value > 0 ? "Infinity" : "-Infinity";
    return String(value);
  }
  if (typeof value !== "object") return JSON.stringify(value);
  const inner = indent + "  ";
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    return "[\n" + value.map((v) => inner + stringifyJson(v, inner)).join(",\n") + "\n" + indent + "]";
  }
  const entries = Object.entries(value as Record<string, unknown>).filter(([, v]) => v !== undefined);
  if (!entries.length) return "{}";
  return "{\n" + entries.map(([k, v]) => `${inner}${JSON.stringify(k)}: ${stringifyJson(v, inner)}`).join(",\n") + "\n" + indent + "}";
}

/** `JSON.parse` extended with the non-finite spellings `stringifyJson` writes. */
export function parseJson(text: string): unknown {
  const re = /"(?:[^"\\]|\\.)*"|(?<![\w.])(-?Infinity|NaN)(?![\w.])/g;
  const safe = text.replace(re, (m, nf?: string) => (nf ? `{"$nonfinite":"${nf}"}` : m));
  return JSON.parse(safe, (_k, v) =>
    typeof v === "object" && v !== null && "$nonfinite" in v && Object.keys(v).length === 1
      ? parseDouble(String(v.$nonfinite).replace("Infinity", "INF"))
      : v);
}

/** The admitted values of one enum: its seeded codes and, for an OPEN
 * (extensible) enum, the extension-literal pattern (`namespace:value`). */
export interface EnumCodes {
  readonly codes: ReadonlySet<string>;
  readonly extension: RegExp | null;
}

export function enumCodes(extension: RegExp | null, codes: readonly string[]): EnumCodes {
  return { codes: new Set(codes), extension };
}

function admits(e: EnumCodes, s: string): boolean {
  return e.codes.has(s) || (e.extension !== null && e.extension.test(s));
}

export function jsonEnum(value: unknown, e: EnumCodes, name: string): string {
  const s = jsonText(value);
  if (!admits(e, s)) throw new CodecError(`${name}: ${JSON.stringify(s)} is neither a code nor an extension literal`);
  return s;
}

export function textEnum(value: string, e: EnumCodes, name: string): string {
  if (!admits(e, value)) throw new CodecError(`${name}: ${JSON.stringify(value)} is neither a code nor an extension literal`);
  return value;
}

export function has<T>(v: T | null | undefined): v is T {
  return v !== undefined && v !== null;
}

export function req<T>(v: T | null | undefined, what: string): T {
  if (v === undefined || v === null) throw new CodecError(`${what}: required member is missing`);
  return v;
}

export function get(j: Record<string, unknown>, key: string, what: string): unknown {
  const v = j[key];
  if (v === undefined || v === null) throw new CodecError(`${what}: required member ${JSON.stringify(key)} missing`);
  return v;
}

function typeName(v: unknown): string {
  return v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
}

// --------------------------------------------------------------------------- //
// XML tree
// --------------------------------------------------------------------------- //

/** `[namespace or null, local name, value]` in document order. */
export type XmlAttr = [string | null, string, string];

/**
 * Namespace-aware element: `attrs` in document order; `text` is `null` for a
 * complex element and the (unstripped) string for a leaf.
 */
export class XmlElement {
  attrs: XmlAttr[] = [];
  text: string | null = null;
  children: XmlElement[] = [];

  constructor(public ns: string, public name: string) {}

  set(name: string, value: string, ns: string | null = null): void {
    this.attrs.push([ns, name, value]);
  }

  get(name: string, ns: string | null = null): string | null {
    for (const [aNs, aName, value] of this.attrs) if (aName === name && aNs === ns) return value;
    return null;
  }

  child(ns: string, name: string): XmlElement {
    const c = new XmlElement(ns, name);
    this.children.push(c);
    return c;
  }

  /** Local part of `xsi:type` (prefix dropped), or `null`. */
  xsiType(): string | null {
    const raw = this.get("type", XSI_NS);
    if (!raw) return null;
    const i = raw.indexOf(":");
    return i < 0 ? raw : raw.slice(i + 1);
  }

  leafText(): string {
    return (this.text ?? "").trim();
  }
}

// -- parser -------------------------------------------------------------------

const NAME_START = /[A-Za-z_:\u00C0-\uFFFF]/;
const NAME_CHAR = /[A-Za-z0-9_:.\-\u00B7\u00C0-\uFFFF]/;

class Parser {
  private i = 0;
  constructor(private readonly s: string) {}

  fail(msg: string): never {
    throw new CodecError(`malformed XML at offset ${this.i}: ${msg}`);
  }

  document(): XmlElement {
    if (this.s.charCodeAt(0) === 0xfeff) this.i = 1;
    this.misc();
    if (!this.s.startsWith("<", this.i)) this.fail("expected root element");
    const root = this.element(new Map<string, string>([["xml", XML_NS]]));
    this.misc();
    if (this.i !== this.s.length) this.fail("content after the root element");
    return root;
  }

  /** Whitespace, comments, processing instructions, declaration, DOCTYPE. */
  private misc(): void {
    for (;;) {
      this.ws();
      if (this.s.startsWith("<?", this.i)) this.skipTo("?>");
      else if (this.s.startsWith("<!--", this.i)) this.skipTo("-->");
      else if (this.s.startsWith("<!DOCTYPE", this.i)) {
        const end = this.s.indexOf(">", this.i);
        if (end < 0 || this.s.slice(this.i, end).includes("[")) this.fail("unsupported DOCTYPE");
        this.i = end + 1;
      } else return;
    }
  }

  private ws(): void {
    while (this.i < this.s.length && " \t\r\n".includes(this.s[this.i])) this.i++;
  }

  private skipTo(end: string): void {
    const j = this.s.indexOf(end, this.i);
    if (j < 0) this.fail(`unterminated ${end}`);
    this.i = j + end.length;
  }

  private name(): string {
    const start = this.i;
    if (this.i >= this.s.length || !NAME_START.test(this.s[this.i])) this.fail("expected a name");
    this.i++;
    while (this.i < this.s.length && NAME_CHAR.test(this.s[this.i])) this.i++;
    return this.s.slice(start, this.i);
  }

  private element(parentScope: Map<string, string>): XmlElement {
    this.i++; // '<'
    const qname = this.name();
    const rawAttrs: [string, string][] = [];
    let scope = parentScope;
    for (;;) {
      this.ws();
      if (this.s.startsWith("/>", this.i) || this.s.startsWith(">", this.i)) break;
      const an = this.name();
      this.ws();
      if (this.s[this.i] !== "=") this.fail("expected '='");
      this.i++;
      this.ws();
      const q = this.s[this.i];
      if (q !== '"' && q !== "'") this.fail("expected a quoted attribute value");
      const end = this.s.indexOf(q, this.i + 1);
      if (end < 0) this.fail("unterminated attribute value");
      const value = this.unescape(this.s.slice(this.i + 1, end));
      this.i = end + 1;
      if (an === "xmlns" || an.startsWith("xmlns:")) {
        if (scope === parentScope) scope = new Map(parentScope);
        scope.set(an === "xmlns" ? "" : an.slice(6), value);
      } else rawAttrs.push([an, value]);
    }
    const [ns, local] = this.resolve(qname, scope, true);
    const el = new XmlElement(ns ?? "", local);
    for (const [an, v] of rawAttrs) {
      const [aNs, aLocal] = this.resolve(an, scope, false);
      el.attrs.push([aNs, aLocal, v]);
    }
    if (this.s.startsWith("/>", this.i)) {
      this.i += 2;
      el.text = "";
      return el;
    }
    this.i++; // '>'
    let text = "";
    for (;;) {
      if (this.i >= this.s.length) this.fail(`unterminated element <${qname}>`);
      if (this.s[this.i] === "<") {
        if (this.s.startsWith("</", this.i)) {
          this.i += 2;
          const close = this.name();
          if (close !== qname) this.fail(`</${close}> closes <${qname}>`);
          this.ws();
          if (this.s[this.i] !== ">") this.fail("expected '>'");
          this.i++;
          break;
        }
        if (this.s.startsWith("<!--", this.i)) this.skipTo("-->");
        else if (this.s.startsWith("<?", this.i)) this.skipTo("?>");
        else if (this.s.startsWith("<![CDATA[", this.i)) {
          const j = this.s.indexOf("]]>", this.i);
          if (j < 0) this.fail("unterminated CDATA");
          text += this.s.slice(this.i + 9, j);
          this.i = j + 3;
        } else el.children.push(this.element(scope));
      } else {
        const j = this.s.indexOf("<", this.i);
        const end = j < 0 ? this.s.length : j;
        text += this.unescape(this.s.slice(this.i, end));
        this.i = end;
      }
    }
    // Like ElementTree-based readers: a complex element's character data is
    // not part of the model; a leaf's text is kept verbatim.
    el.text = el.children.length ? null : text;
    return el;
  }

  private resolve(qname: string, scope: Map<string, string>, isElement: boolean): [string | null, string] {
    const c = qname.indexOf(":");
    if (c < 0) return [isElement ? (scope.get("") ?? null) : null, qname];
    const prefix = qname.slice(0, c);
    const uri = scope.get(prefix);
    if (uri === undefined) this.fail(`undeclared namespace prefix ${prefix}`);
    return [uri, qname.slice(c + 1)];
  }

  private unescape(s: string): string {
    if (!s.includes("&")) return s;
    return s.replace(/&(#x[0-9A-Fa-f]+|#\d+|[A-Za-z]+);/g, (m, body: string) => {
      if (body[0] === "#") return String.fromCodePoint(body[1] === "x" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10));
      switch (body) {
        case "amp": return "&";
        case "lt": return "<";
        case "gt": return ">";
        case "quot": return '"';
        case "apos": return "'";
        default: this.fail(`unknown entity ${m}`);
      }
    });
  }
}

/** Parse a document into an `XmlElement` tree (comments and processing
 * instructions dropped, like the reference codec). */
export function parseXml(data: string | Uint8Array): XmlElement {
  const text = typeof data === "string" ? data : new TextDecoder("utf-8").decode(data);
  return new Parser(text).document();
}

// -- canonical writer ---------------------------------------------------------

function escText(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\r/g, "&#13;");
}

function escAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;")
    .replace(/\t/g, "&#9;").replace(/\n/g, "&#10;").replace(/\r/g, "&#13;");
}

/**
 * Canonical serialiser.
 *
 * Namespace rule: the model prefixes are declared once on the root (in the
 * order given). Any other namespace (open content) gets the prefix `nsN` where
 * N is the document-order index of the namespace's first appearance, and is
 * declared on every element that uses it while no ancestor has it in scope -
 * so siblings re-declare `ns0` rather than minting `ns1`.
 */
class Writer {
  private readonly foreign = new Map<string, string>(); // namespace -> nsN (document-wide)
  readonly out: string[] = [];

  private qname(ns: string | null, name: string, scope: Map<string, string>, decls: [string, string][]): string {
    if (!ns) return name;
    let p = scope.get(ns);
    if (p === undefined) {
      p = this.foreign.get(ns);
      if (p === undefined) {
        p = `ns${this.foreign.size}`;
        this.foreign.set(ns, p);
      }
      scope.set(ns, p);
      decls.push([p, ns]);
    }
    return `${p}:${name}`;
  }

  element(el: XmlElement, depth: number, parentScope: Map<string, string>, rootDecls: [string, string][] | null): void {
    const scope = new Map(parentScope);
    const decls: [string, string][] = rootDecls ? [...rootDecls] : [];
    const tag = this.qname(el.ns, el.name, scope, decls);
    const attrs = el.attrs.map(([ns, name, value]) => [this.qname(ns, name, scope, decls), value] as const);
    const parts = [tag, ...decls.map(([p, uri]) => `xmlns:${p}="${escAttr(uri)}"`), ...attrs.map(([q, v]) => `${q}="${escAttr(v)}"`)];
    const ind = "  ".repeat(depth);
    const start = parts.join(" ");
    if (el.children.length) {
      this.out.push(`${ind}<${start}>\n`);
      for (const c of el.children) this.element(c, depth + 1, scope, null);
      this.out.push(`${ind}</${tag}>\n`);
    } else if (el.text !== null) {
      this.out.push(`${ind}<${start}>${escText(el.text)}</${tag}>\n`);
    } else {
      this.out.push(`${ind}<${start}/>\n`);
    }
  }
}

/** Canonical document text. `namespaces` = `{prefix: uri}` declared on the root
 * in that order (the generated codec passes the model's eml / resqml / xsi map). */
export function writeXml(root: XmlElement, namespaces: Record<string, string>): string {
  const entries = Object.entries(namespaces);
  const scope = new Map(entries.map(([p, uri]) => [uri, p] as [string, string]));
  const w = new Writer();
  w.element(root, 0, scope, entries);
  return XML_DECLARATION + w.out.join("");
}

// --------------------------------------------------------------------------- //
// Open content (xs:any): Clark-keyed nested objects <-> elements
// --------------------------------------------------------------------------- //

export function clarkKey(ns: string, name: string): string {
  return `{${ns}}${name}`; // no namespace -> `{}local`
}

function splitClark(key: string): [string, string] {
  if (!key.startsWith("{")) return ["", key];
  const j = key.indexOf("}");
  return [key.slice(1, j), key.slice(j + 1)];
}

export function openToJson(el: XmlElement): unknown {
  if (!el.children.length) return el.text ?? "";
  const out: Record<string, unknown[]> = {};
  for (const c of el.children) (out[clarkKey(c.ns, c.name)] ??= []).push(openToJson(c));
  return out;
}

export function openFromJson(el: XmlElement, value: Record<string, unknown>): void {
  for (const [key, items] of Object.entries(value)) {
    if (!key.startsWith("{")) continue;
    const [ns, name] = splitClark(key);
    for (const item of jsonList(items)) {
      const c = el.child(ns, name);
      if (typeof item === "object" && item !== null && !Array.isArray(item)) openFromJson(c, item as Record<string, unknown>);
      else c.text = jsonText(item);
    }
  }
}

export function openMembers(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) if (k.startsWith("{")) out[k] = v;
  return out;
}

export function openAdd(target: Record<string, unknown>, el: XmlElement): void {
  const key = clarkKey(el.ns, el.name);
  ((target[key] ??= []) as unknown[]).push(openToJson(el));
}
