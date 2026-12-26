/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Equicord's GifMaker plugin (src/equicordplugins/gifMaker/index.tsx, GPL-3.0-or-later).
// Changes: the font list is fixed (no Google Fonts download), settings live in the Gifs plugin
// (gifMaker* keys), classes use the tc-gifs-maker- prefix.

import { Button } from "@components/Button";
import { getCurrentChannel } from "@utils/discord";
import { Margins } from "@utils/margins";
import { saveFile } from "@utils/web";
import type { RenderModalProps } from "@vencord/discord-types";
import { Modal, openModal, Select, Slider, TextInput, UploadHandler, useEffect, useRef, useState } from "@webpack/common";
import type { MouseEvent } from "react";

import { cl, logger } from "../collections/misc";
import { settings } from "../settings";
import { CAPTIONS, FONTS, getFontFamilyCss } from "./captions";
import { cleanupBlobUrl, createGif, loadImage, loadVideo } from "./encoder";
import { clamp, collectCandidateUrls, ensureGifUrl, getInitialSize, isLikelyVideoUrl, type MediaInfo, normalizeUrl, orderCandidateUrls, stripDiscordFormatParam } from "./media";
import { DEFAULT_OPTIONS, type GifMakerOptions } from "./types";

const mk = (name: string, mods?: Record<string, boolean>) => cl(`maker-${name}`, mods && Object.fromEntries(Object.entries(mods).map(([k, v]) => [`maker-${k}`, v])));

function resolveInitialSize(sourceWidth?: number, sourceHeight?: number, storedWidth?: number, storedHeight?: number): [number, number] {
    return getInitialSize(settings.store.gifMakerMaxWidth, settings.store.gifMakerMaxHeight, sourceWidth, sourceHeight, storedWidth, storedHeight);
}

const fontOptions = FONTS.map(f => ({ key: f, label: f, value: f }));

function FontSelector({ value, onSelect }: { value: string; onSelect: (font: string) => void; }) {
    return (
        <Select
            placeholder="Pick a font"
            options={fontOptions}
            maxVisibleItems={9}
            closeOnSelect={true}
            select={onSelect}
            isSelected={v => v === value}
            serialize={v => String(v)}
            renderOptionLabel={o => <span style={{ fontFamily: getFontFamilyCss(o.value) }}>{o.label}</span>}
            renderOptionValue={os => os[0] ? <span style={{ fontFamily: getFontFamilyCss(os[0].value) }}>{os[0].label}</span> : null}
        />
    );
}

function GifMakerModal({ url, isVideo, sourceWidth, sourceHeight, ...props }: RenderModalProps & MediaInfo) {
    const [options, setOptions] = useState<GifMakerOptions>(() => {
        const [width, height] = resolveInitialSize(sourceWidth, sourceHeight, settings.store.gifMakerLastWidth, settings.store.gifMakerLastHeight);
        return {
            width, height,
            captionMode: settings.store.gifMakerLastCaptionMode as GifMakerOptions["captionMode"],
            captionText: settings.store.gifMakerLastCaptionText,
            captionSize: settings.store.gifMakerLastCaptionSize,
            fontFamily: settings.store.gifMakerLastFontFamily || DEFAULT_OPTIONS.fontFamily,
            bubbleTipX: DEFAULT_OPTIONS.bubbleTipX,
            bubbleTipY: DEFAULT_OPTIONS.bubbleTipY,
            bubbleTipBase: settings.store.gifMakerLastBubbleTipBase,
        };
    });

    const [gifBlob, setGifBlob] = useState<Blob | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [generating, setGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const previewRef = useRef<HTMLImageElement>(null);
    const optionsRef = useRef(options);
    const generationRef = useRef(0);
    optionsRef.current = options;

    const patch = (partial: Partial<GifMakerOptions>) => {
        setOptions(prev => {
            const next = { ...prev, ...partial };
            settings.store.gifMakerLastWidth = next.width;
            settings.store.gifMakerLastHeight = next.height;
            settings.store.gifMakerLastCaptionMode = next.captionMode;
            settings.store.gifMakerLastCaptionText = next.captionText;
            settings.store.gifMakerLastCaptionSize = next.captionSize;
            settings.store.gifMakerLastFontFamily = next.fontFamily;
            settings.store.gifMakerLastBubbleTipBase = next.bubbleTipBase;
            return next;
        });
    };

    useEffect(() => {
        if (sourceWidth && sourceHeight) {
            const [w, h] = resolveInitialSize(sourceWidth, sourceHeight);
            setOptions(prev => ({ ...prev, width: w, height: h }));
            return;
        }
        if (isVideo) {
            loadVideo(url).then(v => {
                const [w, h] = resolveInitialSize(v.videoWidth, v.videoHeight);
                setOptions(prev => ({ ...prev, width: w, height: h }));
                cleanupBlobUrl(v);
                v.remove();
            }).catch(err => logger.error("GIF maker: auto-detect video failed", err));
            return;
        }
        loadImage(url).then(img => {
            const [w, h] = resolveInitialSize(img.naturalWidth, img.naturalHeight);
            setOptions(prev => ({ ...prev, width: w, height: h }));
            cleanupBlobUrl(img);
        }).catch(err => logger.error("GIF maker: auto-detect image failed", err));
    }, [sourceWidth, sourceHeight]);

    useEffect(() => {
        const timer = setTimeout(() => {
            const gen = ++generationRef.current;
            setGenerating(true);

            const { current } = optionsRef;
            createGif(url, isVideo, current).then(blob => {
                if (gen !== generationRef.current) return;
                setError(null);
                setGifBlob(blob);
                setPreviewUrl(prev => {
                    if (prev) URL.revokeObjectURL(prev);
                    return URL.createObjectURL(blob);
                });
                setGenerating(false);
            }).catch((err: unknown) => {
                if (gen !== generationRef.current) return;
                logger.error("GIF maker: generation failed", err);
                setError(err instanceof Error ? err.message : String(err));
                setGenerating(false);
            });
        }, 300);

        return () => clearTimeout(timer);
    }, [options.captionMode, options.captionText, options.captionSize, options.fontFamily, options.bubbleTipX, options.bubbleTipY, options.bubbleTipBase, options.width, options.height]);

    // the last preview URL is released when the modal goes away
    const previewUrlRef = useRef<string | null>(null);
    previewUrlRef.current = previewUrl;
    useEffect(() => () => { if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current); }, []);

    const handlePreviewClick = (e: MouseEvent<HTMLImageElement>) => {
        if (options.captionMode !== "speechbubble") return;
        const img = previewRef.current;
        if (!img) return;

        const rect = img.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width * options.width;
        const y = (e.clientY - rect.top) / rect.height * options.height;
        patch({ bubbleTipX: x, bubbleTipY: y });
    };

    const handleExport = () => {
        if (!gifBlob) return;
        saveFile(new File([gifBlob], "export.gif", { type: "image/gif" }));
    };

    const handleSend = () => {
        if (!gifBlob) return;

        const channel = getCurrentChannel();
        if (!channel) return;

        const file = new File([gifBlob], "export.gif", { type: "image/gif" });
        UploadHandler.promptToUpload([file], channel, 0);
        props.onClose?.();
    };

    return (
        <Modal
            {...props}
            size="lg"
            title="Make GIF"
            actions={[
                { text: "Send", variant: "primary", onClick: handleSend, disabled: !gifBlob },
                { text: "Export", variant: "secondary", onClick: handleExport, disabled: !gifBlob }
            ]}
        >
            <div className={mk("body")}>
                <div className={mk("preview-section")}>
                    <div className={mk("preview-wrapper")}>
                        <img
                            ref={previewRef}
                            alt="GIF preview"
                            src={previewUrl ?? ""}
                            onClick={handlePreviewClick}
                            className={mk("preview", { "preview-generating": generating, "preview-crosshair": options.captionMode === "speechbubble" })}
                        />

                        {generating && (
                            <div className={mk("generating-overlay")}>
                                Generating GIF...
                            </div>
                        )}

                        {error && !generating && (
                            <div className={mk("error-overlay")}>
                                {error}
                            </div>
                        )}
                    </div>
                </div>

                <div className={mk("controls")}>
                    <div className={mk("heading")}>Captions</div>
                    <div className={mk("modes")}>
                        {CAPTIONS.map(c => (
                            <Button
                                key={c.type}
                                size="min"
                                onClick={() => patch({ captionMode: c.type })}
                                variant={options.captionMode === c.type ? "primary" : "secondary"}
                            >
                                {c.name}
                            </Button>
                        ))}
                    </div>

                    {options.captionMode === "caption" && (
                        <div className={mk("section")}>
                            <div className={Margins.bottom16}>
                                <label className={mk("label")}>Text</label>
                                <TextInput
                                    value={options.captionText}
                                    onChange={v => patch({ captionText: v })}
                                    placeholder="Enter caption..."
                                />
                            </div>
                            <div className={mk("row")}>
                                <div>Font</div>
                                <div className={mk("font-selector")}>
                                    <FontSelector value={options.fontFamily} onSelect={font => patch({ fontFamily: font })} />
                                </div>
                            </div>
                            <div className={mk("row")}>
                                <div>Font size</div>
                                <Slider
                                    initialValue={options.captionSize}
                                    onValueChange={v => patch({ captionSize: Math.round(v) })}
                                    markers={[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                                    minValue={10}
                                    maxValue={100}
                                />
                                <span>{options.captionSize}px</span>
                            </div>
                        </div>
                    )}

                    {options.captionMode === "speechbubble" && (
                        <div className={mk("section")}>
                            <div className={mk("hint")}>
                                Click on the preview to position the bubble tip
                            </div>
                            <div className={mk("row")}>
                                <div>Tip base</div>
                                <Slider
                                    initialValue={Math.round(options.bubbleTipBase * 100)}
                                    onValueChange={v => patch({ bubbleTipBase: v / 100 })}
                                    minValue={0}
                                    maxValue={80}
                                />
                                <span>{Math.round(options.bubbleTipBase * 100)}%</span>
                            </div>
                        </div>
                    )}

                    <div className={mk("heading")}>Dimensions</div>
                    <div className={mk("dims-row")}>
                        <div className={mk("field")}>
                            <label className={mk("label")}>Width</label>
                            <input
                                type="number"
                                min={32}
                                max={1024}
                                value={options.width}
                                onChange={e => patch({ width: Number(e.target.value) })}
                                onBlur={e => patch({ width: clamp(Number(e.target.value), 32, 1024, 32) })}
                                className={mk("input")}
                                aria-label="Width"
                            />
                        </div>
                        <div className={mk("field")}>
                            <label className={mk("label")}>Height</label>
                            <input
                                type="number"
                                min={32}
                                max={1024}
                                value={options.height}
                                onChange={e => patch({ height: Number(e.target.value) })}
                                onBlur={e => patch({ height: clamp(Number(e.target.value), 32, 1024, 32) })}
                                className={mk("input")}
                                aria-label="Height"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </Modal>
    );
}

/** Opens the maker on a piece of media found by getMediaInfo (chat message, image). */
export function openGifMaker(info: MediaInfo) {
    openModal(modalProps => <GifMakerModal {...info} {...modalProps} />);
}

/** Opens the maker on a GIF picker item (Tenor result or a GIF in one of our folders). */
export function openGifMakerFromItem(item: Record<string, unknown>) {
    const directUrl = typeof item.url === "string" ? item.url : typeof item.src === "string" ? item.src : null;

    const candidates = collectCandidateUrls(item);
    const adjustedCandidates = new Set<string>();
    if (directUrl) adjustedCandidates.add(normalizeUrl(directUrl));
    for (const candidate of candidates) {
        adjustedCandidates.add(candidate);
    }

    const preferredUrl = directUrl ? normalizeUrl(directUrl) : null;
    const orderedUrls = orderCandidateUrls(preferredUrl, adjustedCandidates);
    if (!orderedUrls.length) return;

    try {
        const cleanedUrl = stripDiscordFormatParam(ensureGifUrl(orderedUrls[0]));
        openGifMaker({ url: cleanedUrl, isVideo: isLikelyVideoUrl(cleanedUrl) });
    } catch (err) {
        logger.error("GIF maker: bad picker item URL", err);
    }
}
