/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { Paragraph } from "@components/Paragraph";
import { closeAllModals } from "@utils/modal";
import { OptionType } from "@utils/types";
import { chooseFile, saveFile } from "@utils/web";
import type { RenderModalProps } from "@vencord/discord-types";
import { Alerts, FluxDispatcher, Modal, openModal, showToast, useEffect, useState } from "@webpack/common";

import { openBuilder } from "./builder";
import { DISCORD_ID, type SavedLayout } from "./builtins";
import { comboFromEvent, isUsableCombo, prettyCombo, recorder } from "./keys";
import { type LayoutError, layoutToText, parseLayout } from "./model";
import { applyLayout, missingAnchors, panic, refresh, runtime, setConfirmSeconds } from "./runtime";
import { allLayouts, deleteLayout, duplicateLayout, exportText, getActiveId, getLayout, importText, logger, renameLayout, saveUserLayout, setKeybind, uniqueName, useStore } from "./store";
import { cl } from "./ui";

export const settings = definePluginSettings({
    layouts: {
        type: OptionType.COMPONENT,
        description: "Your layouts: apply one, open it in the builder, or write it as code",
        component: LayoutManager,
    },
    confirmSeconds: {
        type: OptionType.NUMBER,
        description: "Seconds a newly applied layout stays on trial before it goes back by itself (5 to 120)",
        default: 15,
        onChange: v => setConfirmSeconds(v),
    },
    panicKeybind: {
        type: OptionType.STRING,
        description: "Shortcut that brings Discord's own layout back at once",
        default: "ctrl+alt+shift+0",
        hidden: true,
    },
    builderKeybind: {
        type: OptionType.STRING,
        description: "Shortcut that opens the builder",
        default: "ctrl+alt+shift+b",
        hidden: true,
    },
});

/** The settings pages sit on top of the interface: a layout on trial has to be seen. */
function closeSettings() {
    try {
        closeAllModals();
        FluxDispatcher.dispatch({ type: "USER_SETTINGS_MODAL_CLOSE" } as any);
        FluxDispatcher.dispatch({ type: "LAYER_POP_ALL" } as any);
    } catch (error) {
        logger.warn("Could not close the settings", error);
    }
}

function applyAndShow(id: string, replaced: SavedLayout | null = null) {
    closeSettings();
    applyLayout(id, { replaced, reason: "settings" });
}

// ---------------------------------------------------------------- shortcut recorder
function KeyRecorder({ value, onChange }: { value: string; onChange(combo: string): void; }) {
    const [recording, setRecording] = useState(false);

    useEffect(() => {
        if (!recording) return;
        recorder.active = true;
        const onKey = (event: KeyboardEvent) => {
            event.preventDefault();
            event.stopPropagation();
            if (event.key === "Escape") return setRecording(false);
            if (event.key === "Backspace" || event.key === "Delete") {
                onChange("");
                return setRecording(false);
            }
            const combo = comboFromEvent(event);
            if (!combo) return;
            if (!isUsableCombo(combo)) {
                showToast({ text: "Use Ctrl or Alt in the shortcut", variant: "critical", duration: 3000, position: "bottom" });
                return;
            }
            onChange(combo);
            setRecording(false);
        };
        window.addEventListener("keydown", onKey, true);
        return () => {
            recorder.active = false;
            window.removeEventListener("keydown", onKey, true);
        };
    }, [recording]);

    return (
        <button type="button" className={cl("chip", "keys", { "chip-on": recording })} onClick={() => setRecording(r => !r)}>
            {recording ? "Press the keys…" : value ? <span className={cl("markup")}>{prettyCombo(value)}</span> : "No shortcut"}
        </button>
    );
}

// ---------------------------------------------------------------- code
function ErrorList({ errors }: { errors: LayoutError[]; }) {
    return (
        <ul className={cl("errors")}>
            {errors.map((e, i) => (
                <li key={i}>
                    {e.line > 0 && <strong>{`Line ${e.line}`}</strong>}
                    <span>{e.message}</span>
                </li>
            ))}
        </ul>
    );
}

function CodeModal({ id, ...modalProps }: RenderModalProps & { id: string; }) {
    const record = getLayout(id)!;
    const [tab, setTab] = useState<"json" | "css">("json");
    const [json, setJson] = useState(() => layoutToText(record.layout));
    const [css, setCss] = useState(record.css);
    const parsed = parseLayout(json);

    // nothing is saved or applied unless the whole document is good
    const save = (): SavedLayout | null => {
        if (!parsed.ok) return null;
        return saveUserLayout({
            id: record.builtin ? undefined : record.id,
            name: record.builtin ? uniqueName(`${record.name} copy`) : record.name,
            layout: parsed.layout,
            css,
        });
    };

    return (
        <Modal
            {...modalProps}
            size="lg"
            title="Layout code"
            actions={[
                {
                    text: "Apply", variant: "primary", disabled: !parsed.ok,
                    onClick: () => {
                        // the version written over comes back if the new one is not kept
                        const replaced = record.builtin ? null : getLayout(record.id) ?? null;
                        const saved = save();
                        if (saved) applyAndShow(saved.id, replaced);
                    },
                },
                {
                    text: "Save", variant: "secondary", disabled: !parsed.ok,
                    onClick: () => {
                        if (!save()) return;
                        showToast({ text: "Layout saved", variant: "success", duration: 2500, position: "bottom" });
                        modalProps.onClose();
                    },
                },
            ]}
        >
            <div className={cl("code")}>
                <div className={cl("choice")}>
                    <button type="button" className={cl("chip", { "chip-on": tab === "json" })} onClick={() => setTab("json")}>Layout (JSON)</button>
                    <button type="button" className={cl("chip", { "chip-on": tab === "css" })} onClick={() => setTab("css")}>Your CSS</button>
                </div>
                {record.builtin && <Paragraph className={cl("hint")}>This layout is built in: saving makes a copy with your changes.</Paragraph>}
                {tab === "json" ? (
                    <>
                        <textarea className={cl("textarea")} spellCheck={false} value={json} onChange={e => setJson(e.currentTarget.value)} />
                        {parsed.ok
                            ? <Paragraph className={cl("valid")}>The document is valid.</Paragraph>
                            : <ErrorList errors={parsed.errors} />}
                    </>
                ) : (
                    <>
                        <textarea
                            className={cl("textarea")}
                            spellCheck={false}
                            placeholder="/* CSS that applies only while this layout does */"
                            value={css}
                            onChange={e => setCss(e.currentTarget.value)}
                        />
                        <Paragraph className={cl("hint")}>This CSS is loaded only while this layout is applied. Start your selectors with html.tc-interfaccia-on to be sure they go away with it.</Paragraph>
                    </>
                )}
            </div>
        </Modal>
    );
}

export function openCode(id: string) {
    if (getLayout(id)) openModal(props => <CodeModal {...props} id={id} />);
}

// ---------------------------------------------------------------- the list
async function importFromFile() {
    const file = await chooseFile(".json,application/json");
    if (!file) return;
    if (file.size > 1_000_000) {
        showToast({ text: "That file is too big to be a layout", variant: "critical", duration: 4000, position: "bottom" });
        return;
    }
    const result = importText(await file.text());
    if (result.ok) {
        showToast({ text: "Layout imported", variant: "success", duration: 2500, position: "bottom" });
    } else {
        Alerts.show({ title: "This file is not a layout", body: <ErrorList errors={result.errors.slice(0, 8)} />, confirmText: "OK" });
    }
}

function exportToFile(record: SavedLayout) {
    const safe = record.name.replace(/[^\w\- ]+/g, "").trim() || "layout";
    saveFile(new File([exportText(record)], `${safe}.interfaccia.json`, { type: "application/json" }));
}

function LayoutRow({ record, active, applied }: { record: SavedLayout; active: boolean; applied: boolean; }) {
    const [renaming, setRenaming] = useState(false);
    const [name, setName] = useState(record.name);

    return (
        <div className={cl("row", { "row-active": active })}>
            <div className={cl("row-head")}>
                {renaming ? (
                    <input
                        className={cl("input")}
                        type="text"
                        maxLength={60}
                        autoFocus
                        value={name}
                        onChange={e => setName(e.currentTarget.value)}
                        onKeyDown={e => {
                            if (e.key === "Enter") {
                                renameLayout(record.id, name);
                                setRenaming(false);
                            } else if (e.key === "Escape") {
                                setRenaming(false);
                            }
                        }}
                        onBlur={() => {
                            renameLayout(record.id, name);
                            setRenaming(false);
                        }}
                    />
                ) : record.builtin
                    ? <strong className={cl("row-name")}>{record.name}</strong>
                    : <strong className={cl("row-name", "markup")}>{record.name}</strong>}
                {record.builtin && <span className={cl("badge")}>Built-in</span>}
                {active && <span className={cl("badge", "badge-on")}>In use</span>}
                <span className={cl("row-keys")}><KeyRecorder value={record.keybind ?? ""} onChange={combo => setKeybind(record.id, combo)} /></span>
            </div>
            {record.about && <div className={cl("row-about")}>{record.about}</div>}
            <div className={cl("row-actions")}>
                <Button size="small" variant="primary" disabled={active && applied} onClick={() => applyAndShow(record.id)}>Apply</Button>
                {!record.native && (
                    <Button
                        size="small"
                        variant="secondary"
                        onClick={() => {
                            closeSettings();
                            openBuilder(record.id);
                        }}
                    >
                        Open in builder
                    </Button>
                )}
                {!record.native && <Button size="small" variant="secondary" onClick={() => openCode(record.id)}>Code</Button>}
                {!record.native && <Button size="small" variant="secondary" onClick={() => duplicateLayout(record.id)}>Duplicate</Button>}
                {!record.native && <Button size="small" variant="secondary" onClick={() => exportToFile(record)}>Export</Button>}
                {!record.builtin && <Button size="small" variant="secondary" onClick={() => setRenaming(true)}>Rename</Button>}
                {!record.builtin && (
                    <Button
                        size="small"
                        variant="dangerPrimary"
                        onClick={() => Alerts.show({
                            title: "Delete this layout?",
                            body: "It cannot be brought back.",
                            confirmText: "Delete",
                            cancelText: "Cancel",
                            onConfirm: () => {
                                const wasApplied = runtime.applied?.id === record.id;
                                deleteLayout(record.id);
                                if (wasApplied) applyLayout(DISCORD_ID, { reason: "the layout in use was deleted" });
                            },
                        })}
                    >
                        Delete
                    </Button>
                )}
            </div>
        </div>
    );
}

function LayoutManager() {
    useStore();
    const activeId = getActiveId();
    const missing = missingAnchors();

    return (
        <div className={cl("settings")}>
            <div className={cl("row-actions")}>
                <Button
                    size="small"
                    variant="primary"
                    onClick={() => {
                        closeSettings();
                        openBuilder();
                    }}
                >
                    Open the builder
                </Button>
                <Button size="small" variant="secondary" onClick={() => void importFromFile()}>Import a layout</Button>
                <Button size="small" variant="secondary" onClick={panic}>Back to Discord's layout</Button>
            </div>

            <div className={cl("shortcuts")}>
                <span>Panic shortcut</span>
                <KeyRecorder value={settings.store.panicKeybind} onChange={combo => { settings.store.panicKeybind = combo || "ctrl+alt+shift+0"; }} />
                <span>Builder shortcut</span>
                <KeyRecorder value={settings.store.builderKeybind} onChange={combo => { settings.store.builderKeybind = combo; }} />
            </div>

            <div className={cl("status", { "status-bad": missing.length > 0 })}>
                {!runtime.hits
                    ? <span>Discord's interface has not been read yet.</span>
                    : missing.length === 0
                        ? <span>Every piece of Discord's interface was found.</span>
                        : (
                            <>
                                <span>After a Discord update these pieces could not be found:</span>
                                {missing.map(hit => <span key={hit.id} className={cl("badge")}>{hit.label}</span>)}
                                <span>Layouts leave them where Discord puts them.</span>
                            </>
                        )}
                <button type="button" className={cl("chip")} onClick={() => refresh("Check again")}>Check again</button>
            </div>

            {allLayouts().map(record => (
                <LayoutRow key={record.id} record={record} active={record.id === activeId} applied={runtime.applied?.id === record.id || (!runtime.applied && record.id === DISCORD_ID)} />
            ))}
        </div>
    );
}
