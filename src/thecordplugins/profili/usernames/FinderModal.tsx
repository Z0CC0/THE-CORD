/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Free username finder: filters on this PC, then checks on Discord one by one, see ./checker.ts.
// Names sit in a class with "markup" in it, so Lingua doesn't translate them as if they were interface text.

import { Button } from "@components/Button";
import { copyWithToast } from "@utils/discord";
import { RenderModalProps } from "@vencord/discord-types";
import { Modal, openModal, TextInput, useEffect, useMemo, useReducer, useState } from "@webpack/common";

import { findCandidates, NameFilters, NameSource } from "./candidates";
import { checkName, getBlockedUntil, getResult, getStopReason, isRunning, isWellFormed, loadResults, normalizeName, queueLength, startAuto, stopAuto, subscribe } from "./checker";

const MAX_SHOWN = 300;

const SOURCES: Array<{ value: NameSource; label: string; }> = [
    { value: "both", label: "Italian and English" },
    { value: "italian", label: "Italian" },
    { value: "english", label: "English" },
    { value: "invented", label: "Invented" }
];

const LENGTHS = [3, 4, 5];

function useCheckerState() {
    const [, redraw] = useReducer((n: number) => n + 1, 0);
    useEffect(() => subscribe(redraw), []);
    useEffect(() => { void loadResults(); }, []);
    return redraw;
}

function formatWait(ms: number) {
    const total = Math.ceil(ms / 1000);
    const minutes = Math.floor(total / 60);
    return `${minutes}:${String(total % 60).padStart(2, "0")}`;
}

/** The pause Discord asked for, counted down. */
function LimitNotice() {
    const [, tick] = useReducer((n: number) => n + 1, 0);
    const left = getBlockedUntil() - Date.now();
    const waiting = left > 0;

    useEffect(() => {
        if (!waiting) return;
        const timer = setInterval(tick, 1000);
        return () => clearInterval(timer);
    }, [waiting]);

    if (!waiting) return null;
    return <div className="tc-profili-names-limit">{`Discord's limit: checks resume in ${formatWait(left)}`}</div>;
}

function Answer({ name }: { name: string; }) {
    const result = getResult(name);
    if (!result) return null;
    const text = result.state === "free" ? `"${name}" is free`
        : result.state === "taken" ? `"${name}" is taken`
            : `"${name}" is not allowed: ${result.reason ?? ""}`;
    return (
        <div className={`tc-profili-names-answer tc-profili-names-${result.state}`}>
            <span>{text}</span>
            {result.state === "free" && <Button size="small" variant="secondary" onClick={() => copyWithToast(name)}>Copy</Button>}
        </div>
    );
}

function TryName() {
    const [text, setText] = useState("");
    const [asked, setAsked] = useState<string | null>(null);
    const name = normalizeName(text);
    const wellFormed = isWellFormed(name);

    function check() {
        if (!wellFormed) return;
        setAsked(name);
        void checkName(name);
    }

    return (
        <div className="tc-profili-names-section">
            <div className="tc-profili-names-title">Try a name</div>
            <div className="tc-profili-names-row">
                <TextInput value={text} onChange={setText} placeholder="lupo" />
                <Button disabled={!wellFormed} onClick={check}>Check</Button>
            </div>
            {text && !wellFormed && <div className="tc-profili-names-note">2 to 32 characters: letters, numbers, _ and a single .</div>}
            {asked && <Answer name={asked} />}
        </div>
    );
}

function Chip({ name }: { name: string; }) {
    const state = getResult(name)?.state ?? "unknown";
    return (
        <button
            type="button"
            className={`tc-profili-names-chip tc-profili-names-${state}`}
            disabled={state === "taken" || state === "invalid"}
            title={getResult(name)?.reason}
            onClick={() => state === "free" ? copyWithToast(name) : void checkName(name)}
        >
            {name}
        </button>
    );
}

export function FinderModal({ rootProps }: { rootProps: RenderModalProps; }) {
    useCheckerState();

    const [source, setSource] = useState<NameSource>("both");
    const [lengths, setLengths] = useState([4, 5]);
    const [contains, setContains] = useState("");
    const [startsWith, setStartsWith] = useState("");
    const [endsWith, setEndsWith] = useState("");
    const [onlyFree, setOnlyFree] = useState(false);
    const [round, nextRound] = useReducer((n: number) => n + 1, 0);

    const clean = (text: string) => normalizeName(text).replace(/[^a-z0-9_.]/g, "");
    const filters: NameFilters = { source, lengths, contains: clean(contains), startsWith: clean(startsWith), endsWith: clean(endsWith) };
    const names = useMemo(() => findCandidates(filters), [source, lengths, filters.contains, filters.startsWith, filters.endsWith, round]);

    const free = names.filter(name => getResult(name)?.state === "free");
    const checked = names.filter(name => getResult(name)).length;
    const rest = names.filter(name => !getResult(name));
    // the free ones first, then what is still to check, the taken ones last
    const ordered = onlyFree ? free : [...free, ...rest, ...names.filter(name => { const s = getResult(name)?.state; return s === "taken" || s === "invalid"; })];
    const stopReason = getStopReason();

    return (
        <Modal
            {...rootProps}
            size="lg"
            title="Find free usernames"
            subtitle="Filter as much as you like, only the checks count: Discord allows about 20, then a pause of about 35 minutes."
            actions={[{ text: "Done", variant: "primary", onClick: rootProps.onClose }]}
        >
            <div className="tc-profili-names-root">
                <TryName />

                <div className="tc-profili-names-section">
                    <div className="tc-profili-names-title">Filters</div>
                    <div className="tc-profili-names-row">
                        <div className="tc-profili-names-segmented" role="radiogroup" aria-label="Words">
                            {SOURCES.map(option => (
                                <button
                                    key={option.value}
                                    type="button"
                                    role="radio"
                                    aria-checked={source === option.value}
                                    className={`tc-profili-names-segment ${source === option.value ? "tc-profili-names-segment-active" : ""}`}
                                    onClick={() => setSource(option.value)}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                        <div className="tc-profili-names-segmented" aria-label="Letters">
                            {LENGTHS.map(length => (
                                <button
                                    key={length}
                                    type="button"
                                    aria-pressed={lengths.includes(length)}
                                    className={`tc-profili-names-segment ${lengths.includes(length) ? "tc-profili-names-segment-active" : ""}`}
                                    onClick={() => setLengths(lengths.includes(length) ? lengths.filter(n => n !== length) : [...lengths, length])}
                                >
                                    {length}
                                </button>
                            ))}
                        </div>
                        {source === "invented" && <Button size="small" variant="secondary" onClick={nextRound}>Other names</Button>}
                    </div>
                    <div className="tc-profili-names-fields">
                        <label>
                            <span className="tc-profili-names-note">Must contain these letters</span>
                            <TextInput value={contains} onChange={setContains} />
                        </label>
                        <label>
                            <span className="tc-profili-names-note">Starts with</span>
                            <TextInput value={startsWith} onChange={setStartsWith} />
                        </label>
                        <label>
                            <span className="tc-profili-names-note">Ends with</span>
                            <TextInput value={endsWith} onChange={setEndsWith} />
                        </label>
                    </div>
                </div>

                <div className="tc-profili-names-section">
                    <div className="tc-profili-names-row">
                        <div className="tc-profili-names-note">{`${names.length} names, checked ${checked}, free ${free.length}`}</div>
                        <label className="tc-profili-names-toggle">
                            <input type="checkbox" checked={onlyFree} onChange={e => setOnlyFree(e.currentTarget.checked)} />
                            <span>Only free names</span>
                        </label>
                        {isRunning()
                            ? <Button size="small" variant="dangerSecondary" onClick={stopAuto}>Stop</Button>
                            : <Button size="small" disabled={!rest.length} onClick={() => void startAuto(rest)}>Check them all slowly</Button>}
                    </div>
                    {isRunning() && <div className="tc-profili-names-note">{`Checking by itself, ${queueLength()} left. It keeps going while Discord is open, even if you close this window.`}</div>}
                    <LimitNotice />
                    {stopReason && <div className="tc-profili-names-limit">{stopReason}</div>}
                    <div className="tc-profili-names-note">Click a name to check it, click a free one to copy it.</div>
                    <div className="tc-profili-names-markup-list">
                        {ordered.slice(0, MAX_SHOWN).map(name => <Chip key={name} name={name} />)}
                    </div>
                    {ordered.length > MAX_SHOWN && <div className="tc-profili-names-note">{`First ${MAX_SHOWN} shown`}</div>}
                </div>

                <div className="tc-profili-names-note">Free means free right now: when you take it, Discord can still refuse a reserved name. You change your name in Discord's own settings.</div>
            </div>
        </Modal>
    );
}

export function openFinder() {
    openModal(props => <FinderModal rootProps={props} />);
}

/** The entry in the settings page. */
export function OpenFinderButton() {
    return <Button onClick={openFinder}>Find free usernames</Button>;
}
