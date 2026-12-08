/**
 * Store-owned housekeeping objects.
 *
 * A store writes some objects itself on every import (open-etp-server's
 * auto-import `ActivityTemplate` "Import", fixed uuid). An EPC exported from
 * such a store carries them as ordinary objects; putting them back collides
 * with the store's own copy (keyed by uuid, resolved by (type, uuid)), so they
 * - and everything that transitively references them - are not user data and
 * are excluded from a round trip. Mirror of etplib `STORE_OWNED_UUIDS` /
 * `store_owned_closure` (rddmsmg tools/etplib).
 */

export const STORE_OWNED_UUIDS: ReadonlySet<string> = new Set(["1801db47-12c3-4f8b-8ae3-25baeb528c23"]);

const DOR_UUID_RE = /<(?:\w+:)?(?:Uuid|UUID)>\s*([0-9a-f-]{36})\s*</gi;

/** Uuids referenced from an object's XML (its own uuid is an attribute, not an element). */
export function referencedUuids(xml: string): string[] {
    return Array.from(xml.matchAll(DOR_UUID_RE), m => m[1].toLowerCase());
}

/**
 * Uuids of store-owned objects plus everything that (transitively) references
 * them, computed to a fixed point.
 */
export function storeOwnedClosure(
    objects: ReadonlyArray<{ uuid: string; xml: string }>,
    owned: ReadonlySet<string> = STORE_OWNED_UUIDS
): Set<string> {
    const excluded = new Set(objects.map(o => o.uuid.toLowerCase()).filter(u => owned.has(u)));
    const refs = objects.map(o => ({ uuid: o.uuid.toLowerCase(), refs: referencedUuids(o.xml) }));
    let changed = excluded.size > 0;
    while (changed) {
        changed = false;
        for (const { uuid, refs: r } of refs) {
            if (excluded.has(uuid)) continue;
            if (r.some(u => excluded.has(u))) {
                excluded.add(uuid);
                changed = true;
            }
        }
    }
    return excluded;
}
