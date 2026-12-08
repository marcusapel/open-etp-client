/**
 * Element rules (port of `resqml_common.element_rules`):
 * `inherited_element_values` (reading.inherited-value-only-if-different) and
 * `sealed_contact_patch_arity` (surface.sealed-contact-arity).
 */
import { ModelIndex } from "./ModelIndex";
import { asList, Corpus, Finding300, isObj, Obj, typeOf, uuidOf } from "./common";

const F = (rid: string, obj: Obj, xpath: string, value: string): Finding300 =>
    ({ ruleId: rid, objectType: typeOf(obj), uuid: uuidOf(obj), xpath, value });

const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** Every dict row of a list member stating an inherited attribute equal to the owner's. */
export function checkInheritedValues(obj: Obj, attrs: string[], rid: string): Finding300[] {
    const out: Finding300[] = [];
    for (const [member, rows] of Object.entries(obj)) {
        if (!Array.isArray(rows)) continue;
        rows.forEach((row, i) => {
            if (!isObj(row)) return;
            for (const a of attrs) {
                if (a in row && a in obj && same(row[a], obj[a])) {
                    out.push(F(rid, obj, `${member}[${i}].${a}`, `repeats the owner's ${a}: an inherited element value is stated only where it differs (absent = the owner's)`));
                }
            }
        });
    }
    return out;
}

export function checkSealedContacts(obj: Obj, index: ModelIndex, p: any, rid: string): Finding300[] {
    const otype = typeOf(obj);
    if (!otype || !index.attr(otype, p.contact_attr)) return [];
    const out: Finding300[] = [];
    const ownerSealed = index.isA(otype, p.sealed_owner);
    const sealedMembers: string[] = p.sealed_members, nonsealed: string[] = p.nonsealed_members;
    asList(obj[p.contact_attr]).forEach((c, i) => {
        if (!isObj(c)) return;
        const stated = sealedMembers.filter(m => c[m] !== null && c[m] !== undefined);
        if (!(ownerSealed || stated.length)) return;
        const why = ownerSealed ? `owner is a ${p.sealed_owner}` : `states ${stated.join("/")}`;
        const where = `${p.contact_attr}[${i}]`;
        const patches = c[p.patch_attr] ?? [];
        const n = Array.isArray(patches) ? patches.length : 1;
        if (n < p.min_patches) {
            out.push(F(rid, obj, `${where}.${p.patch_attr}`, `sealed contact (${why}) joins ${n} patch(es); at least ${p.min_patches} participating patches are required`));
        }
        for (const m of nonsealed) {
            if (c[m] !== null && c[m] !== undefined) {
                out.push(F(rid, obj, `${where}.${m}`, `sealed contact (${why}) states ${m}: its geometry is the shared patches, never one of its own`));
            }
        }
    });
    return out;
}

export function checkElements(corpus: Corpus, handler: string, rules: Array<{ id: string; params?: any }>): Finding300[] {
    const out: Finding300[] = [];
    for (const o of corpus.objects) {
        if (!isObj(o)) continue;
        for (const r of rules) {
            if (handler === "inherited_element_values") out.push(...checkInheritedValues(o, r.params?.attributes ?? [], r.id));
            else if (handler === "sealed_contact_patch_arity" && r.params) out.push(...checkSealedContacts(o, corpus.index, r.params, r.id));
        }
    }
    return out;
}
