/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Fast GIFs: a GIF shows at once in low quality, then sharpens.
 *
 * Tenor keeps every GIF in many sizes; the size is the 5 characters after the
 * 11 character id in the URL (media.tenor.com/<id><code>/<name>). Measured on
 * 2026-10-27 on three GIFs, e.g. aGj-frNYMFE:
 *   AAAAT  still PNG preview                  8 KB
 *   AAAP2  mp4 150 px                         15 KB
 *   AAAP1  mp4 320 px                         43 KB
 *   AAAPo  mp4 498 px (what Discord plays)    82 KB
 * A <video> playing a Tenor mp4 gets the still as poster and the 150 px mp4
 * right away; the bigger ones load in a hidden <video> and replace it when
 * they can play through, keeping the playback position.
 *
 * GIFs uploaded to Discord (<img> from media.discordapp.net) first load
 * resized to a quarter by Discord's media proxy, then the original.
 *
 * Works on the DOM (MutationObserver), so it covers the picker and the chat
 * without patching Discord's components.
 */

import { settings } from "./settings";

const TENOR_DIRECT = /^https:\/\/media\d*\.tenor\.com\/(?:m\/)?([\w-]{11})(AAA[\w-]{2})\/([^?#]*)/;
// Discord's proxy for external media: .../external/<signature>/https/media.tenor.com/<id><code>/<name>
const TENOR_PROXIED = /^https:\/\/images-ext-\d+\.discordapp\.net\/external\/[^/]+\/https\/media\d*\.tenor\.com\/(?:m\/)?([\w-]{11})(AAA[\w-]{2})\/([^?#]*)/;
const VIDEO_LADDER = ["AAAP2", "AAAP1", "AAAPo"];
const STILL = "AAAAT";

const DISCORD_GIF = /^https:\/\/media\.discordapp\.net\/attachments\/[^?#]+\.gif(\?|$)/i;

const tenorUrl = (id: string, code: string, name: string) => `https://media.tenor.com/${id}${code}/${name}`;
const withExt = (name: string, ext: string) => name.replace(/\.[a-z0-9]+$/i, "") + "." + ext;

let observer: MutationObserver | null = null;
/** the source Discord gave each element, to notice when React reuses the element for another GIF */
const original = new WeakMap<HTMLElement, string>();
/** sources set by us, to ignore the mutations we cause */
const ours = new WeakMap<HTMLElement, Set<string>>();

function setOurSrc(el: HTMLVideoElement | HTMLImageElement, url: string) {
    let set = ours.get(el);
    if (!set) ours.set(el, set = new Set());
    set.add(url);
    el.src = url;
}

/** The new source Discord put on the element, or null if there is nothing new to handle. */
function claim(el: HTMLVideoElement | HTMLImageElement) {
    const src = el.getAttribute("src");
    if (!src || ours.get(el)?.has(src) || original.get(el) === src) return null;
    original.set(el, src);
    ours.delete(el);
    return src;
}

function handleVideo(v: HTMLVideoElement) {
    const src = claim(v);
    if (!src) return;

    let m = TENOR_DIRECT.exec(src);
    if (!m && settings.store.fastGifsDirectTenor) m = TENOR_PROXIED.exec(src);
    if (!m) return;

    const [, id, code, name] = m;
    const target = VIDEO_LADDER.indexOf(code);
    // only mp4s Tenor also has smaller; an already tiny one is left alone
    if (target <= 0) return;

    if (!v.poster) v.poster = tenorUrl(id, STILL, withExt(name, "png"));

    const steps = VIDEO_LADDER.slice(0, target + 1).map(c => tenorUrl(id, c, name));
    setOurSrc(v, steps[0]);
    void v.play?.()?.catch(() => { });

    let i = 1;
    const loadNext = () => {
        if (i >= steps.length) return;
        const url = steps[i++];
        const probe = document.createElement("video");
        const done = () => {
            probe.oncanplaythrough = probe.onerror = null;
            probe.removeAttribute("src");
            probe.load();
        };
        probe.muted = true;
        probe.preload = "auto";
        probe.oncanplaythrough = () => {
            done();
            // React may have reused the element for another GIF meanwhile
            if (!v.isConnected || original.get(v) !== src) return;

            const t = v.currentTime;
            setOurSrc(v, url);
            v.currentTime = t;
            void v.play?.()?.catch(() => { });
            loadNext();
        };
        probe.onerror = () => {
            done();
            loadNext();
        };
        probe.src = url;
    };
    loadNext();
}

function handleImage(img: HTMLImageElement) {
    const src = claim(img);
    if (!src || !DISCORD_GIF.test(src)) return;

    const url = new URL(src);
    const w = Number(url.searchParams.get("width"));
    const h = Number(url.searchParams.get("height"));
    if (!w || !h || w < 160) return;

    const small = new URL(url);
    small.searchParams.set("width", String(Math.round(w / 4)));
    small.searchParams.set("height", String(Math.round(h / 4)));
    setOurSrc(img, small.toString());

    const probe = new Image();
    probe.onload = () => {
        if (img.isConnected && original.get(img) === src) setOurSrc(img, src);
    };
    probe.src = src;
}

function scan(node: Node) {
    if (node instanceof HTMLVideoElement) return handleVideo(node);
    if (node instanceof HTMLImageElement) return handleImage(node);
    if (!(node instanceof HTMLElement)) return;
    node.querySelectorAll("video").forEach(handleVideo);
    node.querySelectorAll("img").forEach(handleImage);
}

/** False while the plugin is off: the fastGifs option still fires onChange then, and must not start the observer. */
let pluginRunning = false;

export function setFastGifsRunning(on: boolean) {
    pluginRunning = on;
}

export function startFastGifs() {
    if (observer || !pluginRunning || !settings.store.fastGifs) return;
    observer = new MutationObserver(records => {
        for (const r of records) {
            if (r.type === "attributes") scan(r.target);
            else r.addedNodes.forEach(scan);
        }
    });
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
    scan(document.body);
}

export function stopFastGifs() {
    observer?.disconnect();
    observer = null;
}
