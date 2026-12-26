/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Testcord's EventLogs plugin (src/testcordplugins/eventLogs, GPL-3.0-or-later):
// the same viewer (filters, server select, search, pages, save as .txt, clear), rebuilt on
// THE CORD's Modal like Rivela's deleted messages log. Changes: no unread badges (there is
// no header bar button here), a double click opens the channel instead of joining the voice
// channel, dates instead of a bare clock time, colours from Discord's variables.

import { Button } from "@components/Button";
import ErrorBoundary from "@components/ErrorBoundary";
import { Paragraph } from "@components/Paragraph";
import { classNameFactory } from "@utils/css";
import { copyWithToast, openUserProfile } from "@utils/discord";
import { classes } from "@utils/misc";
import { saveFile } from "@utils/web";
import { RenderModalProps } from "@vencord/discord-types";
import { Alerts, ContextMenuApi, IconUtils, Menu, Modal, NavigationRouter, openModal, React, Select, TextInput, useEffect, useMemo, useState } from "@webpack/common";

import { categoryOf, EventType, getEvents, getVersion, LoggedEvent, onEventsChange, removeEvents } from "./log";

// "markup" in a class name keeps the Lingua plugin away from names users chose
const cl = classNameFactory("tc-rivela-ev-");
const PAGE = 40;

type Tone = "positive" | "danger" | "warning" | "brand" | "muted";

/** Badge label (English, translated on screen) and colour of each event type. */
const BADGE: Record<EventType, [label: string, tone: Tone]> = {
    voice_join: ["Voice +", "positive"],
    voice_leave: ["Voice -", "muted"],
    voice_move: ["Moved", "brand"],
    voice_mute: ["Mic", "warning"],
    voice_deaf: ["Deaf", "warning"],
    voice_stream: ["Stream", "brand"],
    voice_server_mute: ["Server mute", "danger"],
    friend_add: ["Friend +", "positive"],
    friend_remove: ["Friend -", "danger"],
    friend_request: ["Request", "brand"],
    friend_request_cancel: ["Cancelled", "muted"],
    block: ["Blocked", "danger"],
    unblock: ["Unblocked", "muted"],
    guild_join: ["Joined", "positive"],
    guild_leave: ["Left", "danger"],
    member_join: ["Member +", "positive"],
    member_leave: ["Member -", "muted"],
    member_ban: ["Banned", "danger"],
    member_unban: ["Unbanned", "muted"],
    member_timeout: ["Timeout", "warning"],
};

type Filter = "all" | "voice" | "mine" | "friends" | "servers";
const FILTERS: Array<[Filter, string]> = [
    ["all", "All"], ["voice", "Voice"], ["mine", "My voice"], ["friends", "Friends"], ["servers", "Servers"]
];

function matches(e: LoggedEvent, filter: Filter, guildId: string, q: string) {
    if (filter === "mine" ? !e.mine : filter !== "all" && categoryOf(e.type) !== filter) return false;
    if (guildId !== "all" && e.guildId !== guildId) return false;
    if (!q) return true;
    return !!(e.userName?.toLowerCase().includes(q)
        || e.channelName?.toLowerCase().includes(q)
        || e.guildName?.toLowerCase().includes(q)
        || e.text.toLowerCase().includes(q)
        || e.userId?.includes(q));
}

const avatarUrl = (e: LoggedEvent) =>
    e.avatar && e.userId
        ? `https://cdn.discordapp.com/avatars/${e.userId}/${e.avatar}.webp?size=32`
        : IconUtils.getDefaultAvatarURL(e.userId ?? "0");

function asText(e: LoggedEvent) {
    const [label] = BADGE[e.type] ?? [e.type];
    const who = e.userName ? `${e.userName}${e.userId ? ` (${e.userId})` : ""}` : "";
    const place = [e.channelName && (e.guildId ? `#${e.channelName}` : e.channelName), e.guildName && `[${e.guildName}]`].filter(Boolean).join(" ");
    const tail = e.fromChannel ? ` ${e.fromChannel}` : e.until ? ` ${new Date(e.until).toLocaleString()}` : "";
    return `[${new Date(e.at).toLocaleString()}] [${label}] ${who} ${place}: ${e.text}${tail}`.replace(/\s+/g, " ");
}

function openRowMenu(event: React.MouseEvent, e: LoggedEvent) {
    ContextMenuApi.openContextMenu(event, () => (
        <Menu.Menu navId="tc-rivela-event-row" onClose={ContextMenuApi.closeContextMenu}>
            {e.userId && <>
                <Menu.MenuItem id="tc-rivela-ev-profile" label="Open profile" action={() => openUserProfile(e.userId!)} />
                <Menu.MenuItem id="tc-rivela-ev-copy-user" label="Copy user ID" action={() => copyWithToast(e.userId!)} />
                {e.userName && <Menu.MenuItem id="tc-rivela-ev-copy-name" label="Copy username" action={() => copyWithToast(e.userName!)} />}
            </>}
            {e.channelId && <Menu.MenuItem id="tc-rivela-ev-copy-channel" label="Copy channel ID" action={() => copyWithToast(e.channelId!)} />}
        </Menu.Menu>
    ));
}

function Row({ e }: { e: LoggedEvent; }) {
    const [label, tone] = BADGE[e.type] ?? [e.type, "muted" as Tone];
    const open = () => {
        if (e.channelId) NavigationRouter.transitionTo(`/channels/${e.guildId ?? "@me"}/${e.channelId}`);
        else if (e.guildId) NavigationRouter.transitionToGuild(e.guildId);
    };

    return (
        <div className={cl("row")} onDoubleClick={open} onContextMenu={ev => openRowMenu(ev, e)}>
            {e.userId
                ? <img className={cl("avatar")} src={avatarUrl(e)} alt="" loading="lazy" />
                : <span className={cl("avatar")} />}
            <div className={cl("body")}>
                <div className={cl("top")}>
                    <span className={classes(cl("badge"), cl(`badge-${tone}`))}>{label}</span>
                    {e.userName && <b className={cl("markup")}>{e.userName}</b>}
                    {e.channelName && <span className={classes(cl("place"), cl("markup"))}>{e.guildId ? `#${e.channelName}` : e.channelName}</span>}
                    {e.guildName && <span className={classes(cl("place"), cl("markup"))}>{e.guildName}</span>}
                    <span className={cl("time")}>{new Date(e.at).toLocaleString()}</span>
                </div>
                <div className={cl("text")}>
                    <span>{e.text}</span>
                    {e.fromChannel && <span className={cl("markup")}>{" "}#{e.fromChannel}</span>}
                    {e.until && <span className={cl("markup")}>{" "}{new Date(e.until).toLocaleString()}</span>}
                </div>
            </div>
        </div>
    );
}

function EventLogModal({ modalProps, guildId }: { modalProps: RenderModalProps; guildId?: string; }) {
    const [version, setVersion] = useState(getVersion());
    const [filter, setFilter] = useState<Filter>("all");
    const [guild, setGuild] = useState(guildId ?? "all");
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(0);

    useEffect(() => onEventsChange(() => setVersion(getVersion())), []);
    useEffect(() => {
        const t = setTimeout(() => { setQuery(search.trim().toLowerCase()); setPage(0); }, 200);
        return () => clearTimeout(t);
    }, [search]);
    useEffect(() => setPage(0), [filter, guild]);

    const events = getEvents();

    const guildOptions = useMemo(() => {
        const names = new Map<string, string>();
        for (const e of events) if (e.guildId && e.guildName && !names.has(e.guildId)) names.set(e.guildId, e.guildName);
        const rest = [...names].sort((a, b) => a[1].localeCompare(b[1])).map(([value, label]) => ({ value, label }));
        return [{ value: "all", label: "All servers" }, ...rest];
    }, [version]);

    const filtered = useMemo(() => events.filter(e => matches(e, filter, guild, query)), [version, filter, guild, query]);
    const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
    const current = Math.min(page, pages - 1);
    const slice = filtered.slice(current * PAGE, (current + 1) * PAGE);

    const clearShown = () => Alerts.show({
        title: "Event log",
        body: "Remove every event shown in the list?",
        confirmText: "Remove",
        cancelText: "Cancel",
        onConfirm: () => {
            const gone = new Set(filtered.map(e => e.id));
            removeEvents(e => !gone.has(e.id));
        }
    });

    const saveTxt = () => {
        const text = filtered.map(asText).join("\n");
        saveFile(new File([text], `rivela-events-${new Date().toISOString().slice(0, 10)}.txt`, { type: "text/plain" }));
    };

    return (
        <Modal
            {...modalProps}
            size="lg"
            title="Event log"
            actions={[
                { text: "Clear shown", variant: "critical-primary", onClick: clearShown, disabled: filtered.length === 0 },
                { text: "Save as .txt", variant: "secondary", onClick: saveTxt, disabled: filtered.length === 0 },
                { text: "Close", variant: "secondary", onClick: modalProps.onClose }
            ]}
        >
            <div className={cl("filters")}>
                {FILTERS.map(([key, label]) => (
                    <button
                        key={key}
                        className={classes(cl("filter"), filter === key && cl("filter-active"))}
                        onClick={() => setFilter(key)}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <div className={cl("toolbar")}>
                <div className={cl("guild")}>
                    <Select
                        options={guildOptions}
                        isSelected={v => guild === v}
                        select={setGuild}
                        serialize={String}
                    />
                </div>
                <TextInput value={search} onChange={setSearch} placeholder="Search name, channel or text" />
            </div>
            {filtered.length === 0
                ? <Paragraph>No events logged yet.</Paragraph>
                : <>
                    <Paragraph className={cl("count")}>{`${filtered.length} events`}</Paragraph>
                    <div className={cl("list")}>
                        {slice.map(e => <Row key={e.id} e={e} />)}
                    </div>
                    {pages > 1 && (
                        <div className={cl("pages")}>
                            <Button size="small" variant="secondary" disabled={current === 0} onClick={() => setPage(0)}>«</Button>
                            <Button size="small" variant="secondary" disabled={current === 0} onClick={() => setPage(current - 1)}>‹</Button>
                            <span>{`Page ${current + 1} of ${pages}`}</span>
                            <Button size="small" variant="secondary" disabled={current >= pages - 1} onClick={() => setPage(current + 1)}>›</Button>
                            <Button size="small" variant="secondary" disabled={current >= pages - 1} onClick={() => setPage(pages - 1)}>»</Button>
                        </div>
                    )}
                </>}
        </Modal>
    );
}

/** Opens the log, filtered on one server when given. */
export function openEventLogModal(guildId?: string) {
    openModal(props => (
        <ErrorBoundary>
            <EventLogModal modalProps={props} guildId={guildId} />
        </ErrorBoundary>
    ));
}
