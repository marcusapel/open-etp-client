/**
 * Display rules (port of `resqml_common.display_rules`): legends and
 * properties resolved within the object set.
 */
import { ModelIndex } from "./ModelIndex";
import { asList, byUuid, Corpus, Finding300, isObj, Obj, typeOf, uuidOf } from "./common";
import { nodesOf, refUuid, repr } from "./typedWalk";

type ByUuid = Map<string, Obj>;

const F = (rid: string, cls: string, obj: Obj, xpath: string, value: string): Finding300 =>
    ({ ruleId: rid, objectType: cls, uuid: uuidOf(obj), xpath, value });

function isAny(obj: Obj | undefined, index: ModelIndex, classes: string[]): boolean {
    const t = obj ? typeOf(obj) : null;
    return !!t && classes.some(c => index.isA(t, c));
}

const channels = (style: Obj, cls: string, index: ModelIndex, p: any) => nodesOf(style, cls, index, p.channel_class);

export function checkColormapKind(style: Obj, cls: string, index: ModelIndex, byU: ByUuid, p: any, rid: string): Finding300[] {
    const out: Finding300[] = [];
    const targets = asList(style[p.target_attr]).map(refUuid);
    const ownProps = targets.filter((u): u is string => !!u && isAny(byU.get(u), index, p.discrete_properties));
    for (const [path, ch] of channels(style, cls, index, p)) {
        const cmap = byU.get(refUuid(ch[p.map_attr]) ?? "");
        if (!cmap || !index.isA(typeOf(cmap) ?? "", p.map_class)) continue;
        if (cmap[p.kind_attr] === p.discrete_kind) continue;
        const mapping = isObj(ch[p.mapping_attr]) ? ch[p.mapping_attr] : {};
        const propUuid = refUuid(mapping[p.property_attr]);
        let discrete: boolean, who: string;
        if (propUuid) {
            discrete = isAny(byU.get(propUuid), index, p.discrete_properties);
            who = propUuid;
        } else {
            discrete = ownProps.length > 0 && ownProps.length === targets.filter(Boolean).length;
            who = ownProps.join(", ");
        }
        if (discrete) {
            out.push(F(rid, cls, style, `${path}.${p.map_attr}`, `ColorMap ${uuidOf(cmap)} is ${cmap[p.kind_attr]} but colours categorical / discrete property ${who}: a discrete legend is expected`));
        }
    }
    return out;
}

export function checkColormapClip(style: Obj, cls: string, index: ModelIndex, byU: ByUuid, p: any, rid: string): Finding300[] {
    const out: Finding300[] = [];
    for (const [path, ch] of channels(style, cls, index, p)) {
        const cmap = byU.get(refUuid(ch[p.map_attr]) ?? "");
        if (!cmap || !index.isA(typeOf(cmap) ?? "", p.map_class)) continue;
        const mapping = isObj(ch[p.mapping_attr]) ? ch[p.mapping_attr] : {};
        for (const clip of p.clips) {
            if (cmap[clip.color] !== null && cmap[clip.color] !== undefined && (mapping[clip.bound] === null || mapping[clip.bound] === undefined)) {
                out.push(F(rid, cls, style, `${path}.${p.mapping_attr}.${clip.bound}`, `ColorMap ${uuidOf(cmap)} has ${clip.color} but the mapping states no ${clip.bound}: the clip is undefined`));
            }
        }
    }
    return out;
}

export function checkStylePerViewer(styles: Obj[], clsOf: Map<string, string>, p: any, rid: string): Finding300[] {
    const groups = new Map<string, { target: string; key: unknown[]; members: Obj[] }>();
    for (const s of styles) {
        const key = (p.key_attrs as string[]).map(a => s[a] ?? null);
        for (const t of asList(s[p.target_attr])) {
            const u = refUuid(t);
            if (!u) continue;
            const gk = JSON.stringify([u, ...key]);
            if (!groups.has(gk)) groups.set(gk, { target: u, key, members: [] });
            groups.get(gk)!.members.push(s);
        }
    }
    const out: Finding300[] = [];
    for (const { target, key, members } of [...groups.values()].sort((a, b) => a.target.localeCompare(b.target))) {
        if (members.length < 2) continue;
        const viewer = (p.key_attrs as string[]).map((a, i) => `${a}=${repr(key[i])}`).join(", ");
        const ids = members.map(m => uuidOf(m) ?? "").sort();
        for (const s of members) {
            out.push(F(rid, clsOf.get(uuidOf(s) ?? "") ?? "", s, p.target_attr, `${members.length} DisplayStyles ([${ids.map(x => `'${x}'`).join(", ")}]) decorate target ${target} for ${viewer}: a viewer cannot pick - merge them or state distinct ${p.key_attrs.join(" / ")}`));
        }
    }
    return out;
}

export const DISPLAY_HANDLERS = ["colormap_kind_for_property", "colormap_clip_has_range", "display_style_per_viewer"];

export function checkDisplay(corpus: Corpus, handler: string, all: Array<{ id: string; handler?: string; params?: any }>): Finding300[] {
    const objs = corpus.objects.filter(o => isObj(o) && typeOf(o));
    const byU = byUuid(objs);
    const out: Finding300[] = [];
    const { index } = corpus;
    // the DisplayStyle class is stated once, on the viewer / kind rows (Python `_cached` style_cls)
    const styleCls = all.find(r => DISPLAY_HANDLERS.includes(r.handler ?? "") && r.params?.style_class)?.params?.style_class;
    if (!styleCls) return out;
    for (const r of all.filter(r => r.handler === handler)) {
        const p = r.params ?? {};
        const styles: Obj[] = [];
        const clsOf = new Map<string, string>();
        for (const o of objs) {
            const cls = typeOf(o)!;
            if (!index.isA(cls, styleCls)) continue;
            styles.push(o);
            clsOf.set(uuidOf(o) ?? "", cls);
            if (handler === "colormap_kind_for_property") out.push(...checkColormapKind(o, cls, index, byU, p, r.id));
            else if (handler === "colormap_clip_has_range") out.push(...checkColormapClip(o, cls, index, byU, p, r.id));
        }
        if (handler === "display_style_per_viewer" && styles.length) out.push(...checkStylePerViewer(styles, clsOf, p, r.id));
    }
    return out;
}
