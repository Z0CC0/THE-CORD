/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Videos: read, decoded, encoded again and written by Mediabunny (https://mediabunny.dev, MPL-2.0), which
// drives the browser's own WebCodecs. Nothing leaves the computer.
// This file is the only one that imports the library, and it is loaded with import() at the first video:
// its code runs only then.

import { BlobSource, BufferTarget, canEncodeAudio, canEncodeVideo, Conversion, Input, MATROSKA, MP4, Mp4OutputFormat, MPEG_TS, Output, QTFF, Quality, WEBM, WebMOutputFormat } from "mediabunny";

import { ComprimiError } from "./image";
import { MIB, renamed, type VideoPlan, type VideoSource } from "./maths";

export interface VideoProbe extends VideoSource {
    /** The file has sound, but in a format that cannot be decoded here: the copy would be silent. */
    audioUnreadable: boolean;
    /** How the sound of the copy is laid out: two channels at most, at a rate every encoder takes. */
    audioChannels: number;
    audioSampleRate: number;
}

// The containers videos come in (MP4, MOV, MKV, WebM, TS): naming them leaves the readers of the audio-only
// formats out of the build. BlobSource reads the file in pieces as they are needed (8 MiB kept at most),
// never whole.
const open = (file: File) => new Input({ formats: [MP4, QTFF, MATROSKA, WEBM, MPEG_TS], source: new BlobSource(file) });

const AAC_STEPS = [48_000, 64_000, 96_000, 128_000];

const finite = (n: unknown): number => typeof n === "number" && Number.isFinite(n) && n > 0 ? n : 0;

/** Size, length, frame rate and sound of a video, from its headers and its first packets. */
export async function probeVideo(file: File): Promise<VideoProbe> {
    const input = open(file);
    try {
        const video = await input.getPrimaryVideoTrack();
        if (!video) throw new ComprimiError("This file has no video that can be read here");
        if (!await video.canDecode()) throw new ComprimiError("This video's format cannot be decoded here");

        const width = await video.getDisplayWidth();
        const height = await video.getDisplayHeight();
        const durationSec = finite(await input.computeDuration());
        if (!width || !height || !durationSec) throw new ComprimiError("This file has no video that can be read here");

        let fps = 0;
        try { fps = finite((await video.computePacketStats(120)).averagePacketRate); } catch { /* unknown: 30 is assumed */ }

        const audio = await input.getPrimaryAudioTrack();
        let hasAudio = false;
        let audioBps = 0;
        let audioChannels = 2;
        let audioSampleRate = 48000;
        let minAudioBps = 0;
        if (audio) {
            hasAudio = await audio.canDecode().catch(() => false);
            if (hasAudio) {
                try { audioBps = finite((await audio.computePacketStats(250)).averageBitrate); } catch { /* unknown */ }
                audioChannels = Math.min(2, await audio.getNumberOfChannels() || 2);
                audioSampleRate = await audio.getSampleRate() === 44100 ? 44100 : 48000;
                // the first AAC bitrate the encoder here takes; when there is none this stays 0 and the copy gets Opus
                for (const bitrate of AAC_STEPS) {
                    if (await canEncodeAudio("aac", { bitrate, numberOfChannels: audioChannels, sampleRate: audioSampleRate })) {
                        minAudioBps = bitrate;
                        break;
                    }
                }
            }
        }

        return { width, height, durationSec, fps, hasAudio, audioBps, minAudioBps, audioChannels, audioSampleRate, audioUnreadable: !!audio && !hasAudio };
    } catch (err) {
        if (err instanceof ComprimiError) throw err;
        throw new ComprimiError("This video cannot be read here");
    } finally {
        input.dispose();
    }
}

export interface VideoResult {
    file: File;
    /** The sound could not be encoded and was left out. */
    audioDropped: boolean;
}

/**
 * One encode with the plan's numbers. H.264 and AAC in an MP4 play everywhere on Discord; where the browser
 * cannot encode them the copy is VP9 or VP8 with Opus in a WebM.
 */
export async function encodeVideo(file: File, probe: VideoProbe, plan: VideoPlan, signal: AbortSignal, onProgress: (progress: number) => void): Promise<VideoResult> {
    const input = open(file);
    let conversion: Conversion | null = null;
    const onAbort = () => void conversion?.cancel().catch(() => { });
    signal.addEventListener("abort", onAbort);

    try {
        const frame = { width: plan.width, height: plan.height, bitrate: plan.videoBps };
        const videoCodec = await canEncodeVideo("avc", frame) ? "avc"
            : await canEncodeVideo("vp9", frame) ? "vp9"
                : await canEncodeVideo("vp8", frame) ? "vp8"
                    : null;
        if (!videoCodec) throw new ComprimiError("No video encoder is available here");
        const mp4 = videoCodec === "avc";

        const sound = { bitrate: plan.audioBps, numberOfChannels: probe.audioChannels, sampleRate: probe.audioSampleRate };
        let audioCodec: "aac" | "opus" | null = null;
        if (plan.audioBps > 0) {
            if (mp4 && await canEncodeAudio("aac", sound)) audioCodec = "aac";
            // Opus only knows 48 kHz
            else if (await canEncodeAudio("opus", { ...sound, sampleRate: 48000 })) audioCodec = "opus";
        }

        const output = new Output({
            // the index at the start lets the video play while it loads, but holds the whole copy in memory
            // twice while it is written: only for copies of ordinary size
            format: mp4 ? new Mp4OutputFormat({ fastStart: plan.budgetBytes <= 64 * MIB ? "in-memory" : false }) : new WebMOutputFormat(),
            target: new BufferTarget()
        });

        conversion = await Conversion.init({
            input,
            output,
            tracks: "primary",
            showWarnings: false,
            // cover art and the like would eat into the budget
            tags: {},
            video: {
                width: plan.width,
                height: plan.height,
                // the plan keeps the proportions; "fill" only absorbs the rounding to even numbers
                fit: "fill",
                codec: videoCodec,
                quality: new Quality({ bitrate: plan.videoBps }),
                forceTranscode: true,
                // always said, even when unchanged: an encoder that is not told assumes 30 frames a second
                // and spends twice the bitrate on a 60 fps video (measured: 2.1 times the size asked for)
                frameRate: plan.fps
            },
            audio: audioCodec
                ? {
                    codec: audioCodec,
                    quality: new Quality({ bitrate: plan.audioBps }),
                    numberOfChannels: probe.audioChannels,
                    sampleRate: audioCodec === "opus" ? 48000 : probe.audioSampleRate,
                    forceTranscode: true
                }
                : { discard: true }
        });
        signal.throwIfAborted();

        const kept = conversion.utilizedTracks.map(t => t.type);
        if (!conversion.isValid || !kept.includes("video")) throw new ComprimiError("This video cannot be converted here");

        conversion.onProgress = onProgress;
        await conversion.execute();

        const { buffer } = output.target;
        if (!buffer) throw new ComprimiError("This video cannot be converted here");
        return {
            file: new File([buffer], renamed(file.name, mp4 ? "mp4" : "webm"), { type: mp4 ? "video/mp4" : "video/webm" }),
            audioDropped: plan.audioBps > 0 && !kept.includes("audio")
        };
    } finally {
        signal.removeEventListener("abort", onAbort);
        // closes decoders and encoders and drops what was read of the file
        input.dispose();
    }
}
