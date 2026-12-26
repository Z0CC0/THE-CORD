/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

/*
 * Labels for the ids stored in the records. Discord's stores answer first; the "names" store
 * of the database (the last name seen while collecting) answers for what Discord no longer
 * knows: a server you left, a person who is in none of your chats any more.
 */

import { ChannelStore, GuildStore, UserStore } from "@webpack/common";

export type Names = Map<string, string>;

export interface Label {
    text: string;
    /** true for a fixed text of the interface, which gets translated; false for a name, which does not */
    fixed?: boolean;
}

export function personLabel(id: string, names: Names): Label {
    if (!id) return { text: "Unknown", fixed: true };
    const user = UserStore.getUser(id);
    const name = user?.globalName ?? user?.username ?? names.get(`u:${id}`);
    return name ? { text: name } : { text: id };
}

export function serverLabel(id: string, names: Names): Label {
    if (id === "@me") return { text: "Direct messages", fixed: true };
    const name = GuildStore.getGuild(id)?.name ?? names.get(`g:${id}`);
    return name ? { text: name } : { text: id };
}

export function chatLabel(id: string, names: Names): Label {
    const channel = ChannelStore.getChannel(id);
    if (!channel) {
        const stored = names.get(`c:${id}`);
        return { text: stored ?? id };
    }
    if (channel.guild_id) return { text: `#${channel.name}` };
    if (channel.name) return { text: channel.name };
    const people = (channel.recipients ?? []).map(userId => personLabel(userId, names).text);
    return people.length ? { text: `@${people.join(", ")}` } : { text: names.get(`c:${id}`) ?? id };
}
