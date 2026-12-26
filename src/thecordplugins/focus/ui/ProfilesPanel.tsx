/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The list of profiles in the plugin settings, and the window that edits one. Servers, channels,
 * direct chats and people are picked from what the account has: nobody types an ID.
 */

import { Button } from "@components/Button";
import ErrorBoundary from "@components/ErrorBoundary";
import { FormSwitch } from "@components/FormSwitch";
import { Paragraph } from "@components/Paragraph";
import { classes } from "@utils/misc";
import { RenderModalProps } from "@vencord/discord-types";
import { Alerts, ChannelStore, GuildChannelStore, GuildStore, Modal, openModal, RelationshipStore, TextInput, useEffect, useMemo, UserStore, useState } from "@webpack/common";

import { emptyProfile, formatClock, isStockName, parseClock, Profile, TimeRange } from "../logic";
import { chatName, cl, userName } from "../names";
import { ensureLoaded, getProfiles, saveProfiles, setActive, useFocus } from "../profiles";

interface Item {
    id: string;
    label: string;
    sub?: string;
    /** `sub` is a word of the interface (translated), not a name. */
    subIsWord?: boolean;
}

/** Rows drawn at once: a big account has thousands of channels, the search narrows them down. */
const SHOWN = 40;

function PickList({ items, value, onChange, placeholder }: { items: Item[]; value: string[]; onChange(next: string[]): void; placeholder: string; }) {
    const [query, setQuery] = useState("");
    const chosen = new Set(value);
    const q = query.trim().toLowerCase();

    const matching = items.filter(i => !q || i.label.toLowerCase().includes(q) || i.sub?.toLowerCase().includes(q));
    // what is already chosen stays on top, so it can be seen and unticked without searching
    const ordered = [...matching.filter(i => chosen.has(i.id)), ...matching.filter(i => !chosen.has(i.id))];
    const shown = ordered.slice(0, Math.max(SHOWN, value.length));

    const toggle = (id: string) => onChange(chosen.has(id) ? value.filter(v => v !== id) : [...value, id]);

    return (
        <div className={cl("pick")}>
            <TextInput value={query} onChange={setQuery} placeholder={placeholder} />
            <div className={cl("pick-list")}>
                {shown.map(i => (
                    <label key={i.id} className={cl("pick-row")}>
                        <input type="checkbox" checked={chosen.has(i.id)} onChange={() => toggle(i.id)} />
                        <span className={classes(cl("pick-label"), cl("markup"))}>{i.label}</span>
                        {i.sub && <span className={classes(cl("pick-sub"), !i.subIsWord && cl("markup"))}>{i.sub}</span>}
                    </label>
                ))}
                {shown.length === 0 && <div className={cl("pick-none")}>Nothing found</div>}
                {ordered.length > shown.length && <div className={cl("pick-none")}>Type to find the others</div>}
            </div>
        </div>
    );
}

// ---- what the account has --------------------------------------------------------

const byLabel = (a: Item, b: Item) => a.label.localeCompare(b.label);

function serverItems(): Item[] {
    return Object.values(GuildStore.getGuilds()).map(g => ({ id: g.id, label: g.name })).sort(byLabel);
}

function channelItems(): Item[] {
    const items: Item[] = [];
    for (const guild of Object.values(GuildStore.getGuilds())) {
        for (const id of GuildChannelStore.getSelectableChannelIds(guild.id)) {
            const channel = ChannelStore.getChannel(id);
            if (channel) items.push({ id, label: "#" + channel.name, sub: guild.name });
        }
    }
    return items;
}

function directItems(): Item[] {
    return ChannelStore.getSortedPrivateChannels().map(c => ({ id: c.id, label: chatName(c.id).name, sub: c.isDM() ? undefined : "Group", subIsWord: true }));
}

/** Friends and everyone the user has a direct chat with, plus whoever is already on the list. */
function peopleItems(already: string[]): Item[] {
    const ids = new Set<string>([...already, ...RelationshipStore.getFriendIDs()]);
    for (const c of ChannelStore.getSortedPrivateChannels()) for (const id of c.recipients) ids.add(id);
    ids.delete(UserStore.getCurrentUser()?.id);
    return [...ids].map(id => ({ id, label: userName(id), sub: UserStore.getUser(id)?.username })).sort(byLabel);
}

/** A saved id whose server, chat or person is gone still shows, so it can be unticked. */
function withMissing(items: Item[], value: string[]): Item[] {
    const known = new Set(items.map(i => i.id));
    return [...items, ...value.filter(id => !known.has(id)).map(id => ({ id, label: id }))];
}

// ---- the editor --------------------------------------------------------------------

/** Monday first. The number is Date.getDay(). */
const DAYS: Array<[number, string]> = [[1, "Mon"], [2, "Tue"], [3, "Wed"], [4, "Thu"], [5, "Fri"], [6, "Sat"], [0, "Sun"]];

function RangeRow({ range, onChange, onRemove }: { range: TimeRange; onChange(next: TimeRange): void; onRemove?(): void; }) {
    const set = (key: keyof TimeRange, text: string) => {
        const minutes = parseClock(text);
        if (minutes !== null) onChange({ ...range, [key]: minutes });
    };
    return (
        <div className={cl("range")}>
            <span>From</span>
            <input type="time" className={cl("time-input")} value={formatClock(range.from)} onChange={e => set("from", e.currentTarget.value)} />
            <span>to</span>
            <input type="time" className={cl("time-input")} value={formatClock(range.to)} onChange={e => set("to", e.currentTarget.value)} />
            {range.from > range.to && <span className={cl("hint")}>ends the next day</span>}
            {onRemove && <Button size="small" variant="secondary" onClick={onRemove}>Remove</Button>}
        </div>
    );
}

function ProfileEditor({ modalProps, initial, isNew }: { modalProps: RenderModalProps; initial: Profile; isNew: boolean; }) {
    const [draft, setDraft] = useState(initial);
    const [words, setWords] = useState(initial.words.join(", "));
    const set = (patch: Partial<Profile>) => setDraft(d => ({ ...d, ...patch }));
    const setSchedule = (patch: Partial<Profile["schedule"]>) => setDraft(d => ({ ...d, schedule: { ...d.schedule, ...patch } }));

    const servers = useMemo(() => withMissing(serverItems(), initial.guilds), []);
    const channels = useMemo(() => withMissing(channelItems(), initial.channels), []);
    const directs = useMemo(() => withMissing(directItems(), initial.directs), []);
    const people = useMemo(() => peopleItems(initial.people), []);

    const { days, ranges } = draft.schedule;
    const name = draft.name.trim();

    const save = () => {
        const profile: Profile = { ...draft, name, words: words.split(",").map(w => w.trim()).filter(Boolean) };
        const list = getProfiles();
        saveProfiles(isNew ? [...list, profile] : list.map(p => p.id === profile.id ? profile : p));
        modalProps.onClose();
    };

    return (
        <Modal
            {...modalProps}
            size="md"
            title={isNew ? "New profile" : "Edit profile"}
            actions={[
                { text: "Cancel", variant: "secondary", onClick: modalProps.onClose },
                { text: "Save", variant: "primary", onClick: save, disabled: !name }
            ]}
        >
            <div className={cl("editor")}>
                <h3 className={cl("section")}>Name</h3>
                <TextInput value={draft.name} onChange={v => set({ name: v })} maxLength={40} placeholder="Name of the profile" />

                <h3 className={cl("section")}>Quiet while this profile is on</h3>
                <FormSwitch title="Every server" value={draft.allServers} onChange={v => set({ allServers: v })} hideBorder />
                {!draft.allServers && <>
                    <div className={cl("label")}>Servers</div>
                    <PickList items={servers} value={draft.guilds} onChange={v => set({ guilds: v })} placeholder="Search a server" />
                    <div className={cl("label")}>Single channels</div>
                    <PickList items={channels} value={draft.channels} onChange={v => set({ channels: v })} placeholder="Search a channel or a server" />
                </>}
                <FormSwitch title="Every direct message and group" value={draft.allDirect} onChange={v => set({ allDirect: v })} hideBorder />
                {!draft.allDirect && <>
                    <div className={cl("label")}>Direct messages and groups</div>
                    <PickList items={directs} value={draft.directs} onChange={v => set({ directs: v })} placeholder="Search a chat" />
                </>}

                <h3 className={cl("section")}>Always get through</h3>
                <div className={cl("label")}>People</div>
                <PickList items={people} value={draft.people} onChange={v => set({ people: v })} placeholder="Search a person" />
                <div className={cl("label")}>Words, separated by commas</div>
                <TextInput value={words} onChange={setWords} placeholder="urgent, call me" />
                <Paragraph className={cl("hint")}>A message from one of these people, or with one of these words, is never silenced.</Paragraph>

                <h3 className={cl("section")}>Schedule</h3>
                <FormSwitch title="Turn on by itself at these times" value={draft.schedule.on} onChange={v => setSchedule({ on: v })} hideBorder />
                {draft.schedule.on && <>
                    <div className={cl("days")}>
                        {DAYS.map(([day, label]) => (
                            <button
                                key={day}
                                className={classes(cl("day"), days.includes(day) && cl("day-on"))}
                                aria-pressed={days.includes(day)}
                                onClick={() => setSchedule({ days: days.includes(day) ? days.filter(d => d !== day) : [...days, day].sort() })}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    {ranges.map((range, i) => (
                        <RangeRow
                            key={i}
                            range={range}
                            onChange={next => setSchedule({ ranges: ranges.map((r, j) => j === i ? next : r) })}
                            onRemove={ranges.length > 1 ? () => setSchedule({ ranges: ranges.filter((_, j) => j !== i) }) : undefined}
                        />
                    ))}
                    {ranges.length < 8 && (
                        <Button size="small" variant="secondary" onClick={() => setSchedule({ ranges: [...ranges, { from: 9 * 60, to: 18 * 60 }] })}>Add a time range</Button>
                    )}
                    <Paragraph className={cl("hint")}>A range that passes midnight belongs to the day it starts on. Turning the profile off by hand keeps it off until the next range starts.</Paragraph>
                </>}
            </div>
        </Modal>
    );
}

function openEditor(profile: Profile | null) {
    const initial = profile ?? emptyProfile(`profile-${Date.now()}`, "");
    openModal(props => (
        <ErrorBoundary>
            <ProfileEditor modalProps={props} initial={initial} isNew={!profile} />
        </ErrorBoundary>
    ));
}

// ---- the list in the settings ------------------------------------------------------

function confirmDelete(profile: Profile) {
    Alerts.show({
        title: "Delete profile",
        body: "Delete this profile? Its lists and its schedule are lost.",
        confirmText: "Delete",
        cancelText: "Cancel",
        onConfirm: () => saveProfiles(getProfiles().filter(p => p.id !== profile.id))
    });
}

export function ProfilesPanel() {
    const { profiles, active, loaded } = useFocus();
    useEffect(() => void ensureLoaded(), []);

    return (
        <div className={cl("panel")}>
            <div className={cl("panel-title")}>Focus profiles</div>
            <Paragraph className={cl("hint")}>One profile is on at a time, or none. Switch from the round button at the top of the server list, with the keybind, or let the schedule do it.</Paragraph>
            {profiles.map(p => (
                <div key={p.id} className={cl("profile")}>
                    <div className={cl("profile-name")}>
                        <span className={isStockName(p) ? undefined : cl("markup")}>{p.name}</span>
                        {active?.id === p.id && <span className={classes(cl("pill"), cl("pill-on"))}>On</span>}
                        {p.schedule.on && <span className={cl("pill")}>Scheduled</span>}
                    </div>
                    <Button size="small" variant={active?.id === p.id ? "secondary" : "primary"} disabled={!loaded} onClick={() => setActive(active?.id === p.id ? null : p.id)}>
                        {active?.id === p.id ? "Turn off" : "Turn on"}
                    </Button>
                    <Button size="small" variant="secondary" disabled={!loaded} onClick={() => openEditor(p)}>Edit</Button>
                    <Button size="small" variant="dangerSecondary" disabled={!loaded} onClick={() => confirmDelete(p)}>Delete</Button>
                </div>
            ))}
            <Button size="small" variant="secondary" disabled={!loaded} onClick={() => openEditor(null)}>New profile</Button>
        </div>
    );
}
