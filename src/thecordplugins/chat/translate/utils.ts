/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's Translate plugin (src/plugins/translate/utils.ts, GPL-3.0-or-later). Changes: the native
// helper is VencordNative.pluginHelpers.Chat; TranslationValue also carries sourceLanguageCode (the provider's code
// of the detected language, when it gives one) so the automatic translation can tell when a message is already in
// the output language (isOutputLanguage); translate() takes an onError argument so automatic translations can fail
// without a toast; the generic error toast no longer mentions a support server; hasTranslatableText comes from the
// previous Chat translate code; cl lives in ui.tsx.

import { onlyOnce } from "@utils/onlyOnce";
import { PluginNative } from "@utils/types";
import { showToast } from "@webpack/common";

import { resetLanguageDefaults, settings } from "../settings";
import { DeeplLanguages, deeplLanguageToGoogleLanguage, GoogleLanguages, KagiLanguages } from "./languages";

const Native = VencordNative.pluginHelpers.Chat as PluginNative<typeof import("../native")>;

interface GoogleData {
    translation: string;
    sourceLanguage: string;
}

interface DeeplData {
    translations: {
        detected_source_language: string;
        text: string;
    }[];
}

interface KagiData {
    translation: string;
    detected_language: {
        label: string;
    };
}

export interface TranslationValue {
    /** Name of the detected language ("Italian"), as the provider labels it. */
    sourceLanguage: string;
    /** The provider's code of the detected language ("it", "EN"...), when it gives one. */
    sourceLanguageCode?: string;
    text: string;
}

export const getLanguages = () => {
    if (IS_WEB) {
        return GoogleLanguages;
    }
    switch (settings.store.service) {
        case "google":
            return GoogleLanguages;
        case "kagi":
            return KagiLanguages;
        default:
            return DeeplLanguages;
    }
};

/**
 * Translate text with the chosen service, from/to the languages set for this kind of message.
 * onError "toast" (the default) shows the failure to the user; "silent" only rejects, for the automatic
 * translation of incoming messages, which must not toast on every message.
 */
export async function translate(kind: "received" | "sent", text: string, onError: "toast" | "silent" = "toast"): Promise<TranslationValue> {
    const translate = IS_WEB ? googleTranslate : (() => {
        switch (settings.store.service) {
            case "google":
                return googleTranslate;
            case "kagi":
                return kagiTranslate;
            default:
                return deeplTranslate;
        }
    })();

    try {
        return await translate(
            text,
            settings.store[`${kind}Input`],
            settings.store[`${kind}Output`]
        );
    } catch (e) {
        const userMessage = typeof e === "string"
            ? e
            : "Something went wrong. If this issue persists, please check the console.";

        if (onError === "toast") showToast({ text: userMessage, variant: "critical" });

        throw e instanceof Error
            ? e
            : new Error(userMessage);
    }
}

/** Text worth sending to a translator: at least one letter, not just a link, an emoji, a mention or a number. */
export function hasTranslatableText(text: string): boolean {
    const stripped = text
        .replace(/https?:\/\/\S+/g, "")
        .replace(/<a?:\w+:\d+>/g, "")
        .replace(/<[@#][!&]?\d+>/g, "");
    return /\p{L}/u.test(stripped);
}

/**
 * True when the detected language is the one the text was translated to, so there is nothing worth showing.
 * Codes are compared through the Google spelling ("EN" / "en-us" / "en" all match); a plain code also matches
 * its regional variants ("zh" and "zh-CN"), two different regions do not ("zh-CN" and "zh-TW"). Providers
 * that only give a name (Kagi) are compared by name.
 */
export function isOutputLanguage(value: TranslationValue, output: string): boolean {
    if (value.sourceLanguageCode) {
        const norm = (code: string) => deeplLanguageToGoogleLanguage(code.toLowerCase()).toLowerCase();
        const a = norm(value.sourceLanguageCode);
        const b = norm(output);
        if (a === b) return true;
        const [aBase, aRegion] = a.split("-");
        const [bBase, bRegion] = b.split("-");
        return aBase === bBase && (!aRegion || !bRegion);
    }
    const label = (getLanguages() as Record<string, string>)[output];
    return !!label && label === value.sourceLanguage;
}

async function googleTranslate(text: string, sourceLang: string, targetLang: string): Promise<TranslationValue> {
    const url = "https://translate-pa.googleapis.com/v1/translate?" + new URLSearchParams({
        "params.client": "gtx",
        "dataTypes": "TRANSLATION",
        "key": "AIzaSyDLEeFI5OtFBwYBIoK_jj5m32rZK5CkCXA", // some google API key
        "query.sourceLanguage": sourceLang,
        "query.targetLanguage": targetLang,
        "query.text": text,
    });

    const res = await fetch(url);
    if (!res.ok)
        throw new Error(
            `Failed to translate "${text}" (${sourceLang} -> ${targetLang})`
            + `\n${res.status} ${res.statusText}`
        );

    const { sourceLanguage, translation }: GoogleData = await res.json();

    return {
        sourceLanguage: GoogleLanguages[sourceLanguage] ?? sourceLanguage,
        sourceLanguageCode: sourceLanguage,
        text: translation
    };
}

function fallbackToGoogle(text: string, sourceLang: string, targetLang: string): Promise<TranslationValue> {
    return googleTranslate(
        text,
        deeplLanguageToGoogleLanguage(sourceLang),
        deeplLanguageToGoogleLanguage(targetLang)
    );
}

const showDeeplApiQuotaToast = onlyOnce(
    () => showToast({ text: "Deepl API quota exceeded. Falling back to Google Translate", variant: "critical" })
);

async function deeplTranslate(text: string, sourceLang: string, targetLang: string): Promise<TranslationValue> {
    if (!settings.store.deeplApiKey) {
        showToast({ text: "DeepL API key is not set. Resetting to Google", variant: "critical" });

        settings.store.service = "google";
        resetLanguageDefaults();

        return fallbackToGoogle(text, sourceLang, targetLang);
    }

    // CORS jumpscare
    const { status, data } = await Native.makeDeeplTranslateRequest(
        settings.store.service === "deepl-pro",
        settings.store.deeplApiKey,
        JSON.stringify({
            text: [text],
            target_lang: targetLang,
            source_lang: sourceLang.split("-")[0]
        })
    );

    switch (status) {
        case 200:
            break;
        case -1:
            throw "Failed to connect to DeepL API: " + data;
        case 403:
            throw "Invalid DeepL API key or version";
        case 456:
            showDeeplApiQuotaToast();
            return fallbackToGoogle(text, sourceLang, targetLang);
        default:
            throw new Error(`Failed to translate "${text}" (${sourceLang} -> ${targetLang})\n${status} ${data}`);
    }

    const { translations }: DeeplData = JSON.parse(data);
    const src = translations[0].detected_source_language;

    return {
        sourceLanguage: DeeplLanguages[src] ?? src,
        sourceLanguageCode: src,
        text: translations[0].text
    };
}

async function kagiTranslate(text: string, sourceLang: string, targetLang: string): Promise<TranslationValue> {
    const { status, data } = await Native.makeKagiTranslateRequest(
        settings.store.kagiSession, text, sourceLang, targetLang
    );

    switch (status) {
        case 200:
            break;
        case 401:
            throw "Invalid or expired Kagi session token";
        default:
            throw new Error(`Failed to translate "${text}" (${sourceLang} -> ${targetLang})\n${status} ${data}`);
    }

    const { detected_language, translation }: KagiData = data;

    return {
        sourceLanguage: detected_language.label,
        text: translation
    };
}
