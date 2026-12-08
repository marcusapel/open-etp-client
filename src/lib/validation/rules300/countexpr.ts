/**
 * Integer count expressions over object attributes (port of
 * `resqml_common.countexpr`): dotted attribute names, integer literals,
 * `+ - *` and parentheses. Evaluation is total - any operand that does not
 * resolve to an integer makes the whole expression null ("unevaluated").
 */
import { getPath } from "./typedWalk";

export type Lookup = (name: string) => unknown;

type Tok = { t: "num"; v: number } | { t: "name"; v: string } | { t: "op"; v: string };

function tokenize(expr: string): Tok[] {
    const out: Tok[] = [];
    const re = /\s*(?:(\d+)|([A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*)|([+\-*()]))/y;
    let i = 0;
    while (i < expr.length) {
        re.lastIndex = i;
        const m = re.exec(expr);
        if (!m) {
            if (/^\s*$/.test(expr.slice(i))) break;
            throw new Error(`unsupported term in count expression '${expr}' at ${i}`);
        }
        if (m[1] !== undefined) out.push({ t: "num", v: Number(m[1]) });
        else if (m[2] !== undefined) out.push({ t: "name", v: m[2] });
        else out.push({ t: "op", v: m[3] });
        i = re.lastIndex;
    }
    return out;
}

type Node = { k: "num"; v: number } | { k: "name"; v: string } | { k: "bin"; op: string; l: Node; r: Node } | { k: "neg"; e: Node };

function parse(expr: string): Node {
    const toks = tokenize(expr);
    let p = 0;
    const peek = () => toks[p];
    const take = () => toks[p++];
    const primary = (): Node => {
        const t = take();
        if (!t) throw new Error(`unsupported term in count expression '${expr}'`);
        if (t.t === "num") return { k: "num", v: t.v };
        if (t.t === "name") return { k: "name", v: t.v };
        if (t.v === "(") {
            const e = sum();
            const c = take();
            if (!c || c.v !== ")") throw new Error(`unbalanced parentheses in '${expr}'`);
            return e;
        }
        if (t.v === "-") return { k: "neg", e: primary() };
        throw new Error(`unsupported term in count expression '${expr}'`);
    };
    const product = (): Node => {
        let l = primary();
        while (peek()?.t === "op" && peek().v === "*") { take(); l = { k: "bin", op: "*", l, r: primary() }; }
        return l;
    };
    const sum = (): Node => {
        let l = product();
        while (peek()?.t === "op" && (peek().v === "+" || peek().v === "-")) {
            const op = take().v as string;
            l = { k: "bin", op, l, r: product() };
        }
        return l;
    };
    const e = sum();
    if (p !== toks.length) throw new Error(`unsupported term in count expression '${expr}'`);
    return e;
}

const asInt = (v: unknown): number | null => (typeof v === "number" && Number.isInteger(v) ? v : null);

/** Maximal dotted attribute paths referenced by `expr`, in order of first use. */
export function names(expr: string): string[] {
    const out: string[] = [];
    const walk = (n: Node): void => {
        if (n.k === "name") { if (!out.includes(n.v)) out.push(n.v); return; }
        if (n.k === "bin") { walk(n.l); walk(n.r); }
        if (n.k === "neg") walk(n.e);
    };
    walk(parse(expr));
    return out;
}

/** Integer value of `expr`, null when any operand is absent or not an integer. */
export function evaluate(expr: string, lookup: Lookup): number | null {
    const ev = (n: Node): number | null => {
        switch (n.k) {
            case "num": return n.v;
            case "name": return asInt(lookup(n.v));
            case "neg": { const v = ev(n.e); return v === null ? null : -v; }
            case "bin": {
                const a = ev(n.l), b = ev(n.r);
                if (a === null || b === null) return null;
                return n.op === "+" ? a + b : n.op === "-" ? a - b : a * b;
            }
        }
    };
    return ev(parse(expr));
}

/** Lookup resolving a dotted path below a nested object. */
export function attributeLookup(node: unknown): Lookup {
    return (path: string) => getPath(node, path);
}
