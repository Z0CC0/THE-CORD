/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The library window. Three tabs over the same database; every filter change is a new
 * query answered page by page from an index, and only the rows on screen are drawn.
 */

import "./style.css";

import { Button } from "@components/Button";
import ErrorBoundary from "@components/ErrorBoundary";
import { classes } from "@utils/misc";
import { LazyComponent } from "@utils/react";
import type { RenderModalProps } from "@vencord/discord-types";
import { Alerts, closeModal, Modal, openModal, React, TextInput, useCallback, useEffect, useMemo, useRef, useState } from "@webpack/common";
import type { MouseEvent } from "react";

import { ItemHandlers, openItem, openItemMenu } from "./actions";
import { forgetRemembered, isRunning, onWritten } from "./collector";
import { countQuery, forgetChannel, listFacet, loadNames, queryPage } from "./db";
import { animatedUrl, isExpired, onRenewed, renewalPaused, setRenewalActive, thumbUrl, unwatch, watch } from "./links";
import { cl, formatBytes, logger, MARKUP } from "./misc";
import { chatLabel, Label, Names, personLabel, serverLabel } from "./names";
import { KindIcon, Option, Picker, Windowed } from "./parts";
import { confirmForgetAll } from "./settings";
import { Item, Page, Position, Query, View, ViewId } from "./types";

/** Records per page: a few screens of tiles. */
const PAGE = 300;
const TILE = 132;
const ROW = 52;
const GAP = 6;

export interface Opening {
    channel?: string;
    author?: string;
    guild?: string;
}

const TABS: [ViewId, string][] = [[View.MEDIA, "Media"], [View.LINKS, "Links"], [View.FILES, "Files"]];

function dayEdge(value: string, end: boolean): number | undefined {
    if (!value) return undefined;
    const time = new Date(`${value}T${end ? "23:59:59.999" : "00:00:00"}`).getTime();
    // an invalid time is not a valid database key
    return Number.isFinite(time) ? time : undefined;
}

const when = (item: Item) => new Date(item.t).toLocaleDateString();

// ---------- one item

interface CellProps {
    item: Item;
    size: number;
    names: Names;
    handlers: ItemHandlers;
}

const Name = ({ label }: { label: Label; }) => label.fixed ? <span>{label.text}</span> : <span className={MARKUP}>{label.text}</span>;

/** An expired link is put in line for renewal while its cell is on screen, and taken out when it leaves. */
function useRenewal(item: Item): boolean {
    const expired = isExpired(item);
    useEffect(() => {
        if (!expired) return;
        watch(item);
        return () => unwatch(item.key);
    }, [item, expired]);
    return expired;
}

function TileBase({ item, size, names, handlers }: CellProps) {
    const [failed, setFailed] = useState(false);
    const [hover, setHover] = useState(false);
    const expired = useRenewal(item);
    useEffect(() => setFailed(false), [item.url, item.px]);

    const still = expired ? undefined : thumbUrl(item, size);
    const moving = hover && !expired && item.k === "gif";

    return (
        <div
            className={classes(cl("tile"), item.sp && cl("spoiler"), item.del && cl("gone"))}
            role="button"
            tabIndex={0}
            onClick={() => void openItem(item)}
            onKeyDown={e => e.key === "Enter" && void openItem(item)}
            onContextMenu={e => openItemMenu(e, item, handlers)}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            {still && !failed
                ? <img className={cl("thumb")} src={(moving && animatedUrl(item, size)) || still} alt="" loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />
                : <div className={cl("blank")}><KindIcon kind={item.k} size={32} /></div>}
            {moving && item.src && <video className={cl("thumb", "thumb-over")} src={item.src} autoPlay loop muted playsInline />}
            {item.k !== "image" && <span className={cl("badge")}>{item.k === "gif" ? "GIF" : "Video"}</span>}
            {item.del && <span className={cl("badge", "badge-gone")}>Deleted</span>}
            {hover && (
                <div className={cl("caption")}>
                    <Name label={personLabel(item.a, names)} />
                    <span>{when(item)}</span>
                </div>
            )}
        </div>
    );
}

function Details({ item, names, lead }: { item: Item; names: Names; lead?: string; }) {
    return (
        <div className={cl("row-sub")}>
            {lead && <span className={MARKUP}>{lead}</span>}
            {item.size > 0 && <span>{formatBytes(item.size)}</span>}
            <Name label={personLabel(item.a, names)} />
            <Name label={chatLabel(item.c, names)} />
            <span>{when(item)}</span>
            {item.fwd && <span>Forwarded</span>}
            {item.del && <span className={cl("gone-text")}>Deleted</span>}
        </div>
    );
}

function RowBase({ item, names, handlers }: CellProps) {
    const [failed, setFailed] = useState(false);
    const expired = useRenewal(item);
    const isLink = item.k === "link";
    const picture = isLink && !expired && !failed ? thumbUrl(item, 40) : undefined;

    return (
        <div
            className={classes(cl("row"), item.del && cl("gone"))}
            role="button"
            tabIndex={0}
            onClick={() => void openItem(item)}
            onKeyDown={e => e.key === "Enter" && void openItem(item)}
            onContextMenu={e => openItemMenu(e, item, handlers)}
        >
            <div className={cl("row-icon")}>
                {picture
                    ? <img src={picture} alt="" loading="lazy" decoding="async" draggable={false} onError={() => setFailed(true)} />
                    : <KindIcon kind={item.k} size={22} />}
            </div>
            <div className={cl("row-body")}>
                <div className={classes(cl("row-title"), MARKUP)}>{isLink ? item.title ?? item.url : item.name ?? item.url}</div>
                <Details item={item} names={names} lead={isLink ? item.host : item.ct} />
            </div>
            <button
                className={cl("more")}
                aria-label="More"
                onClick={(e: MouseEvent) => {
                    e.stopPropagation();
                    openItemMenu(e, item, handlers);
                }}
            >
                ⋯
            </button>
        </div>
    );
}

// React is not there yet when this file is read: the memo is made at the first draw
const Tile = LazyComponent(() => React.memo(TileBase));
const Row = LazyComponent(() => React.memo(RowBase));

// ---------- the window

interface Run {
    id: number;
    position?: Position;
    busy: boolean;
    done: boolean;
}

function Library({ modalProps, opening }: { modalProps: RenderModalProps; opening: Opening; }) {
    const [view, setView] = useState<ViewId>(View.MEDIA);
    const [author, setAuthor] = useState(opening.author);
    /** "c:<channel id>" or "g:<server id>": one filter, a chat or a server */
    const [place, setPlace] = useState(opening.channel ? `c:${opening.channel}` : opening.guild ? `g:${opening.guild}` : undefined);
    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [typed, setTyped] = useState("");
    const [text, setText] = useState("");
    const [sort, setSort] = useState<Query["sort"]>("date");
    const [desc, setDesc] = useState(true);

    const [items, setItems] = useState<Item[]>([]);
    const [total, setTotal] = useState<number | null>(null);
    const [phase, setPhase] = useState<"loading" | "more" | "done">("loading");
    const [names, setNames] = useState<Names>(() => new Map());
    const [facets, setFacets] = useState<{ people: Item[]; chats: Item[]; servers: Item[]; }>({ people: [], chats: [], servers: [] });
    const [arrived, setArrived] = useState(false);
    const [paused, setPaused] = useState(renewalPaused);
    const [revision, setRevision] = useState(0);
    const run = useRef<Run>({ id: 0, busy: false, done: false });

    // typing does not query at every key
    useEffect(() => {
        const timer = setTimeout(() => setText(typed.trim()), 250);
        return () => clearTimeout(timer);
    }, [typed]);

    const query = useMemo<Query>(() => ({
        view,
        author,
        channel: place?.startsWith("c:") ? place.slice(2) : undefined,
        guild: place?.startsWith("g:") ? place.slice(2) : undefined,
        from: dayEdge(from, false),
        to: dayEdge(to, true),
        text: text || undefined,
        // links have no size
        sort: view === View.LINKS ? "date" : sort,
        desc,
    }), [view, author, place, from, to, text, sort, desc]);

    const loadMore = useCallback(async () => {
        const mine = run.current;
        if (mine.busy || mine.done) return;
        mine.busy = true;
        const cancelled = () => run.current !== mine;
        try {
            let page: Page;
            // a search that matches little comes back in slices: keep going until one has something
            do {
                page = await queryPage(query, PAGE, mine.position, cancelled);
                if (cancelled()) return;
                mine.position = page.position;
            } while (!page.done && !page.items.length);
            mine.done = page.done;
            if (page.items.length) setItems(current => current.concat(page.items));
            setPhase(page.done ? "done" : "more");
        } catch (error) {
            logger.error("Failed to read the library", error);
            mine.done = true;
            if (!cancelled()) setPhase("done");
        } finally {
            mine.busy = false;
        }
    }, [query]);

    // a new query: the list starts over, and whatever the old one was still reading is dropped
    useEffect(() => {
        const mine: Run = { id: run.current.id + 1, busy: false, done: false };
        run.current = mine;
        setItems([]);
        setTotal(null);
        setArrived(false);
        setPhase("loading");
        void loadMore();
        countQuery(query)
            .then(count => { if (run.current === mine) setTotal(count); })
            .catch(error => logger.error("Failed to count", error));
        return () => {
            if (run.current === mine) run.current = { id: mine.id + 1, busy: false, done: true };
        };
    }, [query, revision]);

    useEffect(() => {
        let alive = true;
        loadNames()
            .then(loaded => { if (alive) setNames(loaded); })
            .catch(error => logger.error("Failed to read the names", error));
        return () => { alive = false; };
    }, [revision]);

    // who and where has something in this tab: the choices of the two pickers
    useEffect(() => {
        let alive = true;
        Promise.all([listFacet(view, "a"), listFacet(view, "c"), listFacet(view, "g")])
            .then(([people, chats, servers]) => { if (alive) setFacets({ people, chats, servers }); })
            .catch(error => logger.error("Failed to list people and chats", error));
        return () => { alive = false; };
    }, [view, revision]);

    useEffect(() => onWritten(() => setArrived(true)), []);

    useEffect(() => {
        // links are renewed only while the window is open and the plugin is on
        setRenewalActive(isRunning());
        const off = onRenewed(changes => {
            setPaused(renewalPaused());
            if (!changes.length) return;
            const byKey = new Map(changes.map(change => [change.key, change]));
            setItems(current => current.map(item => byKey.has(item.key) ? { ...item, ...byKey.get(item.key) } : item));
        });
        return () => {
            off();
            setRenewalActive(false);
        };
    }, []);

    const handlers = useMemo<ItemHandlers>(() => ({
        close: modalProps.onClose,
        forgotten: key => {
            setItems(current => current.filter(item => item.key !== key));
            setTotal(current => current === null ? null : Math.max(0, current - 1));
        },
        onlyPerson: setAuthor,
        onlyChat: id => setPlace(`c:${id}`),
    }), [modalProps.onClose]);

    const personOptions = useMemo<Option[]>(
        // items whose author is not known cannot be asked for by person
        () => facets.people.filter(item => item.a).map(item => ({ id: item.a, ...personLabel(item.a, names) })),
        [facets.people, names]
    );
    const placeOptions = useMemo<Option[]>(() => [
        ...facets.servers.map(item => ({ id: `g:${item.g}`, ...serverLabel(item.g, names), hint: item.g === "@me" ? undefined : { text: "Server", fixed: true } })),
        ...facets.chats.map(item => ({ id: `c:${item.c}`, ...chatLabel(item.c, names), hint: item.g === "@me" ? undefined : serverLabel(item.g, names) })),
    ], [facets.servers, facets.chats, names]);

    // what is chosen stays labelled even when this tab holds nothing of it
    const selectedPerson = author === undefined
        ? undefined
        : personOptions.find(o => o.id === author) ?? { id: author, ...personLabel(author, names) };
    const selectedPlace = place === undefined
        ? undefined
        : placeOptions.find(o => o.id === place) ?? { id: place, ...(place.startsWith("g:") ? serverLabel(place.slice(2), names) : chatLabel(place.slice(2), names)) };

    function forgetChat(channelId: string) {
        Alerts.show({
            title: "Forget this chat?",
            body: "Every item collected from this chat is removed from this PC. The messages on Discord are not touched.",
            confirmText: "Forget this chat",
            cancelText: "Cancel",
            onConfirm: async () => {
                try {
                    await forgetChannel(channelId);
                    forgetRemembered();
                    setRevision(v => v + 1);
                } catch (error) {
                    logger.error("Failed to forget a chat", error);
                }
            },
        });
    }

    const filtered = !!(author || place || from || to || text);
    const count = total !== null
        ? `${total.toLocaleString()} items`
        : phase === "done" ? `${items.length.toLocaleString()} found` : `${items.length.toLocaleString()} found so far`;
    const bySize = query.sort === "size";
    const media = view === View.MEDIA;
    const resetKey = useMemo(() => ({}), [query, revision]);

    return (
        <Modal {...modalProps} size="xl" title="Library">
            <div className={cl("root")}>
                <div className={cl("bar")}>
                    <div className={cl("tabs")}>
                        {TABS.map(([id, label]) => (
                            <button key={id} className={classes(cl("chip"), view === id && cl("chip-on"))} aria-pressed={view === id} onClick={() => setView(id)}>
                                {label}
                            </button>
                        ))}
                    </div>
                    <div className={cl("search")}>
                        <TextInput value={typed} onChange={setTyped} placeholder="File name, link or title" />
                    </div>
                </div>
                <div className={cl("bar")}>
                    <Picker placeholder="Anyone" options={personOptions} selected={selectedPerson} onChange={setAuthor} />
                    <Picker placeholder="Everywhere" options={placeOptions} selected={selectedPlace} onChange={setPlace} />
                    <label className={cl("date")}>
                        <span>From</span>
                        <input type="date" className={cl("input")} value={from} max={to || undefined} onChange={e => setFrom(e.currentTarget.value)} />
                    </label>
                    <label className={cl("date")}>
                        <span>To</span>
                        <input type="date" className={cl("input")} value={to} min={from || undefined} onChange={e => setTo(e.currentTarget.value)} />
                    </label>
                    <div className={cl("sort")}>
                        {view !== View.LINKS && (
                            <button className={cl("chip")} onClick={() => setSort(bySize ? "date" : "size")}>
                                {bySize ? "By size" : "By date"}
                            </button>
                        )}
                        <button className={cl("chip")} onClick={() => setDesc(v => !v)}>
                            {bySize ? (desc ? "Largest first" : "Smallest first") : (desc ? "Newest first" : "Oldest first")}
                        </button>
                    </div>
                </div>

                <Windowed
                    count={items.length}
                    minColumn={media ? TILE : 0}
                    rowHeight={ROW}
                    gap={GAP}
                    resetKey={resetKey}
                    onNearEnd={loadMore}
                    render={(index, size) => media
                        ? <Tile key={items[index].key} item={items[index]} size={size} names={names} handlers={handlers} />
                        : <Row key={items[index].key} item={items[index]} size={size} names={names} handlers={handlers} />}
                >
                    {phase === "loading" && <div className={cl("note")}>Loading…</div>}
                    {phase === "done" && !items.length && (
                        <div className={cl("note")}>
                            <strong>{filtered ? "Nothing matches these filters" : "Nothing here yet"}</strong>
                            {!filtered && <span>Items appear as messages arrive and as you open chats.</span>}
                        </div>
                    )}
                </Windowed>

                <div className={cl("foot")}>
                    <span className={cl("count")}>{count}</span>
                    {paused && <span className={cl("warn")}>Discord refused to renew expired links: paused for a few minutes</span>}
                    {arrived && (
                        <Button size="xs" variant="secondary" onClick={() => setRevision(v => v + 1)}>New items: refresh</Button>
                    )}
                    <span className={cl("spacer")} />
                    {query.channel && (
                        <Button size="xs" variant="secondary" onClick={() => forgetChat(query.channel!)}>Forget this chat</Button>
                    )}
                    <Button size="xs" variant="dangerSecondary" onClick={() => confirmForgetAll(() => setRevision(v => v + 1))}>Forget everything</Button>
                </div>
            </div>
        </Modal>
    );
}

const SafeLibrary = ErrorBoundary.wrap(Library, { noop: true });

let openKey: string | undefined;

export function openLibrary(opening: Opening = {}) {
    closeLibrary();
    const key = openModal(modalProps => <SafeLibrary modalProps={modalProps} opening={opening} />, {
        // the callback of a window that was replaced must not forget the one that replaced it
        onCloseCallback: () => { if (openKey === key) openKey = undefined; },
    });
    openKey = key;
}

export function closeLibrary() {
    if (openKey) closeModal(openKey);
    openKey = undefined;
}
