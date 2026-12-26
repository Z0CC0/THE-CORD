/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The window of Comprimi: one row per file over the limit, with what its copy will be like, the progress
// and the outcome. File names sit in a class with "markup" in it, so Lingua leaves them alone.

import "./style.css";

import { classNameFactory } from "@utils/css";
import type { ModalAction, RenderModalProps } from "@vencord/discord-types";
import { closeModal, Modal, openModal, useEffect, useReducer } from "@webpack/common";

import { approve, cancelAll, getJobs, isApproved, isBusy, isWorking, type Job, subscribe, targetOf } from "./job";
import { formatBytes } from "./maths";

const cl = classNameFactory("tc-chat-comprimi-");
const MODAL_KEY = "tc-chat-comprimi";

function sizeText(job: Job): string {
    const before = formatBytes(job.size);
    if (job.status === "done" && job.resultSize) return `${before} → ${formatBytes(job.resultSize)}`;
    if (job.status === "ready" || job.status === "working") {
        return job.expectedSize
            ? `${before} → about ${formatBytes(job.expectedSize)}`
            : `${before} → at most ${formatBytes(targetOf(job))}`;
    }
    return before;
}

function stateText(job: Job, approved: boolean): string | null {
    switch (job.status) {
        case "reading": return "Reading the file…";
        case "ready": return approved ? "Waiting for its turn" : null;
        case "done": return "In the message box";
        default: return null;
    }
}

function Row({ job, approved }: { job: Job; approved: boolean; }) {
    const percent = Math.round(job.progress * 100);
    const state = stateText(job, approved);
    const stopped = job.status === "refused" || job.status === "failed";

    return (
        <div className={cl("row")}>
            <div className={cl("head")}>
                <span className={cl("markup-name")} title={job.name}>{job.name}</span>
                <span className={cl("size")}>{sizeText(job)}</span>
            </div>

            {!stopped && job.facts.length > 0 && (
                <div className={cl("facts")}>
                    {job.facts.map(fact => <span key={fact}>{fact}</span>)}
                </div>
            )}

            {job.status === "working" && (
                <div className={cl("progress")}>
                    <div className={cl("bar")} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
                        <div className={cl("fill")} style={{ width: `${percent}%` }} />
                    </div>
                    <span className={cl("percent")}>{`${percent}%`}</span>
                </div>
            )}

            {state && <div className={cl(job.status === "done" ? "done" : "state")}>{state}</div>}
            {job.note && <div className={cl(stopped ? "bad" : "warn")}>{job.note}</div>}
        </div>
    );
}

function CompressModal(props: RenderModalProps) {
    const [, redraw] = useReducer((n: number) => n + 1, 0);
    useEffect(() => subscribe(redraw), []);

    const jobs = getJobs();
    const approved = isApproved();
    const reading = jobs.some(j => j.status === "reading");
    const anyReady = jobs.some(j => j.status === "ready");
    const limit = jobs[0]?.limit;

    const cancel: ModalAction = { text: "Cancel", variant: "secondary", onClick: cancelAll };
    const actions: ModalAction[] = !approved && (anyReady || reading)
        ? [{ text: "Shrink", variant: "primary", onClick: approve, disabled: reading || !anyReady }, cancel]
        : isBusy() ? [cancel] : [{ text: "Close", variant: "secondary", onClick: cancelAll }];

    return (
        <Modal
            {...props}
            size="md"
            title="Shrink to fit"
            subtitle={limit ? `Over the upload limit here (${formatBytes(limit.bytes)}). The smaller copies go in the message box: nothing is sent.` : undefined}
            actions={actions}
        >
            <div className={cl("root")}>
                {limit?.source === "fallback" && (
                    <div className={cl("warn")}>Discord's limit could not be read, so 10 MB is assumed. You can set another one in the options of the Chat plugin.</div>
                )}
                {jobs.map(job => <Row key={job.id} job={job} approved={approved} />)}
            </div>
        </Modal>
    );
}

let open = false;

export function openWindow() {
    if (open) return;
    open = true;
    openModal(props => <CompressModal {...props} />, {
        modalKey: MODAL_KEY,
        // Escape or a click outside must not throw away minutes of encoding: only Cancel stops the work
        onCloseRequest: () => { if (!isWorking()) cancelAll(); },
        // however the window went away, nothing keeps running behind it
        onCloseCallback: () => {
            open = false;
            cancelAll();
        }
    });
}

export function closeWindow() {
    if (!open) return;
    open = false;
    closeModal(MODAL_KEY);
}
