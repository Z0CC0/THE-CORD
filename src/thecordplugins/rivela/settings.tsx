/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Options of Vencord's MessageLogger, ShowHiddenChannels, ValidUser and ValidReply
// plugins (GPL-3.0-or-later, commit 443688b), merged and reworded; the registro group
// is Testcord's MessageLoggerTestcord (see the comment there).

import { definePluginSettings } from "@api/Settings";
import { Button } from "@components/Button";
import { OptionType } from "@utils/types";

import { ShowMode } from "./canali/misc";
import { addDeleteStyle } from "./eliminati";
import { openEventLogModal } from "./eventi/EventLogModal";
import { applyLimit, DEFAULT_MAX_EVENTS } from "./eventi/log";
import { MessageLogActions } from "./registro";
import { LogCleanup } from "./registro/cleanup";
import { SafeChooseImageCacheDir, SafeOpenAttachmentsFolder, SafeSaveLogsBackup } from "./registro/settingsComponents";

const silentDeleteOff = () => settings.store.silentDeleteMode === "off";

export const settings = definePluginSettings({
    // ---- deleted and edited messages
    deletedMessages: {
        type: OptionType.BOOLEAN,
        description: "Keep deleted and edited messages visible in chat, in red, with their images and GIFs",
        default: true,
        restartNeeded: true
    },
    deleteStyle: {
        type: OptionType.SELECT,
        description: "How deleted messages look",
        options: [
            { label: "Red text", value: "text", default: true },
            { label: "Red overlay", value: "overlay" },
            { label: "Collapsed like blocked messages", value: "collapsed" }
        ],
        // "collapsed" is done by two patches, the other two by a stylesheet
        restartNeeded: true,
        onChange: () => addDeleteStyle()
    },
    logDeletes: {
        type: OptionType.BOOLEAN,
        description: "Keep deleted messages",
        default: true,
    },
    logEdits: {
        type: OptionType.BOOLEAN,
        description: "Keep the old text of edited messages",
        default: true,
    },
    logDeletedAttachments: {
        type: OptionType.BOOLEAN,
        description: "Keep attachments removed from a message",
        default: true,
        restartNeeded: true,
    },
    inlineEdits: {
        type: OptionType.BOOLEAN,
        description: "Show the old versions of an edited message under it",
        default: true
    },
    ignoreBots: {
        type: OptionType.BOOLEAN,
        description: "Ignore messages from bots",
        default: true
    },
    ignoreSelf: {
        type: OptionType.BOOLEAN,
        description: "Ignore your own messages",
        default: false
    },
    ignoreUsers: {
        type: OptionType.STRING,
        description: "User IDs to ignore, separated by commas",
        default: "",
        multiline: true
    },
    ignoreChannels: {
        type: OptionType.STRING,
        description: "Channel IDs to ignore, separated by commas",
        default: "",
        multiline: true
    },
    ignoreGuilds: {
        type: OptionType.STRING,
        description: "Server IDs to ignore, separated by commas",
        default: "",
        multiline: true
    },

    // ---- registro (Testcord): options of Testcord's MessageLoggerTestcord (src/testcordplugins/messageLoggerTestcord/settings.ts,
    // GPL-3.0-or-later). Changes: one master switch; ignoreBots, ignoreWebhooks and ignoreSelf are skipBotMessages,
    // skipWebhookMessages and skipOwnMessages (MessageLogger's ignoreBots and ignoreSelf above already use those keys);
    // enableSilentDelete is the "Off" value of silentDeleteMode; no showLogsButton (no header bar here), hideFromToolbox,
    // logsDir/chooseLogsDir (Testcord never read that folder); AntilogPremium checks resolved to false.
    messageLog: {
        type: OptionType.BOOLEAN,
        description: "Keep every deleted and edited message, from every chat, in a log on this PC: shown again in chat after a restart, with ghost pings, saved attachments, search and backups. Needs Deleted Messages on. Opens from the buttons below, a right click (Message Logger) or /messagelogs",
        default: true,
        restartNeeded: true
    },
    messageLogActions: {
        type: OptionType.COMPONENT,
        description: "The message log kept on this PC",
        component: () => <MessageLogActions />
    },
    messageLogCleanup: {
        type: OptionType.COMPONENT,
        description: "Delete the saved deleted and edited messages of one chat, or of all of them, with their saved files",
        component: () => <LogCleanup />
    },
    // capture
    saveDeletes: {
        type: OptionType.BOOLEAN,
        description: "Save deleted messages.",
        default: true
    },
    saveEdits: {
        type: OptionType.BOOLEAN,
        description: "Save edited messages and their history.",
        default: true
    },
    saveGhostPings: {
        type: OptionType.BOOLEAN,
        description: "Save deleted messages that mentioned you as ghost pings.",
        default: true
    },
    notifyGhostPings: {
        type: OptionType.BOOLEAN,
        description: "Show a notification when a ghost ping is captured.",
        default: true
    },
    cacheMessagesFromServers: {
        type: OptionType.BOOLEAN,
        description: "Log messages from all servers instead of only whitelisted ids and DMs.",
        default: true
    },
    alwaysLogDirectMessages: {
        type: OptionType.BOOLEAN,
        description: "Always log DMs.",
        default: true
    },
    alwaysLogCurrentChannel: {
        type: OptionType.BOOLEAN,
        description: "Always log the current channel. Blacklisted channels and users are still ignored.",
        default: true
    },
    skipBotMessages: {
        type: OptionType.BOOLEAN,
        description: "Leave messages by bots out of the log.",
        default: false
    },
    skipWebhookMessages: {
        type: OptionType.BOOLEAN,
        description: "Leave messages by webhooks out of the log.",
        default: false
    },
    skipOwnMessages: {
        type: OptionType.BOOLEAN,
        description: "Leave your own messages out of the log.",
        default: false
    },
    ignoreMutedGuilds: {
        type: OptionType.BOOLEAN,
        description: "Messages in muted servers will not be logged.",
        default: false
    },
    ignoreMutedCategories: {
        type: OptionType.BOOLEAN,
        description: "Messages in channels belonging to muted categories will not be logged.",
        default: false
    },
    ignoreMutedChannels: {
        type: OptionType.BOOLEAN,
        description: "Messages in muted channels will not be logged.",
        default: false
    },
    whitelistedIds: {
        type: OptionType.STRING,
        description: "Whitelisted server, channel, or user IDs (comma separated).",
        default: ""
    },
    blacklistedIds: {
        type: OptionType.STRING,
        description: "Blacklisted server, channel, or user IDs (comma separated).",
        default: ""
    },
    // display
    showDeletedMessages: {
        type: OptionType.BOOLEAN,
        description: "Show deleted messages inline in chat, tinted red.",
        default: true
    },
    showEditHistory: {
        type: OptionType.BOOLEAN,
        description: "Show edited history inline in chat with a hoverable tooltip of old content.",
        default: true
    },
    // storage and maintenance
    maxEditHistory: {
        type: OptionType.NUMBER,
        description: "Maximum saved revisions per message. Set to 0 for no limit.",
        default: 50,
        isValid: (value: number) => value >= 0 ? true : "The edit history limit cannot be negative."
    },
    memoryCacheLimit: {
        type: OptionType.NUMBER,
        description: "Maximum number of recent messages kept in memory. Lower values save RAM; channel history is still loaded from the database on demand.",
        default: 500,
        isValid: (value: number) => value >= 100 ? true : "The memory cache limit must be at least 100."
    },
    batchDelayMs: {
        type: OptionType.NUMBER,
        description: "Delay used to group database writes into one transaction.",
        default: 250,
        isValid: (value: number) => value >= 50 && value <= 5000 ? true : "The batch delay must be between 50 and 5000 milliseconds."
    },
    messageLimit: {
        type: OptionType.NUMBER,
        description: "Maximum number of persistent logs. Set to 0 for no limit.",
        default: 10000,
        isValid: (value: number) => value >= 0 ? true : "The message limit cannot be negative."
    },
    retentionDays: {
        type: OptionType.NUMBER,
        description: "Remove logs older than this many days. Set to 0 to keep them indefinitely.",
        default: 0,
        isValid: (value: number) => value >= 0 ? true : "Retention days cannot be negative."
    },
    preserveCurrentChannel: {
        type: OptionType.BOOLEAN,
        description: "Keep the current channel when applying time-based retention.",
        default: true
    },
    maintenanceIntervalMinutes: {
        type: OptionType.NUMBER,
        description: "Minutes between database maintenance runs.",
        default: 10,
        isValid: (value: number) => value >= 1 ? true : "The maintenance interval must be at least one minute."
    },
    // attachment saving
    saveImages: {
        type: OptionType.BOOLEAN,
        description: "Save deleted attachments to disk so they stay viewable after the CDN link expires.",
        default: false
    },
    pruneSavedAttachmentFiles: {
        type: OptionType.BOOLEAN,
        description: "Delete saved attachment files once they pass the retention age.",
        default: false
    },
    imageCacheDir: {
        type: OptionType.STRING,
        description: "Folder for saved attachments. Empty uses the rivela/attachments folder inside the client's data folder. Pick with the button below.",
        default: ""
    },
    chooseImageCacheDir: {
        type: OptionType.COMPONENT,
        description: "Pick where deleted attachments are saved (any disk or folder)",
        component: SafeChooseImageCacheDir
    },
    openAttachmentsFolder: {
        type: OptionType.COMPONENT,
        description: "Open the attachment save folder",
        component: SafeOpenAttachmentsFolder
    },
    saveLogsBackup: {
        type: OptionType.COMPONENT,
        description: "Write every log to a .json file anywhere on disk",
        component: SafeSaveLogsBackup
    },
    attachmentSizeLimitInMegabytes: {
        type: OptionType.NUMBER,
        description: "Maximum attachment size in megabytes to save. Larger attachments are skipped.",
        default: 12,
        isValid: (value: number) => value >= 1 ? true : "The size limit must be at least 1 MB."
    },
    attachmentFileExtensions: {
        type: OptionType.STRING,
        description: "Comma separated list of file extensions to save. Set to none to block all attachment saving.",
        default: "png,jpg,jpeg,gif,webp,mp4,webm,mp3,ogg,wav"
    },
    // silent delete (AntilogPremium-style)
    silentDeleteMode: {
        type: OptionType.SELECT,
        description: "Add a Silent Delete option to your own messages that hides them from other message loggers while deleting, and how it evades them before removing the message.",
        options: [
            { label: "Off", value: "off", default: true },
            { label: "Ghost edit then delete", value: "ghostEdit" },
            { label: "Nonce replacement then delete", value: "nonce" },
            { label: "Direct delete", value: "direct" }
        ]
    },
    silentDeletePlaceholder: {
        type: OptionType.STRING,
        description: "Replacement text used by the Ghost Edit and Nonce modes.",
        default: "message deleted",
        hidden: silentDeleteOff
    },
    silentDeleteDelay: {
        type: OptionType.NUMBER,
        description: "Delay in milliseconds between replacement and delete (100-300 recommended).",
        default: 200,
        isValid: (value: number) => value >= 0 && value <= 2000 ? true : "The delay must be between 0 and 2000 milliseconds.",
        hidden: silentDeleteOff
    },
    purgeLocalOnSilentDelete: {
        type: OptionType.BOOLEAN,
        description: "Also remove silently deleted messages from these local logs so they never show in red.",
        default: true,
        hidden: silentDeleteOff
    },
    // antilog (MLE-style): delete your own message and overwrite it in OTHER people's loggers
    hideFromOtherLoggers: {
        type: OptionType.BOOLEAN,
        description: "Add a Delete Message (Hide From Message Loggers) option to your own messages. Sends a nonce replacement after deleting so other loggers overwrite the captured content.",
        default: false
    },
    hideFromLoggersPlaceholder: {
        type: OptionType.STRING,
        description: "The replacement text other loggers end up capturing instead of your original message.",
        default: "message deleted",
        hidden: () => !settings.store.hideFromOtherLoggers
    },
    // anti-antilog (merged from AntiAntilog)
    blockAntilogNonce: {
        type: OptionType.BOOLEAN,
        description: "Block the nonce based antilog exploit so antilogged messages still get logged as deletions here.",
        default: true
    },
    includeOwnMessages: {
        type: OptionType.BOOLEAN,
        description: "Apply anti-antilogging to your own messages when anti-antilogged. Keep off to avoid exposing yourself on stream.",
        default: false
    },
    preserveRemovedEmbeds: {
        type: OptionType.BOOLEAN,
        description: "Keep embeds visible when someone removes them via edit, including website/link preview title, description, author, fields and images.",
        default: true
    },
    preserveRemovedAttachments: {
        type: OptionType.BOOLEAN,
        description: "Keep attachments visible when they are stripped from a message via edit.",
        default: true
    },
    logAntiAntilogActivity: {
        type: OptionType.BOOLEAN,
        description: "Log every blocked antilog attempt to the developer console.",
        default: false
    },
    // logs window
    sortNewest: {
        type: OptionType.BOOLEAN,
        description: "Sort logs by newest first by default.",
        default: true
    },
    initialDeletedMessages: {
        type: OptionType.NUMBER,
        description: "Number of deleted messages initially shown per channel. Older ones load with Load All Deleted Logs in the right click menu of the open channel.",
        default: 200,
        isValid: (value: number) => value >= 0 ? true : "The initial deleted message count cannot be negative."
    },
    initialDeletedWebhooks: {
        type: OptionType.NUMBER,
        description: "Number of deleted webhook messages initially shown per channel. Older ones load with Load All Deleted Logs in the right click menu of the open channel.",
        default: 50,
        isValid: (value: number) => value >= 0 ? true : "The initial deleted webhook count cannot be negative."
    },
    clearLogsOnRestart: {
        type: OptionType.BOOLEAN,
        description: "Clear all logs when Discord restarts.",
        default: false
    },
    pageSize: {
        type: OptionType.NUMBER,
        description: "Number of logs loaded on each page.",
        default: 100,
        isValid: (value: number) => value >= 20 && value <= 500 ? true : "The page size must be between 20 and 500."
    },
    replaceOnImport: {
        type: OptionType.BOOLEAN,
        description: "Clear unprotected logs before importing a backup.",
        default: false
    },

    // ---- hidden channels
    hiddenChannels: {
        type: OptionType.BOOLEAN,
        description: "Show the channels you are not allowed to see: name, topic, who is in voice, who can enter. Their messages stay hidden, Discord does not send them. Since November 2026 Discord is closing this: where it already has, channels show as No Access and nothing can bring them back",
        default: true,
        restartNeeded: true
    },
    showMode: {
        type: OptionType.SELECT,
        description: "How hidden channels look in the channel list",
        options: [
            { label: "Normal, with a lock icon", value: ShowMode.LockIcon, default: true },
            { label: "Greyed out, with a crossed eye on the right", value: ShowMode.HiddenIconWithMutedStyle },
        ],
        restartNeeded: true
    },
    hideUnreads: {
        type: OptionType.BOOLEAN,
        description: "Never mark hidden channels as unread",
        default: true,
        restartNeeded: true
    },
    defaultAllowedUsersAndRolesDropdownState: {
        type: OptionType.BOOLEAN,
        description: "Open the list of users and roles allowed in a hidden channel by default",
        default: true
    },

    // ---- unknown users and replies
    fixMentions: {
        type: OptionType.BOOLEAN,
        description: "Show the name of mentioned users that Discord shows as an ID or @unknown-user",
        default: true,
        restartNeeded: true
    },
    fixReplies: {
        type: OptionType.BOOLEAN,
        description: "Load the original message of a reply when Discord shows \"Message could not be loaded\"",
        default: true,
        restartNeeded: true
    },
    fixRightAway: {
        type: OptionType.BOOLEAN,
        description: "Fix names and replies as soon as they appear on screen (off = only when the mouse goes over them, like Vencord)",
        default: true
    },

    // ---- event log (Testcord's EventLogs, without the message part)
    eventLog: {
        type: OptionType.BOOLEAN,
        description: "Keep a log of voice, friend and server events on this PC, readable after a restart (the button below, or right click a server or a channel)",
        default: true
    },
    logVoiceEvents: {
        type: OptionType.BOOLEAN,
        description: "Voice: who joins, leaves or moves, mutes, deafens or streams in the voice channels you can see",
        default: true
    },
    logFriendEvents: {
        type: OptionType.BOOLEAN,
        description: "Friends: added, removed, blocked, unblocked, requests sent, received or cancelled",
        default: true
    },
    logServerEvents: {
        type: OptionType.BOOLEAN,
        description: "Servers: the ones you join or leave; members who join, leave, get banned or timed out, when Discord sends them",
        default: true
    },
    maxEvents: {
        type: OptionType.NUMBER,
        description: "Events to keep, the oldest go first (0 = no limit)",
        default: DEFAULT_MAX_EVENTS,
        min: 0,
        // the settings page hands over the text of the field, not a number
        isValid: (value: number) => Number.isInteger(Number(value)),
        onChange: () => applyLimit()
    },
    openEventLog: {
        type: OptionType.COMPONENT,
        description: "Voice, friend and server events kept on this PC",
        component: () => (
            <Button size="small" onClick={() => openEventLogModal()}>
                Open the event log
            </Button>
        )
    },
});

/** Options of older versions that are gone; their stored values are deleted at start. */
const REMOVED_KEYS = ["keepDeletedAfterRestart", "saveDeletedImages", "archiveLog", "cacheIncoming", "cacheLimit", "showArchivedInChat"];

/**
 * Settings of older versions, called first thing in start():
 * - the old switch "collapseDeleted" became the "collapsed" value of deleteStyle;
 * - the old archive (keepDeletedAfterRestart, saveDeletedImages, cacheIncoming, cacheLimit,
 *   showArchivedInChat) is replaced by the message log: who had "Save Deleted Images" on keeps
 *   files being saved (saveImages), the rest is deleted. The archive itself is imported into
 *   the log by registro/migrate.ts.
 */
export function migrateSettings() {
    const old = settings.store as any;
    if (old.collapseDeleted !== undefined) {
        if (old.collapseDeleted === true) settings.store.deleteStyle = "collapsed";
        delete old.collapseDeleted;
    }
    if (old.saveDeletedImages === true) settings.store.saveImages = true;
    for (const key of REMOVED_KEYS) {
        if (key in old) delete old[key];
    }
}
