/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Keeps the GIF picker open after a GIF is sent.
 * Discord closes it in two places of the chat box module: right after the
 * click (handler of the picked GIF) and again once the message is sent
 * (promise of the submit, flagged isGif). Both are routed through $self.
 * Verified against the Discord web bundle of 2026-10-27.
 */

import { Patch } from "@utils/types";

import { settings } from "./settings";

export const keepOpenPatches: Omit<Patch, "plugin">[] = [
    {
        find: 'source_object:"GIF Picker",gif_url:',
        replacement: [
            {
                // (gif, event) => { ...send...; closeExpressionPicker(); editorRef.current?.focus() }
                match: /(\(\i,(\i)\)=>\{if\(\2\?\.shiftKey===!0.{0,400}?gif_id:\i\.id\};\i\(\i\.url,void 0,void 0,!0,void 0,\i\)\})\(0,(\i\.\i)\)\(\),(\i)\.current\?\.focus\(\)\}/,
                replace: "$1$self.afterSelect($2,()=>(0,$3)(),()=>$4.current?.focus())}"
            },
            {
                // sendMessage({...isGif...}).then(({shouldRefocus}) => { ...; closeExpressionPicker(); shouldRefocus && editorRef.current?.focus() })
                match: /(isGif:(\i),gifMetadata:\i\}\)\.then\((\i)=>\{let\{shouldClear:\i,shouldRefocus:(\i)\}=\3.{0,400}?\i&&\(\i\(!1\),)\(0,(\i\.\i)\)\(\),\4&&(\i)\.current\?\.focus\(\)\)/,
                replace: "$1$self.afterSubmit($2,$4,()=>(0,$5)(),()=>$6.current?.focus()))"
            }
        ]
    }
];

/** Decided on click, consumed when the message has been sent. */
let keepNext = true;

function shouldKeep(event?: { ctrlKey?: boolean; metaKey?: boolean; }) {
    if (!settings.store.keepPickerOpen) return false;
    if (settings.store.closeWithCtrl && (event?.ctrlKey || event?.metaKey)) return false;
    return true;
}

/** Right after a GIF is clicked (both the "send" and the Shift "insert link" paths). */
export function afterSelect(event: { ctrlKey?: boolean; metaKey?: boolean; } | undefined, closePicker: () => void, focusChat: () => void) {
    keepNext = shouldKeep(event);
    if (!keepNext) {
        closePicker();
        focusChat();
        return;
    }
    if (settings.store.focusChatAfterSend) focusChat();
}

/** When any message has been sent. Only GIF sends are touched. */
export function afterSubmit(isGif: boolean, shouldRefocus: boolean, closePicker: () => void, focusChat: () => void) {
    if (!isGif || !keepNext) {
        closePicker();
        if (shouldRefocus) focusChat();
        return;
    }
    if (settings.store.focusChatAfterSend && shouldRefocus) focusChat();
}
