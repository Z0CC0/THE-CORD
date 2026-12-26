/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/* The "what did I miss" panel. Opens only when asked: notice, keybind, /recap, the Focus button. */

import ErrorBoundary from "@components/ErrorBoundary";
import { Paragraph } from "@components/Paragraph";
import { classes } from "@utils/misc";
import { RenderModalProps } from "@vencord/discord-types";
import { Modal, NavigationRouter, openModal, ReadStateStore, useState } from "@webpack/common";
import type { ReactNode } from "react";

import { ChatGroup, Line } from "../logic";
import { chatName, cl } from "../names";
import { CountRow, currentRecap, RecapView, removeOffer } from "./tally";

const clock = (ts: number) => new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

function sinceText(ts: number) {
    const date = new Date(ts);
    const sameDay = date.toDateString() === new Date().toDateString();
    return sameDay ? clock(ts) : `${date.toLocaleDateString([], { day: "numeric", month: "short" })} ${clock(ts)}`;
}

/** A row that jumps somewhere: a click, or Enter and Space from the keyboard. */
function Jump({ className, onJump, children }: { className?: string; onJump(): void; children: ReactNode; }) {
    return (
        <div
            className={classes(cl("row"), className)}
            role="button"
            tabIndex={0}
            onClick={onJump}
            onKeyDown={e => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                onJump();
            }}
        >
            {children}
        </div>
    );
}

function Place({ channelId }: { channelId: string; }) {
    const { name, place } = chatName(channelId);
    return (
        <span className={classes(cl("where"), cl("markup"))}>
            {name}{place ? ` · ${place}` : ""}
        </span>
    );
}

const messagesLabel = (count: number) => count === 1 ? "message" : "messages";

function Pill({ count, label }: { count: number; label: string; }) {
    return (
        <span className={cl("pill")}>
            <span className={cl("markup")}>{count}</span>{" "}<span>{label}</span>
        </span>
    );
}

function Excerpt({ line }: { line: Line; }) {
    return line.excerpt
        ? <div className={classes(cl("excerpt"), cl("markup"))}>{line.excerpt}</div>
        : <div className={classes(cl("excerpt"), cl("excerpt-none"))}>No text (attachment or embed)</div>;
}

export function RecapModal({ modalProps, view }: { modalProps: RenderModalProps; view: RecapView; }) {
    const { recap } = view;

    const go = (guildId: string | null, channelId: string, messageId?: string | null) => {
        NavigationRouter.transitionTo(`/channels/${guildId ?? "@me"}/${channelId}${messageId ? "/" + messageId : ""}`);
        modalProps.onClose();
    };
    const goLine = (l: Line) => go(l.guildId, l.channelId, l.id);

    const messageRow = (l: Line, withPlace: boolean) => (
        <Jump key={l.id} onJump={() => goLine(l)}>
            <div className={cl("row-top")}>
                <b className={cl("markup")}>{l.author}</b>
                {withPlace && <Place channelId={l.channelId} />}
                <span className={classes(cl("time"), cl("markup"))}>{clock(l.ts)}</span>
            </div>
            <Excerpt line={l} />
        </Jump>
    );

    const countRow = (r: CountRow, label: string) => (
        <Jump key={r.channelId} onJump={() => go(r.guildId, r.channelId, r.jumpId)}>
            <div className={cl("row-top")}>
                <Place channelId={r.channelId} />
                {r.count > 0 ? <Pill count={r.count} label={label} /> : <span className={cl("pill")}>Unread</span>}
            </div>
        </Jump>
    );

    const chat = (g: ChatGroup, extra?: ReactNode) => (
        <div key={g.channelId} className={cl("chat")}>
            <Jump className={cl("chat-head")} onJump={() => go(g.guildId, g.channelId, g.lines[0]?.id ?? ReadStateStore.getOldestUnreadMessageId(g.channelId))}>
                <div className={cl("row-top")}>
                    <Place channelId={g.channelId} />
                    {g.count > 0 ? <Pill count={g.count} label={messagesLabel(g.count)} /> : <span className={cl("pill")}>Unread</span>}
                    {extra}
                </div>
            </Jump>
            {g.lines.map(l => messageRow(l, false))}
        </div>
    );

    const hasMentions = recap.mentions.length > 0 || view.otherMentions.length > 0;
    const hasLively = recap.lively.length > 0 || view.unreadChannels.length > 0;
    const empty = !hasMentions && !hasLively && !recap.directs.length && !recap.through.length && !recap.silenced.length;

    return (
        <Modal
            {...modalProps}
            size="md"
            title="Recap"
            subtitle={<span className={cl("subtitle")}><span>Since</span>{" "}<span className={cl("markup")}>{sinceText(view.since)}</span></span>}
            actions={[{ text: "Close", variant: "secondary", onClick: modalProps.onClose }]}
        >
            <div className={cl("recap")}>
                {empty && <Paragraph>Nothing new.</Paragraph>}

                {hasMentions && (
                    <section>
                        <h3 className={cl("section")}>Mentions and replies</h3>
                        {recap.mentions.map(l => messageRow(l, true))}
                        {view.otherMentions.length > 0 && <>
                            <div className={cl("note")}>Other mentions Discord counts, without the message</div>
                            {view.otherMentions.map(r => countRow(r, "mentions"))}
                        </>}
                    </section>
                )}

                {recap.directs.length > 0 && (
                    <section>
                        <h3 className={cl("section")}>Direct messages and groups</h3>
                        {recap.directs.map(g => chat(g))}
                    </section>
                )}

                {recap.through.length > 0 && (
                    <section>
                        <h3 className={cl("section")}>People who always get through</h3>
                        {recap.through.map(l => messageRow(l, true))}
                    </section>
                )}

                {hasLively && (
                    <section>
                        <h3 className={cl("section")}>Liveliest conversations</h3>
                        {recap.lively.map(g => chat(g, g.reactions > 0 && <Pill count={g.reactions} label="reactions" />))}
                        {view.unreadChannels.length > 0 && <>
                            <div className={cl("note")}>Unread channels, counted by Discord</div>
                            {view.unreadChannels.map(r => countRow(r, "unread"))}
                        </>}
                    </section>
                )}

                {recap.silenced.length > 0 && (
                    <section>
                        <h3 className={cl("section")}>
                            <span>Silenced by Focus</span>
                            {view.silencedBy && <>
                                {" · "}
                                <span className={view.silencedBy.stock ? undefined : cl("markup")}>{view.silencedBy.name}</span>
                                {view.silencedBy.on && <span className={cl("pill")}>still on</span>}
                            </>}
                        </h3>
                        {recap.silenced.map(s => (
                            <Jump key={s.channelId} onJump={() => go(s.guildId, s.channelId, s.firstId)}>
                                <div className={cl("row-top")}>
                                    <Place channelId={s.channelId} />
                                    <Pill count={s.count} label={messagesLabel(s.count)} />
                                </div>
                            </Jump>
                        ))}
                    </section>
                )}

                {view.includesClosed && (
                    <Paragraph className={cl("closed")}>For the time Discord was closed there are only counts, not messages.</Paragraph>
                )}
            </div>
        </Modal>
    );
}

function RecapNow({ modalProps }: { modalProps: RenderModalProps; }) {
    // read once: the list must not move under the pointer while messages keep arriving
    const [view] = useState(currentRecap);
    return <RecapModal modalProps={modalProps} view={view} />;
}

let panelOpen = false;

export function openRecapModal() {
    removeOffer();
    // the keybind pressed twice must not stack two panels
    if (panelOpen) return;
    panelOpen = true;
    openModal(props => (
        <ErrorBoundary>
            <RecapNow modalProps={props} />
        </ErrorBoundary>
    ), {
        modalKey: "tc-focus-recap",
        onCloseCallback: () => { panelOpen = false; }
    });
}
