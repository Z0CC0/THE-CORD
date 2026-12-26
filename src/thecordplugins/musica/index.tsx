/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Musica: Spotify while you are in Discord.
 *  - no auto-pause while talking, free listen along, activity kept when idle
 *    (patches from Vencord's SpotifyCrack, GPL-3.0-or-later)
 *  - player above the account panel (Vencord's SpotifyControls,
 *    GPL-3.0-or-later), with a media keys fallback for accounts without
 *    Premium (native.ts)
 */

import ErrorBoundary from "@components/ErrorBoundary";
import definePlugin from "@utils/types";

import { stopMatchBackground } from "./background";
import { translations } from "./lang";
import { Player } from "./PlayerComponent";
import { settings, toggleHoverControls } from "./settings";

export default definePlugin({
    name: "Musica",
    description: "Spotify keeps playing while you talk, and a player at the bottom left to skip, pause and seek",
    authors: [{ name: "Z0CC0", id: 0n }],
    tags: ["Media", "Activity"],
    enabledByDefault: true,
    settings,
    /** Picked up by the Lingua plugin, one entry per language code. */
    translations,

    patches: [
        // ---- from SpotifyCrack
        {
            find: 'dispatch({type:"SPOTIFY_PROFILE_UPDATE"',
            replacement: {
                match: /SPOTIFY_PROFILE_UPDATE.+?isPremium:(?="premium"===(\i)\.body\.product)/,
                replace: (m, req) => `${m}(${req}.body.product="premium")&&`
            },
        },
        {
            find: "}getPlayableComputerDevices(){",
            replacement: [
                {
                    predicate: () => settings.store.noSpotifyAutoPause,
                    match: /(?<=function \i\(\){)(?=.{0,200}SPOTIFY_AUTO_PAUSED\))/,
                    replace: "return;"
                },
                {
                    predicate: () => settings.store.keepSpotifyActivityOnIdle,
                    match: /(shouldShowActivity\(\){.{0,50})&&!\i\.\i\.isIdle\(\)/,
                    replace: "$1"
                }
            ]
        },

        // ---- from SpotifyControls
        {
            find: "#{intl::USER_PROFILE_ACCOUNT_POPOUT_BUTTON_A11Y_LABEL}",
            replacement: {
                // react.jsx)(AccountPanel, { ..., showTaglessAccountPanel: blah })
                match: /(?<=\i\.jsxs?\)\()(\i),{(?=[^}]*?userTag:\i,occluded:)/,
                // react.jsx(WrapperComponent, { VencordOriginal: AccountPanel, ...
                replace: "$self.PanelWrapper,{VencordOriginal:$1,"
            }
        },
        {
            find: ".PLAYER_DEVICES",
            replacement: [{
                // Adds POST and a Marker to the SpotifyAPI (so we can easily find it)
                match: /get:(\i)\.bind\(null,(\i\.\i)\.get\)/,
                replace: "post:$1.bind(null,$2.post),vcSpotifyMarker:1,$&"
            },
            {
                // Spotify Connect API returns status 202 instead of 204 when skipping tracks.
                // Discord rejects 202 which causes the request to send twice. This patch prevents this.
                match: /202===\i\.status/,
                replace: "false",
            }]
        },
        {
            find: 'repeat:"off"!==',
            replacement: [
                {
                    // Discord doesn't give you shuffle state and the repeat kind, only a boolean
                    match: /repeat:"off"!==(\i),/,
                    replace: "shuffle:arguments[2]?.shuffle_state??false,actual_repeat:$1,$&"
                },
                {
                    match: /(?<=artists.filter\(\i=>).{0,10}\i\.id\)&&/,
                    replace: ""
                }
            ]
        },
    ],

    start: () => toggleHoverControls(settings.store.hoverControls),

    stop: () => stopMatchBackground(),

    PanelWrapper({ VencordOriginal, ...props }) {
        const { player } = settings.use(["player"]);
        return (
            <>
                {player && (
                    <ErrorBoundary
                        fallback={() => (
                            <div className="vc-spotify-fallback">
                                <p>Failed to render Spotify Modal :(</p>
                                <p >Check the console for errors</p>
                            </div>
                        )}
                    >
                        <Player />
                    </ErrorBoundary>
                )}

                <VencordOriginal {...props} />
            </>
        );
    }
});
