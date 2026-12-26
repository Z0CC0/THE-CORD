/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/* The plugin's own layer over Discord: the builder and the "Keep this layout?" bar. One element on <body>. */

import ErrorBoundary from "@components/ErrorBoundary";
import { createRoot } from "@webpack/common";
import type { Root } from "react-dom/client";

import { Builder, ConfirmBar } from "./builder";
import { keepLayout, revertLayout, runtime } from "./runtime";
import { useStore } from "./store";
import { cl } from "./ui";

const CONTAINER_ID = "tc-interfaccia-root";
let root: Root | null = null;

function Overlay() {
    useStore();
    return (
        <ErrorBoundary noop>
            {runtime.builderOpen && <Builder />}
            {runtime.confirm && !runtime.builderOpen && (
                <ConfirmBar key={runtime.confirm.endsAt} endsAt={runtime.confirm.endsAt} onKeep={keepLayout} onRevert={revertLayout} />
            )}
        </ErrorBoundary>
    );
}

export function mountOverlay() {
    if (root) return;
    const container = document.createElement("div");
    container.id = CONTAINER_ID;
    container.className = cl("root");
    document.body.append(container);
    root = createRoot(container);
    root.render(<Overlay />);
}

export function unmountOverlay() {
    root?.unmount();
    root = null;
    document.getElementById(CONTAINER_ID)?.remove();
}
