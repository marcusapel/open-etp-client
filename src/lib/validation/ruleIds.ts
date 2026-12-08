/**
 * Canonical registry rule ids. The registry (`resqml_rules.json`) names every
 * rule by a dotted id and lists its legacy codes under `aliases` (D01, E06,
 * S20 ...). Imperative checks may still report a legacy code; every finding is
 * canonicalised through this one table so consumers and the conformance
 * vectors see the registry id only.
 */
import registryJson from "./resqml_rules.json";

const ALIASES: Map<string, string> = new Map();
for (const r of (registryJson as { rules: Array<{ id: string; aliases?: string[] }> }).rules) {
    for (const a of r.aliases ?? []) ALIASES.set(a, r.id);
}

/** Registry id of `id` (itself when already canonical or unknown). */
export function canonicalRuleId(id: string): string {
    return ALIASES.get(id) ?? id;
}

/** `[ALIAS] text` -> `[rule.id] text`; other messages unchanged. */
export function canonicalMessage(message: string): string {
    const m = /^\[([^\]\s]+)\]/.exec(message);
    if (!m) return message;
    const id = canonicalRuleId(m[1]);
    return id === m[1] ? message : `[${id}]${message.slice(m[0].length)}`;
}
