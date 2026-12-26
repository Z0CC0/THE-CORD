/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The message half of Testcord's Exporter by sirphantom89 (src/testcordplugins/exporter/index.tsx, GPL-3.0-or-later):
// the message shape and the builders of the 9 formats. Changes: the options read the export* keys of ../settings;
// the HTML page escapes everything it prints, takes only http(s) links, can't run scripts and loads pictures and
// videos from Discord's hosts only (embed pictures through Discord's proxy), since all of that is written by other
// people; every record is brought to the expected types first (tidy) and one that can't be read is left out alone;
// escapeCsv defuses text that a spreadsheet would run as a formula; YAML strings are always quoted; cached embeds
// and replies are read where Discord's client keeps them (rawTitle, rawDescription, the message store).

import { MessageStore } from "@webpack/common";

import { settings } from "../settings";

export interface RichMessage {
    id: string;
    timestamp: string;
    editedAt?: string;
    authorId: string;
    authorName: string;
    authorAvatar: string | null;
    authorGlobalName?: string;
    content: string;
    attachments: Array<{ url: string; filename: string; size: number; contentType: string; }>;
    embeds: Array<{ title?: string; description?: string; url?: string; image?: string; type: string; }>;
    stickers: Array<{ name: string; id: string; }>;
    reactions: Array<{ emoji: string; count: number; }>;
    referencedMessage?: { id: string; authorName: string; content: string; };
    pinned: boolean;
    type: number;
    components: any[];
    deleted?: boolean;
}

/** Discord's proxied copy of an embed picture: the client spells it proxyURL, the API and Rivela's log proxy_url. */
export const proxyOf = (media: any): string | undefined => media?.proxyURL ?? media?.proxy_url ?? undefined;

/** A message as Discord's client keeps it in memory, or as Rivela's log stores it (the API shape). */
export function fromCachedMessage(m: any, deleted: boolean): RichMessage {
    // the client keeps only the ids of the message replied to: author and text are in the store while it is loaded
    const pointer = m.messageReference ?? m.message_reference;
    const ref = m.referenced_message
        ?? (pointer?.message_id ? MessageStore.getMessage(pointer.channel_id ?? m.channel_id, pointer.message_id) : undefined)
        ?? pointer;
    return {
        id: m.id,
        timestamp: m.timestamp instanceof Date ? m.timestamp.toISOString() : (m.timestamp || new Date().toISOString()),
        editedAt: m.editedTimestamp instanceof Date ? m.editedTimestamp.toISOString() : (m.editedTimestamp || m.edited_timestamp),
        authorId: m.author?.id ?? "0",
        authorName: m.author?.globalName ?? m.author?.username ?? "Unknown",
        authorGlobalName: m.author?.globalName ?? undefined,
        authorAvatar: m.author?.avatar ?? null,
        content: m.content ?? "",
        attachments: (m.attachments ?? []).map((a: any) => ({
            url: a.url ?? a.oldUrl ?? "", filename: a.filename ?? "file", size: a.size ?? 0,
            contentType: a.content_type ?? "application/octet-stream",
        })),
        embeds: (m.embeds ?? []).map((e: any) => ({
            title: e.rawTitle ?? e.title, description: e.rawDescription ?? e.description, url: e.url,
            image: proxyOf(e.image) ?? proxyOf(e.thumbnail), type: e.type ?? "rich",
        })),
        stickers: (m.sticker_items ?? m.stickerItems ?? m.stickers ?? []).map((s: any) => ({ name: s.name, id: s.id })),
        reactions: (m.reactions ?? []).map((r: any) => ({ emoji: r.emoji?.name ?? r.emoji?.id, count: r.count })),
        referencedMessage: ref ? {
            id: ref.message_id ?? ref.id ?? "0",
            authorName: ref.author?.username ?? "Unknown",
            content: (ref.content ?? "").slice(0, 100),
        } : undefined,
        pinned: m.pinned ?? false,
        type: m.type ?? 0,
        components: m.components ?? [],
        deleted,
    };
}

const text = (v: unknown): string => typeof v === "string" ? v : v == null ? "" : String(v);
const optional = (v: unknown): string | undefined => v == null || v === "" ? undefined : text(v);
const list = (v: unknown): any[] => Array.isArray(v) ? v : [];

/**
 * Every field as the type the builders count on. Rivela's log can be imported from a file, so a record can hold
 * anything; one that can't be read throws here and buildFile leaves it out, alone.
 */
function tidy(m: RichMessage): RichMessage {
    return {
        id: text(m.id),
        timestamp: text(m.timestamp),
        editedAt: optional(m.editedAt),
        authorId: text(m.authorId),
        authorName: text(m.authorName),
        authorAvatar: optional(m.authorAvatar) ?? null,
        authorGlobalName: optional(m.authorGlobalName),
        content: text(m.content),
        attachments: list(m.attachments).map(a => ({
            url: text(a.url), filename: text(a.filename), size: Number(a.size) || 0, contentType: text(a.contentType),
        })),
        embeds: list(m.embeds).map(e => ({
            title: optional(e.title), description: optional(e.description), url: optional(e.url),
            image: optional(e.image), type: text(e.type),
        })),
        stickers: list(m.stickers).map(s => ({ name: text(s.name), id: text(s.id) })),
        reactions: list(m.reactions).map(r => ({ emoji: text(r.emoji), count: Number(r.count) || 0 })),
        referencedMessage: m.referencedMessage ? {
            id: text(m.referencedMessage.id),
            authorName: text(m.referencedMessage.authorName),
            content: text(m.referencedMessage.content),
        } : undefined,
        pinned: !!m.pinned,
        type: Number(m.type) || 0,
        // through JSON and back: what doesn't survive the trip would break the JSON and YAML files
        components: list(m.components).length ? JSON.parse(JSON.stringify(m.components)) : [],
        deleted: !!m.deleted,
    };
}

// ── Helpers ──
function getMediaType(url: string, ct: string): "image" | "video" | "audio" | "file" {
    if (ct.startsWith("image/") || /\.(jpg|jpeg|png|gif|webp|avif|svg)(\?|$)/i.test(url)) return "image";
    if (ct.startsWith("video/") || /\.(mp4|webm|mov|avi|mkv)(\?|$)/i.test(url)) return "video";
    if (ct.startsWith("audio/") || /\.(mp3|ogg|wav|flac|m4a)(\?|$)/i.test(url)) return "audio";
    return "file";
}

function formatSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function escapeXml(str: any): string {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

function escapeCsv(val: any): string {
    let s = String(val ?? "");
    // a spreadsheet would run a message that starts like a formula
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
}

/** Only web links reach the exported page: an embed can carry anything. */
function safeUrl(url: unknown): string {
    const s = String(url ?? "");
    return /^https?:\/\//i.test(s) ? escapeXml(s) : "";
}

function toYamlString(obj: any, indent = 0): string {
    const spaces = " ".repeat(indent);
    if (obj === null || obj === undefined) return "null";
    if (typeof obj === "boolean" || typeof obj === "number") return String(obj);
    // always quoted: bare, an id loses digits as a number and "- hi", "[", "true" or "123" change type or break
    // the file. A JSON string is a valid YAML double-quoted one.
    if (typeof obj === "string") return JSON.stringify(obj);
    if (Array.isArray(obj)) {
        if (obj.length === 0) return "[]";
        return obj.map(item => `${spaces}- ${toYamlString(item, indent + 2).trimStart()}`).join("\n");
    }
    if (typeof obj === "object") {
        const keys = Object.keys(obj);
        if (keys.length === 0) return "{}";
        return keys.map(k => {
            const val = obj[k];
            if (typeof val === "object" && val !== null && !Array.isArray(val) && Object.keys(val).length > 0) {
                return `${spaces}${k}:\n${toYamlString(val, indent + 2)}`;
            }
            if (Array.isArray(val) && val.length > 0) {
                return `${spaces}${k}:\n${toYamlString(val, indent + 2)}`;
            }
            return `${spaces}${k}: ${toYamlString(val, indent + 2)}`;
        }).join("\n");
    }
    return String(obj);
}

// ── Generators for 9 Formats ──

// 1. MESSAGES BUILDERS

// The page loads nothing by itself except pictures, videos and sounds from Discord's own hosts: a link somebody
// posted can't make the reader's browser call a host of their choice. Links still open when clicked.
const PAGE_CSP = "default-src 'none'; img-src https://cdn.discordapp.com https://*.discordapp.net; media-src https://cdn.discordapp.com https://*.discordapp.net; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'";
function buildMessagesHtml(messages: RichMessage[], channelName: string): string {
    const rows = messages.map(m => {
        const d = new Date(m.timestamp).toLocaleString();
        const edited = m.editedAt ? "<span class=\"edited\">(edited)</span>" : "";
        const pinned = m.pinned ? "<span class=\"pin\">[pinned]</span>" : "";
        // id and hash go into the address only when they look like an id and a hash: nothing is left to escape
        const idOk = /^\d+$/.test(m.authorId);
        const avatarUrl = idOk && /^\w+$/.test(m.authorAvatar ?? "")
            ? `https://cdn.discordapp.com/avatars/${m.authorId}/${m.authorAvatar}.webp?size=32`
            : `https://cdn.discordapp.com/embed/avatars/${idOk ? Number((BigInt(m.authorId) >> 22n) % 6n) : 0}.png`;
        const replyHtml = m.referencedMessage
            ? `<div class="reply"><b>${escapeXml(m.referencedMessage.authorName)}</b>: ${escapeXml(m.referencedMessage.content)}</div>`
            : "";
        const mediaHtml = settings.store.exportMedia ? m.attachments.map(a => {
            const t_type = getMediaType(a.url, a.contentType);
            if (t_type === "image") return `<div class="media"><img src="${safeUrl(a.url)}" alt="${escapeXml(a.filename)}" loading="lazy"><div class="media-name">${escapeXml(a.filename)} (${formatSize(a.size)})</div></div>`;
            if (t_type === "video") return `<div class="media"><video src="${safeUrl(a.url)}" controls preload="none"></video><div class="media-name">${escapeXml(a.filename)}</div></div>`;
            if (t_type === "audio") return `<div class="media"><audio src="${safeUrl(a.url)}" controls></audio><div class="media-name">${escapeXml(a.filename)}</div></div>`;
            return `<div class="attachment"><a href="${safeUrl(a.url)}" target="_blank">${escapeXml(a.filename)}</a> <span class="size">${formatSize(a.size)}</span></div>`;
        }).join("") : "";
        const embedHtml = settings.store.exportEmbeds ? m.embeds.map(e => {
            let html = '<div class="embed">';
            if (e.title) html += `<div class="embed-title">${escapeXml(e.title)}</div>`;
            if (e.description) html += `<div class="embed-desc">${escapeXml(e.description.slice(0, 300))}</div>`;
            if (e.image) html += `<img src="${safeUrl(e.image)}" class="embed-img" loading="lazy">`;
            if (e.url) html += `<a href="${safeUrl(e.url)}" target="_blank" class="embed-url">${escapeXml(e.url)}</a>`;
            return html + "</div>";
        }).join("") : "";
        const stickerHtml = settings.store.exportReactions ? m.stickers.map(s => `<span class="sticker">${escapeXml(s.name)}</span>`).join("") : "";
        const reactHtml = (settings.store.exportReactions && m.reactions.length)
            ? `<div class="reactions">${m.reactions.map(r => `<span class="reaction">${escapeXml(r.emoji)} ${escapeXml(r.count)}</span>`).join("")}</div>` : "";
        const content = m.content ? `<div class="content">${escapeXml(m.content).replace(/\n/g, "<br>")}</div>` : "";
        const msgClass = m.deleted ? "msg deleted" : "msg";
        return `<div class="${msgClass}">${replyHtml}<div class="msg-header">${settings.store.exportIcons ? `<img src="${avatarUrl}" class="avatar">` : ""}<span class="author">${escapeXml(m.authorName)}</span><span class="ts">${d}</span>${edited}${pinned}</div>${content}${mediaHtml}${embedHtml}${stickerHtml}${reactHtml}</div>`;
    }).join("");

    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="${PAGE_CSP}"><title>Export — ${escapeXml(channelName)}</title>
<style>*{box-sizing:border-box;margin:0;padding:0}body{background:#1e1f22;color:#dbdee1;font-family:system-ui,-apple-system,sans-serif;padding:20px;max-width:920px;margin:0 auto}h1{color:#5865f2;margin-bottom:4px}.meta{color:#949ba4;font-size:13px;margin-bottom:24px}.msg.deleted{background-color:rgba(240,71,71,0.1);border-left:2px solid #f04747}.msg{padding:10px 12px;border-radius:4px;margin-bottom:2px}.msg:hover{background:rgba(255,255,255,0.04)}.msg-header{display:flex;align-items:center;gap:8px;margin-bottom:4px}.avatar{width:32px;height:32px;border-radius:50%}.author{font-weight:700;color:#f2f3f5;font-size:14px}.ts{font-size:11px;color:#949ba4;margin-left:4px}.edited,.pin{font-size:10px;color:#949ba4;margin-left:4px}.reply{font-size:12px;color:#949ba4;padding:4px 8px;border-left:3px solid #4f545c;margin-bottom:6px;background:rgba(255,255,255,0.03)}.content{font-size:14px;line-height:1.5;color:#dbdee1;white-space:pre-wrap;word-break:break-word;margin-bottom:4px}.media{margin:6px 0}.media img,.media video{max-width:420px;max-height:320px;border-radius:8px;display:block}.media-name{font-size:11px;color:#949ba4;margin-top:2px}.attachment{padding:6px 10px;background:rgba(0,0,0,0.2);border-radius:4px;margin:4px 0;display:inline-block}.attachment a{color:#00aff4;text-decoration:none}.embed{border-left:4px solid #5865f2;background:rgba(255,255,255,0.04);border-radius:0 4px 4px 0;padding:8px 12px;margin:6px 0}.embed-title{font-weight:700;color:#00aff4;margin-bottom:4px}.embed-desc{font-size:13px;color:#dbdee1}.embed-img{max-width:300px;border-radius:4px;margin-top:6px}.embed-url{font-size:12px;color:#00aff4;display:block;margin-top:4px;text-decoration:none}.sticker{font-size:12px;color:#b5bac1;background:rgba(255,255,255,0.06);border-radius:4px;padding:2px 6px;margin:2px}.reactions{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.reaction{background:rgba(255,255,255,0.08);border-radius:8px;padding:2px 8px;font-size:12px}audio{width:300px;margin-top:4px}</style>
</head><body><h1>${escapeXml(channelName)}</h1><p class="meta">Exported on ${new Date().toLocaleString()} · ${messages.length} messages</p>${rows}</body></html>`;
}

function buildMessagesTxt(messages: RichMessage[], channelName: string): string {
    const lines = [`=== Export Messages — ${channelName} ===`, `Exported on ${new Date().toLocaleString()}`, `Total: ${messages.length} messages`, ""];
    for (const m of messages) {
        const d = new Date(m.timestamp).toLocaleString();
        if (m.referencedMessage) lines.push(`  > [${m.referencedMessage.authorName}]: ${m.referencedMessage.content}`);
        lines.push(`[${d}]${m.editedAt ? " (edited)" : ""}${m.deleted ? " [DELETED]" : ""} ${m.authorName}: ${m.content}`);
        if (settings.store.exportMedia) {
            for (const a of m.attachments) lines.push(`  [${getMediaType(a.url, a.contentType).toUpperCase()}] ${a.filename} (${formatSize(a.size)}) — ${a.url}`);
        }
        if (settings.store.exportEmbeds) {
            for (const e of m.embeds) { if (e.url) lines.push(`  [LINK] ${e.title ?? "Embed"}: ${e.url}`); }
        }
        if (settings.store.exportReactions) {
            for (const s of m.stickers) lines.push(`  [STICKER] ${s.name}`);
            if (m.reactions.length) lines.push(`  ${m.reactions.map(r => `${r.emoji} x${r.count}`).join(" ")}`);
        }
    }
    return lines.join("\n");
}

function buildMessagesMd(messages: RichMessage[], channelName: string): string {
    const lines = [`# Export Messages — ${channelName}`, `> Exported on ${new Date().toLocaleString()} · **${messages.length} messages**`, ""];
    for (const m of messages) {
        const d = new Date(m.timestamp).toLocaleString();
        if (m.referencedMessage) lines.push(`> **${m.referencedMessage.authorName}**: ${m.referencedMessage.content}`);
        lines.push(`**${m.authorName}** — *${d}*${m.editedAt ? " *(edited)*" : ""}${m.pinned ? " *[pinned]*" : ""}${m.deleted ? " **[DELETED]**" : ""}`);
        if (m.content) lines.push(m.content);
        if (settings.store.exportMedia) {
            for (const a of m.attachments) lines.push(`[${a.filename}](${a.url}) *(${formatSize(a.size)})*`);
        }
        if (settings.store.exportEmbeds) {
            for (const e of m.embeds) { if (e.url) lines.push(`[${e.title ?? "Link"}](${e.url})`); }
        }
        if (settings.store.exportReactions) {
            for (const s of m.stickers) lines.push(`*Sticker: ${s.name}*`);
            if (m.reactions.length) lines.push(m.reactions.map(r => `${r.emoji} \`${r.count}\``).join(" "));
        }
        lines.push("");
    }
    return lines.join("\n");
}

function buildMessagesJson(messages: RichMessage[], channelName: string): string {
    return JSON.stringify({ channel: channelName, exportedAt: new Date().toISOString(), count: messages.length, messages }, null, 2);
}

function buildMessagesJsonl(messages: RichMessage[]): string {
    return messages.map(m => JSON.stringify(m)).join("\n");
}

function buildMessagesCsv(messages: RichMessage[]): string {
    const rows = [["ID", "Timestamp", "EditedAt", "AuthorID", "AuthorName", "Content", "Attachments", "Embeds", "Stickers", "Reactions", "ReplyTo", "Pinned", "Deleted"]];
    for (const m of messages) {
        rows.push([
            m.id, m.timestamp, m.editedAt ?? "", m.authorId, m.authorName, m.content,
            m.attachments.map(a => a.url).join("|"), m.embeds.map(e => e.url ?? e.title ?? "").join("|"),
            m.stickers.map(s => s.name).join("|"), m.reactions.map(r => `${r.emoji}:${r.count}`).join("|"),
            m.referencedMessage?.id ?? "", m.pinned ? "yes" : "no", m.deleted ? "yes" : "no"
        ]);
    }
    return rows.map(r => r.map(escapeCsv).join(",")).join("\n");
}

function buildMessagesXml(messages: RichMessage[], channelName: string): string {
    const lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<exporter type="messages">',
        `  <channel name="${escapeXml(channelName)}" exportedAt="${new Date().toISOString()}" count="${messages.length}"/>`,
        "  <messages>"
    ];
    for (const m of messages) {
        lines.push(`    <message id="${escapeXml(m.id)}" timestamp="${escapeXml(m.timestamp)}" authorId="${escapeXml(m.authorId)}" authorName="${escapeXml(m.authorName)}" deleted="${m.deleted ? "true" : "false"}">`);
        lines.push(`      <content>${escapeXml(m.content)}</content>`);
        if (m.attachments.length) {
            lines.push("      <attachments>");
            for (const a of m.attachments) lines.push(`        <attachment filename="${escapeXml(a.filename)}" size="${escapeXml(a.size)}" url="${escapeXml(a.url)}"/>`);
            lines.push("      </attachments>");
        }
        lines.push("    </message>");
    }
    lines.push("  </messages>", "</exporter>");
    return lines.join("\n");
}

function buildMessagesYaml(messages: RichMessage[], channelName: string): string {
    return toYamlString({
        exporter: {
            type: "messages",
            channelName,
            exportedAt: new Date().toISOString(),
            count: messages.length,
            messages
        }
    });
}

function buildMessagesBbcode(messages: RichMessage[], channelName: string): string {
    const lines = [`[b]Export Messages — ${channelName}[/b]`, `[i]Exported on ${new Date().toLocaleString()} · ${messages.length} messages[/i]`, ""];
    for (const m of messages) {
        const d = new Date(m.timestamp).toLocaleString();
        lines.push(`[b]${m.authorName}[/b] [color=#949ba4](${d})[/color]${m.deleted ? " [color=#f04747][DELETED][/color]" : ""}`);
        if (m.content) lines.push(m.content);
        if (settings.store.exportMedia) {
            for (const a of m.attachments) {
                if (getMediaType(a.url, a.contentType) === "image") lines.push(`[img]${a.url}[/img]`);
                else lines.push(`[url=${a.url}]${a.filename}[/url] (${formatSize(a.size)})`);
            }
        }
        lines.push("");
    }
    return lines.join("\n");
}

export type ExportFormat = "html" | "txt" | "md" | "json" | "jsonl" | "csv" | "xml" | "yaml" | "bbcode";

/** The file for one chat: content, extension, type. */
export function buildFile(format: ExportFormat, records: RichMessage[], name: string): { content: string; ext: string; mime: string; } {
    const messages = records.flatMap(m => {
        try { return [tidy(m)]; } catch { return []; }
    });
    switch (format) {
        case "txt": return { content: buildMessagesTxt(messages, name), ext: "txt", mime: "text/plain" };
        case "md": return { content: buildMessagesMd(messages, name), ext: "md", mime: "text/markdown" };
        case "json": return { content: buildMessagesJson(messages, name), ext: "json", mime: "application/json" };
        case "jsonl": return { content: buildMessagesJsonl(messages), ext: "jsonl", mime: "application/x-ndjson" };
        case "csv": return { content: buildMessagesCsv(messages), ext: "csv", mime: "text/csv" };
        case "xml": return { content: buildMessagesXml(messages, name), ext: "xml", mime: "application/xml" };
        case "yaml": return { content: buildMessagesYaml(messages, name), ext: "yaml", mime: "text/yaml" };
        case "bbcode": return { content: buildMessagesBbcode(messages, name), ext: "txt", mime: "text/plain" };
        default: return { content: buildMessagesHtml(messages, name), ext: "html", mime: "text/html" };
    }
}
