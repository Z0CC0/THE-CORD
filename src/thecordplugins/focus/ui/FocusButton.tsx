/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * The Focus button, at the top of the server list through the engine's ServerListAPI: always in
 * view, one click away, and it carries the name of the profile that is on.
 */

import { plugins } from "@api/PluginManager";
import { openPluginModal } from "@components/settings/tabs/plugins/PluginModal";
import { classes } from "@utils/misc";
import { ContextMenuApi, Menu, showToast, Tooltip } from "@webpack/common";
import type { MouseEvent } from "react";

import { isStockName, Profile } from "../logic";
import { cl } from "../names";
import { getActive, getProfiles, setActive, toggleLast, useFocus } from "../profiles";
import { openRecapModal } from "../recap/RecapModal";
import { settings } from "../settings";

/** A profile name: the three examples are translated until renamed, a name the user typed never is. */
export function ProfileName({ profile }: { profile: Pick<Profile, "id" | "name">; }) {
    return <span className={isStockName(profile) ? undefined : cl("markup")}>{profile.name}</span>;
}

function announce(profile: Profile | null) {
    showToast({ text: profile ? `Focus on: ${profile.name}` : "Focus is off" });
}

function choose(id: string | null) {
    ContextMenuApi.closeContextMenu();
    setActive(id);
    announce(getActive());
}

/** The keybind: off, or back on with the profile used last. */
export function toggleFocus() {
    announce(toggleLast());
}

function FocusMenu() {
    const active = getActive();
    return (
        <Menu.Menu navId="tc-focus-menu" onClose={ContextMenuApi.closeContextMenu}>
            <Menu.MenuGroup label="Focus">
                <Menu.MenuRadioItem id="tc-focus-off" group="tc-focus-profile" label="Off" checked={!active} action={() => choose(null)} />
                {getProfiles().map(p => (
                    <Menu.MenuRadioItem
                        key={p.id}
                        id={`tc-focus-profile-${p.id}`}
                        group="tc-focus-profile"
                        // typed as a string, but Discord's menu takes any node as a label
                        label={<ProfileName profile={p} /> as any}
                        checked={active?.id === p.id}
                        action={() => choose(p.id)}
                    />
                ))}
            </Menu.MenuGroup>
            <Menu.MenuSeparator />
            {settings.store.recap && <Menu.MenuItem id="tc-focus-open-recap" label="Open recap" action={openRecapModal} />}
            <Menu.MenuItem id="tc-focus-edit" label="Edit profiles" action={() => openPluginModal(plugins.Focus)} />
        </Menu.Menu>
    );
}

function FocusIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="3.5" fill="currentColor" />
        </svg>
    );
}

export function FocusButton() {
    const { focus } = settings.use(["focus"]);
    const { active, silenced } = useFocus();
    if (!focus) return null;

    const tip = active
        ? <span><ProfileName profile={active} />{silenced > 0 && <>{" · "}<span className={cl("markup")}>{silenced}</span>{" "}<span>silenced</span></>}</span>
        : "Focus is off";

    return (
        <div className={cl("slot")}>
            <Tooltip text={tip} position="right">
                {tooltipProps => (
                    <button
                        {...tooltipProps}
                        className={classes(cl("button"), active && cl("button-on"))}
                        aria-label="Focus"
                        onClick={(e: MouseEvent<HTMLButtonElement>) => ContextMenuApi.openContextMenu(e, () => <FocusMenu />)}
                    >
                        <FocusIcon />
                        {active && <span className={classes(cl("button-name"), !isStockName(active) && cl("markup"))}>{active.name}</span>}
                    </button>
                )}
            </Tooltip>
        </div>
    );
}
