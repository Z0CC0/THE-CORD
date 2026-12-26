/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// The list of files being shrunk: read one after another, shrunk one after another, each handed back to
// Discord's own attach path when ready. The window only draws what is here.

import { Logger } from "@utils/Logger";
import { ChannelStore, showToast, UploadHandler } from "@webpack/common";

import { settings } from "../settings";
import { compressImage, ComprimiError, isAnimatedImage } from "./image";
import type { Limit } from "./limit";
import { budgetBytes, formatBytes, formatDuration, imageTarget, type Kind, kindOf, planVideo, retryVideo, SAFETY_IMAGE, type VideoPlan, type VideoRefusal } from "./maths";
import type { VideoProbe } from "./video";

const logger = new Logger("Chat/Comprimi");

/**
 * reading: being looked at. ready: can be shrunk, waiting for its turn (or for the user's yes).
 * refused: cannot be shrunk, with the reason. failed: tried, did not work.
 */
export type Status = "reading" | "ready" | "working" | "done" | "refused" | "failed";

export interface Job {
    id: number;
    /** Dropped as soon as the job is over, so the file can leave memory. */
    file: File | null;
    name: string;
    size: number;
    kind: Kind;
    channelId: string;
    draftType: number;
    limit: Limit;
    status: Status;
    /** 0-1 while working. */
    progress: number;
    /** Short facts about the copy: frame, frame rate, quality. One text each. */
    facts: string[];
    /** A full sentence: why not, or a warning. */
    note?: string;
    /** Size the copy should have (videos), then the size it has. */
    expectedSize?: number;
    resultSize?: number;
    probe?: VideoProbe;
    plan?: VideoPlan;
}

interface Session {
    jobs: Job[];
    controller: AbortController;
    /** The user said yes, or the option says not to ask. */
    approved: boolean;
    pumping: boolean;
}

let session: Session | null = null;
let nextId = 1;
const listeners = new Set<() => void>();

/** Files this part made: they are let through when they come back along the attach path. */
const ours = new WeakSet<File>();
export const isOurs = (file: File) => ours.has(file);

/** Set by index.ts: this file knows nothing about the window. */
export const windowHooks = { open: () => { }, close: () => { } };

export function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

function notify() {
    for (const listener of listeners) listener();
}

export const getJobs = (): readonly Job[] => session?.jobs ?? [];
export const isApproved = () => !!session?.approved;
export const isBusy = () => !!session?.jobs.some(j => j.status === "reading" || j.status === "working" || (session!.approved && j.status === "ready"));
export const isWorking = () => !!session?.jobs.some(j => j.status === "working");

// ---- texts

const QUALITY_TEXT = { high: "Quality: high", good: "Quality: good", fair: "Quality: fair", low: "Quality: low" } as const;

function videoFacts(probe: VideoProbe, plan: VideoPlan): string[] {
    const from = `${probe.width}×${probe.height}`;
    const to = `${plan.width}×${plan.height}`;
    const fps = `${Math.round(plan.fps * 100) / 100} fps`;
    return [
        plan.width < probe.width || plan.height < probe.height ? `${from} → ${to}` : to,
        plan.halvedFps ? `${Math.round(probe.fps)} → ${fps}` : fps,
        QUALITY_TEXT[plan.quality]
    ];
}

function refusalText(refusal: VideoRefusal, limit: number): string {
    return `Too long to fit: ${formatDuration(refusal.durationSec)} in ${formatBytes(limit)} leaves ${Math.floor(refusal.availableBps / 1000)} kbps, and a watchable copy takes ${Math.ceil(refusal.neededBps / 1000)} kbps. About ${formatDuration(refusal.maxSeconds)} of this video would fit.`;
}

// ---- the work

/** Looks at one file: what it is, what its copy would be like, or why there can be none. */
async function prepare(job: Job) {
    const file = job.file!;

    if (job.kind === "gif" || job.kind === "other") {
        job.status = "refused";
        job.note = job.kind === "gif" ? "Animated GIFs cannot be shrunk" : "This kind of file cannot be shrunk";
        return;
    }

    if (job.kind === "image") {
        if (await isAnimatedImage(file)) {
            job.status = "refused";
            job.note = "Animated images cannot be shrunk";
            return;
        }
        job.facts = [imageTarget(file.type, file.name).ext === "jpg" ? "Stays a JPEG, as sharp as fits" : "Becomes a WebP, as sharp as fits"];
        job.status = "ready";
        return;
    }

    const { probeVideo } = await import("./video");
    const probe = await probeVideo(file);
    const plan = planVideo(probe, job.limit.bytes);
    if (!plan.ok) {
        job.status = "refused";
        job.note = refusalText(plan, job.limit.bytes);
        return;
    }
    job.probe = probe;
    job.plan = plan;
    job.facts = videoFacts(probe, plan);
    job.expectedSize = plan.expectedBytes;
    if (probe.audioUnreadable) job.note = "The sound is in a format that cannot be decoded here: the copy will be silent";
    job.status = "ready";
}

async function shrinkVideo(job: Job, signal: AbortSignal, onProgress: (p: number) => void): Promise<File> {
    const { encodeVideo } = await import("./video");
    const limit = job.limit.bytes;
    const file = job.file!;

    let result = await encodeVideo(file, job.probe!, job.plan!, signal, onProgress);
    if (result.file.size > limit) {
        // the encoder went over its bitrate: once more, lower by as much as it went over and a little more
        const second = retryVideo(job.probe!, limit, job.plan!, result.file.size);
        if (!second.ok) throw new ComprimiError(`The copy came out at ${formatBytes(result.file.size)}, over the limit, and a smaller one would not be watchable`);

        job.plan = second;
        job.facts = videoFacts(job.probe!, second);
        job.expectedSize = second.expectedBytes;
        job.note = `The first copy came out at ${formatBytes(result.file.size)}: trying once more, smaller`;
        job.progress = 0;
        notify();

        result = await encodeVideo(file, job.probe!, second, signal, onProgress);
        if (result.file.size > limit) throw new ComprimiError(`Still ${formatBytes(result.file.size)} after two tries, over the limit of ${formatBytes(limit)}`);
        job.note = undefined;
    }
    if (result.audioDropped) job.note = "The sound could not be encoded here: the copy is silent";
    return result.file;
}

async function work(job: Job, signal: AbortSignal) {
    job.status = "working";
    job.progress = 0;
    notify();

    let lastDraw = 0;
    const onProgress = (progress: number) => {
        job.progress = Math.max(0, Math.min(1, progress));
        // the encoder reports far more often than a bar needs
        const now = performance.now();
        if (now - lastDraw < 100) return;
        lastDraw = now;
        notify();
    };

    let copy: File;
    if (job.kind === "image") {
        const result = await compressImage(job.file!, job.limit.bytes, signal, onProgress);
        job.facts = [`${result.width}×${result.height}`, `Quality: ${result.quality}%`];
        copy = result.file;
    } else {
        copy = await shrinkVideo(job, signal, onProgress);
    }
    signal.throwIfAborted();

    const channel = ChannelStore.getChannel(job.channelId);
    if (!channel) throw new ComprimiError("The chat this file was for is gone");

    // Discord's own attach path, the one a drop or a paste takes: the copy shows up in the message box
    ours.add(copy);
    await UploadHandler.promptToUpload([copy], channel, job.draftType);

    job.resultSize = copy.size;
    job.progress = 1;
    job.status = "done";
}

async function pump(current: Session) {
    if (current.pumping) return;
    current.pumping = true;
    const { signal } = current.controller;

    try {
        for (; ;) {
            if (signal.aborted) return;
            const job = current.jobs.find(j => j.status === "reading")
                ?? (current.approved ? current.jobs.find(j => j.status === "ready") : undefined);
            if (!job) break;

            try {
                if (job.status === "reading") await prepare(job);
                else await work(job, signal);
            } catch (err) {
                if (signal.aborted) return;
                job.status = job.status === "reading" ? "refused" : "failed";
                if (err instanceof ComprimiError) {
                    job.note = err.message;
                } else {
                    logger.error(`Could not shrink ${job.kind}`, err);
                    job.note = "Something went wrong while shrinking this file";
                }
            }
            if (signal.aborted) return;
            if (job.status !== "ready") job.file = null;
            notify();
        }
    } finally {
        current.pumping = false;
    }

    if (signal.aborted || session !== current || !current.approved) return;

    // everything is in the message box: nothing left to read in the window
    const done = current.jobs.filter(j => j.status === "done");
    if (done.length === current.jobs.length && !current.jobs.some(j => j.note)) {
        const before = done.reduce((sum, j) => sum + j.size, 0);
        const after = done.reduce((sum, j) => sum + (j.resultSize ?? 0), 0);
        endSession();
        showToast({ text: `Shrunk from ${formatBytes(before)} to ${formatBytes(after)}`, variant: "success", duration: 4000, position: "bottom" });
    }
}

// ---- what the rest calls

/** Files over the limit, as they were caught on the attach path. Opens the window. */
export function enqueue(files: File[], channelId: string, draftType: number, limit: Limit) {
    session ??= {
        jobs: [],
        controller: new AbortController(),
        approved: settings.store.compressWithoutAsking,
        pumping: false
    };

    for (const file of files) {
        session.jobs.push({
            id: nextId++,
            file,
            name: file.name,
            size: file.size,
            kind: kindOf(file.name, file.type),
            channelId,
            draftType,
            limit,
            status: "reading",
            progress: 0,
            facts: []
        });
    }

    notify();
    windowHooks.open();
    void pump(session);
}

/** The user's yes. */
export function approve() {
    if (!session || session.approved) return;
    session.approved = true;
    notify();
    void pump(session);
}

function endSession() {
    const current = session;
    if (!current) return;
    session = null;
    // stops the encoder at work; Mediabunny closes decoders and encoders, the canvas is emptied
    current.controller.abort();
    for (const job of current.jobs) job.file = null;
    notify();
    windowHooks.close();
}

/** Stops everything and forgets the list. Also what closing the window does. */
export function cancelAll() {
    endSession();
}

/** The size an image is brought under, for the window (a video has its own expected size). */
export const targetOf = (job: Job) => budgetBytes(job.limit.bytes, SAFETY_IMAGE);
