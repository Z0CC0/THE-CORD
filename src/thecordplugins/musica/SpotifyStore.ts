/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2022 Vendicated and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

// From Vencord src/plugins/spotifyControls/SpotifyStore.ts (GPL-3.0-or-later), commit 443688b.

import { PluginNative } from "@utils/types";
import { findByProps, findByPropsLazy, proxyLazyWebpack } from "@webpack";
import { Flux, FluxDispatcher } from "@webpack/common";

import { settings } from "./settings";

const Native = VencordNative.pluginHelpers.Musica as PluginNative<typeof import("./native")>;

/** Windows virtual key codes of the media keys. */
const MediaKey = { next: 0xB0, prev: 0xB1, playPause: 0xB3 } as const;

/** How long a "Premium required" answer is believed before the Web API is tried again (so buying Premium needs no restart). */
const NO_PREMIUM_FOR = 10 * 60_000;

/**
 * Spotify's own answer for an account without Premium: a 403 whose body is
 * { error: { status: 403, message: "Player command failed: Premium required", reason: "PREMIUM_REQUIRED" } }.
 * Other 403s (restriction violated, reason "UNKNOWN") and every 401 are not this.
 */
function isPremiumRequired(e: any) {
    if (e?.status !== 403) return false;

    let { body } = e;
    if (body == null && typeof e.text === "string") {
        try {
            body = JSON.parse(e.text);
        } catch { }
    }
    return body?.error?.reason === "PREMIUM_REQUIRED";
}

export interface Track {
    id: string;
    name: string;
    duration: number;
    isLocal: boolean;
    album: {
        id: string;
        name: string;
        image: {
            height: number;
            width: number;
            url: string;
        };
    };
    artists: {
        id: string;
        href: string;
        name: string;
        type: string;
        uri: string;
    }[];
}

interface PlayerState {
    accountId: string;
    track: Track | null;
    volumePercent: number,
    isPlaying: boolean,
    repeat: boolean,
    position: number,
    context?: any;
    device?: Device;

    // added by patch
    actual_repeat: Repeat;
    shuffle: boolean;
}

interface Device {
    id: string;
    is_active: boolean;
}

type Repeat = "off" | "track" | "context";

// Don't wanna run before Flux and Dispatcher are ready!
export const SpotifyStore = proxyLazyWebpack(() => {
    // For some reason ts hates extends Flux.Store
    const { Store } = Flux;

    const SpotifySocket = findByProps("getActiveSocketAndDevice");
    const SpotifyAPI = findByPropsLazy("vcSpotifyMarker");

    const API_BASE = "https://api.spotify.com/v1/me/player";

    class SpotifyStore extends Store {
        public mPosition = 0;
        public _start = 0;

        public track: Track | null = null;
        public device: Device | null = null;
        public isPlaying = false;
        public repeat: Repeat = "off";
        public shuffle = false;
        public volume = 0;

        public isSettingPosition = false;

        public openExternal(path: string) {
            const url = settings.store.useSpotifyUris
                ? "spotify:" + path.replaceAll("/", (_, idx) => idx === 0 ? "" : ":")
                : "https://open.spotify.com" + path;

            VencordNative.native.openExternal(url);
        }

        // Need to keep track of this manually
        public get position(): number {
            let pos = this.mPosition;
            if (this.isPlaying) {
                pos += Date.now() - this._start;
            }
            return pos;
        }

        public set position(p: number) {
            this.mPosition = p;
            this._start = Date.now();
        }

        /** Until when Spotify's last "Premium required" answer is believed: media keys only meanwhile. */
        public noPremiumUntil = 0;

        /**
         * Play, pause, next and previous need Spotify Premium through the Web API.
         * Without it they fall back to the Windows media keys, which the Spotify
         * app (or whatever app holds the media session) picks up.
         */
        _control(key: number, method: "post" | "put", route: string, data?: any) {
            const useKeys = () => Native.pressMediaKey(key);
            if (settings.store.mediaKeysFallback && Date.now() < this.noPremiumUntil) return useKeys();

            return Promise.resolve().then(() => this._req(method, route, data)).catch((e: any) => {
                // Only Spotify saying "no Premium" goes to the media keys. Any other failure (network, 404, 429,
                // an expired token, a patch that no longer applies) must not press a key that some other app may take.
                if (settings.store.mediaKeysFallback && isPremiumRequired(e)) {
                    this.noPremiumUntil = Date.now() + NO_PREMIUM_FOR;
                    return useKeys();
                }
                console.error("[Musica] Spotify refused the command", e);
            });
        }

        prev() {
            this._control(MediaKey.prev, "post", "/previous");
        }

        /**
         * Back to the start of the track. Seeking needs Premium; without it the "previous" media key,
         * which Spotify itself turns into a restart once the track has played for a few seconds.
         */
        restart() {
            this._control(MediaKey.prev, "put", "/seek", { query: { position_ms: 0 } });
        }

        next() {
            this._control(MediaKey.next, "post", "/next");
        }

        setVolume(percent: number) {
            this._req("put", "/volume", {
                query: {
                    volume_percent: Math.round(percent)
                }

            }).then(() => {
                this.volume = percent;
                this.emitChange();
            });
        }

        setPlaying(playing: boolean) {
            this._control(MediaKey.playPause, "put", playing ? "/play" : "/pause");
        }

        setRepeat(state: Repeat) {
            this._req("put", "/repeat", {
                query: { state }
            });
        }

        setShuffle(state: boolean) {
            this._req("put", "/shuffle", {
                query: { state }
            }).then(() => {
                this.shuffle = state;
                this.emitChange();
            });
        }

        seek(ms: number) {
            if (this.isSettingPosition) return Promise.resolve();

            this.isSettingPosition = true;

            return this._req("put", "/seek", {
                query: {
                    position_ms: Math.round(ms)
                }
            }).catch((e: any) => {
                console.error("[VencordSpotifyControls] Failed to seek", e);
                this.isSettingPosition = false;
            });
        }

        _req(method: "post" | "get" | "put", route: string, data: any = {}) {
            if (this.device?.is_active)
                (data.query ??= {}).device_id = this.device.id;

            const { socket } = SpotifySocket.getActiveSocketAndDevice();
            return SpotifyAPI[method](socket.accountId, socket.accessToken, {
                url: API_BASE + route,
                ...data
            });
        }
    }

    const store = new SpotifyStore(FluxDispatcher, {
        SPOTIFY_PLAYER_STATE(e: PlayerState) {
            store.track = e.track;
            store.device = e.device ?? null;
            store.isPlaying = e.isPlaying ?? false;
            store.volume = e.volumePercent ?? 0;
            store.repeat = e.actual_repeat || "off";
            store.shuffle = e.shuffle ?? false;
            store.position = e.position ?? 0;
            store.isSettingPosition = false;
            store.emitChange();
        },
        SPOTIFY_SET_DEVICES({ devices }: { devices: Device[]; }) {
            store.device = devices.find(d => d.is_active) ?? devices[0] ?? null;
            store.emitChange();
        }
    });

    return store;
});
