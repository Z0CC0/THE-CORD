/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The line under a message the shield has something to say about: level, why, and the two ways out
// ("Trust this domain" for good, "Dismiss" for this message). It never hides or removes anything.

import "./style.css";

import { classNameFactory } from "@utils/css";
import { Message } from "@vencord/discord-types";
import { useMemo, useState } from "@webpack/common";

import { settings } from "../settings";
import { Level } from "./detect";
import { dismiss, isDismissed, trustDomain, verdictFor } from "./state";

const cl = classNameFactory("tc-chat-scudo-");

const LABELS: Record<Exclude<Level, "none">, string> = {
    note: "Careful",
    warning: "Looks like a scam",
    danger: "Likely a scam"
};

function ShieldIcon() {
    return (
        <svg className={cl("icon")} viewBox="0 0 24 24" width={16} height={16} aria-hidden="true">
            <path
                fill="currentColor"
                d="M12 2 4 5v6c0 5.05 3.41 9.76 8 11 4.59-1.24 8-5.95 8-11V5l-8-3Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z"
            />
        </svg>
    );
}

export function ScudoAccessory({ message }: { message: Message; }) {
    const { scamShield, scamShieldFiles, scamShieldTrusted } = settings.use(["scamShield", "scamShieldFiles", "scamShieldTrusted"]);
    const [, setClosed] = useState(false);

    // messages embedded by other plugins (message link previews) are judged where they were posted
    const embedded = !!(message as any).vencordEmbeddedBy;

    const verdict = useMemo(
        () => scamShield && !embedded ? verdictFor(message) : null,
        [scamShield, scamShieldFiles, scamShieldTrusted, embedded, message.id, message.content, message.attachments, message.embeds, message.messageSnapshots]
    );

    if (!verdict || verdict.level === "none" || isDismissed(message.id)) return null;

    const { trustable } = verdict;

    return (
        <div className={cl("line", verdict.level)}>
            <ShieldIcon />
            <span className={cl("label")}>{LABELS[verdict.level]}</span>
            {verdict.reasons.slice(0, 2).map(reason => (
                <span key={reason.code} className={cl("reason")}>{reason.text}</span>
            ))}
            {trustable.slice(0, 2).map(domain => (
                <button key={domain} className={cl("action")} title={domain} onClick={() => trustDomain(domain)}>
                    {trustable.length === 1 ? "Trust this domain" : `Trust ${domain}`}
                </button>
            ))}
            <button className={cl("action")} onClick={() => { dismiss(message.id); setClosed(true); }}>
                Dismiss
            </button>
        </div>
    );
}
