/*
 * THE CORD, a Discord client mod (engine derived from Vencord)
 * Copyright (c) 2026 Z0CC0 and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

// Adapted from Vencord's CustomRPC settings (src/plugins/customRPC/RpcSettings.tsx, GPL-3.0-or-later), the
// Testcord copy with presets. Changes: class prefix tc-vocale-info-; a preset saves only the CustomRPC keys
// (RPC_CONFIG_KEYS), not the whole Vocale settings; updateRPC reads the streamInfo option instead of the
// plugin being enabled; two timestamp modes more (since you went Live, started N minutes ago) with their
// field; the warning cards, the help and the activity preview of CustomRPC's settingsAboutComponent are drawn
// on top of the fields, since a feature group has no about component of its own; the two help lines with a
// link put the link at the end, so Lingua translates one whole sentence; the presets heading is "Activity
// presets" ("Presets" is already the fake voice buttons).

import "./settings.css";

import { DataStore } from "@api/index";
import { Button } from "@components/Button";
import { Card } from "@components/Card";
import { Divider } from "@components/Divider";
import { Flex } from "@components/Flex";
import { Heading } from "@components/Heading";
import { Link } from "@components/Link";
import { Paragraph } from "@components/Paragraph";
import { resolveError } from "@components/settings/tabs/plugins/components/Common";
import { Text } from "@components/Text";
import { debounce } from "@shared/debounce";
import { classNameFactory } from "@utils/css";
import { useAwaiter } from "@utils/react";
import { ActivityType } from "@vencord/discord-types/enums";
import { Select, showToast, TextInput, UserStore, useState } from "@webpack/common";

import { settings } from "../settings";
import { ActivityView, createActivity, resetAgoAnchor, RPC_CONFIG_KEYS, RpcConfig, setRpc, ShowCurrentGame, TimestampMode, useProfileThemeStyle } from ".";

const cl = classNameFactory("tc-vocale-info-");
const PRESETS_KEY = "CustomRPC_presets";

type SettingsKey = keyof RpcConfig;

interface RpcPreset {
    name: string;
    config: RpcConfig;
}

interface TextOption<T> {
    settingsKey: SettingsKey;
    label: string;
    disabled?: boolean;
    transform?: (value: string) => T;
    isValid?: (value: T) => true | string;
}

interface SelectOption<T> {
    settingsKey: SettingsKey;
    label: string;
    disabled?: boolean;
    options: { label: string; value: T; default?: boolean; }[];
}

const makeValidator = (maxLength: number, isRequired = false) => (value: string) => {
    if (isRequired && !value) return "This field is required.";
    if (value.length > maxLength) return `Must be not longer than ${maxLength} characters.`;
    return true;
};

const maxLength128 = makeValidator(128);

function isAppIdValid(value: string) {
    if (!/^\d{16,21}$/.test(value)) return "Must be a valid Discord ID.";
    return true;
}

const updateRPC = debounce(() => {
    setRpc(true);
    if (settings.store.streamInfo) setRpc();
});

function isStreamLinkDisabled() {
    return settings.store.type !== ActivityType.STREAMING;
}

function isStreamLinkValid(value: string) {
    if (!isStreamLinkDisabled() && !/https?:\/\/(www\.)?(twitch\.tv|youtube\.com)\/\w+/.test(value)) return "Streaming link must be a valid URL.";
    if (value && value.length > 512) return "Streaming link must be not longer than 512 characters.";
    return true;
}

function parseNumber(value: string) {
    return value ? parseInt(value, 10) : 0;
}

function isNumberValid(value: number) {
    if (isNaN(value)) return "Must be a number.";
    if (value < 0) return "Must be a positive number.";
    return true;
}

function isUrlValid(value: string) {
    if (value && !/^https?:\/\/.+/.test(value)) return "Must be a valid URL.";
    return true;
}

function isImageKeyValid(value: string) {
    if (/https?:\/\/(cdn|media)\.discordapp\.(com|net)\//.test(value)) return "Don't use a Discord link. Use an Imgur image link instead.";
    if (/https?:\/\/(?!i\.)?imgur\.com\//.test(value)) return "Imgur link must be a direct link to the image (e.g. https://i.imgur.com/...). Right click the image and click 'Copy image address'";
    if (/https?:\/\/(?!media\.)?tenor\.com\//.test(value)) return "Tenor link must be a direct link to the image (e.g. https://media.tenor.com/...). Right click the GIF and click 'Copy image address'";
    return true;
}

function PairSetting<T>(props: { data: [TextOption<T>, TextOption<T>]; }) {
    const [left, right] = props.data;

    return (
        <div className={cl("pair")}>
            <SingleSetting {...left} />
            <SingleSetting {...right} />
        </div>
    );
}

function SingleSetting<T>({ settingsKey, label, disabled, isValid, transform }: TextOption<T>) {
    const [state, setState] = useState(settings.store[settingsKey] ?? "");
    const [error, setError] = useState<string | null>(null);

    function handleChange(newValue: any) {
        if (transform) newValue = transform(newValue);

        const valid = isValid?.(newValue) ?? true;

        setState(newValue);
        setError(resolveError(valid));

        if (valid === true) {
            (settings.store as RpcConfig)[settingsKey] = newValue;
            if (settingsKey === "startMinutesAgo") resetAgoAnchor();
            updateRPC();
        }
    }

    return (
        <div className={cl("single", { disabled })}>
            <Heading>{label}</Heading>
            <TextInput
                type="text"
                placeholder={"Enter a value"}
                value={state}
                onChange={handleChange}
                disabled={disabled}
            />
            {error && <Paragraph className={cl("error")}>{error}</Paragraph>}
        </div>
    );
}

function SelectSetting<T>({ settingsKey, label, options, disabled }: SelectOption<T>) {
    return (
        <div className={cl("single", { disabled })}>
            <Heading>{label}</Heading>
            <Select
                placeholder={"Select an option"}
                options={options}
                maxVisibleItems={5}
                closeOnSelect={true}
                select={v => {
                    (settings.store as RpcConfig)[settingsKey] = v as any;
                    if (settingsKey === "timestampMode") resetAgoAnchor();
                    updateRPC();
                }}
                isSelected={v => v === settings.store[settingsKey]}
                serialize={v => String(v)}
                isDisabled={disabled}
            />
        </div>
    );
}

function getCurrentConfig(): RpcConfig {
    const rpcConfig: RpcConfig = {};
    for (const key of RPC_CONFIG_KEYS) (rpcConfig as any)[key] = settings.store[key];
    return rpcConfig;
}

function PresetSettings({ onLoad }: { onLoad(): void; }) {
    const [storedPresets] = useAwaiter(async () => await DataStore.get<RpcPreset[]>(PRESETS_KEY) ?? [], { fallbackValue: [] });
    const [changedPresets, setChangedPresets] = useState<RpcPreset[] | null>(null);
    const [presetName, setPresetName] = useState("");
    const [selectedPreset, setSelectedPreset] = useState("");
    const presets = changedPresets ?? storedPresets;

    async function savePreset() {
        const name = presetName.trim();
        if (!name) return;

        const nextPresets = [
            ...presets.filter(preset => preset.name !== name),
            { name, config: getCurrentConfig() }
        ].sort((a, b) => a.name.localeCompare(b.name));

        await DataStore.set(PRESETS_KEY, nextPresets);
        setChangedPresets(nextPresets);
        setSelectedPreset(name);
        showToast({ text: `Saved preset ${name}.`, variant: "success" });
    }

    function loadPreset() {
        const preset = presets.find(preset => preset.name === selectedPreset);
        if (!preset) return;

        for (const key of RPC_CONFIG_KEYS) {
            if (key in preset.config) (settings.store as RpcConfig)[key] = preset.config[key] as any;
        }
        resetAgoAnchor();
        onLoad();
        updateRPC();
        showToast({ text: `Loaded preset ${preset.name}.`, variant: "success" });
    }

    async function deletePreset() {
        const nextPresets = presets.filter(preset => preset.name !== selectedPreset);
        if (nextPresets.length === presets.length) return;

        await DataStore.set(PRESETS_KEY, nextPresets);
        setChangedPresets(nextPresets);
        setSelectedPreset("");
        showToast({ text: `Deleted preset ${selectedPreset}.`, variant: "success" });
    }

    return (
        <div className={cl("presets")}>
            <Heading tag="h5">Activity presets</Heading>
            <div className={cl("preset-create")}>
                <TextInput
                    type="text"
                    placeholder="Preset name"
                    value={presetName}
                    onChange={setPresetName}
                />
                <Button disabled={!presetName.trim()} onClick={savePreset}>Save</Button>
            </div>
            {presets.length ? (
                <div className={cl("preset-actions")}>
                    <Select
                        placeholder="Select a preset"
                        options={presets.map(preset => ({ label: preset.name, value: preset.name }))}
                        closeOnSelect={true}
                        select={setSelectedPreset}
                        isSelected={value => value === selectedPreset}
                        serialize={String}
                    />
                    <Button disabled={!selectedPreset} onClick={loadPreset}>Load</Button>
                    <Button variant="dangerPrimary" disabled={!selectedPreset} onClick={deletePreset}>Delete</Button>
                </div>
            ) : (
                <Paragraph size="sm">No saved presets yet.</Paragraph>
            )}
        </div>
    );
}

function RPCFields() {
    const { type, timestampMode } = settings.use(["type", "timestampMode"]);

    return (
        <>
            <SelectSetting
                settingsKey="type"
                label="Activity Type"
                options={[
                    {
                        label: "Playing",
                        value: ActivityType.PLAYING,
                        default: true
                    },
                    {
                        label: "Streaming",
                        value: ActivityType.STREAMING
                    },
                    {
                        label: "Listening",
                        value: ActivityType.LISTENING
                    },
                    {
                        label: "Watching",
                        value: ActivityType.WATCHING
                    },
                    {
                        label: "Competing",
                        value: ActivityType.COMPETING
                    }
                ]}
            />

            <PairSetting data={[
                { settingsKey: "appID", label: "Application ID", isValid: isAppIdValid },
                { settingsKey: "appName", label: "Application Name", isValid: makeValidator(128, true) },
            ]} />

            <PairSetting data={[
                { settingsKey: "details", label: "Detail (line 1)", isValid: maxLength128 },
                { settingsKey: "detailsURL", label: "Detail URL", isValid: isUrlValid },
            ]} />

            <PairSetting data={[
                { settingsKey: "state", label: "State (line 2)", isValid: maxLength128 },
                { settingsKey: "stateURL", label: "State URL", isValid: isUrlValid },
            ]} />

            <SingleSetting
                settingsKey="streamLink"
                label="Stream Link (Twitch or YouTube, only if activity type is Streaming)"
                disabled={type !== ActivityType.STREAMING}
                isValid={isStreamLinkValid}
            />

            <PairSetting data={[
                {
                    settingsKey: "partySize",
                    label: "Party Size",
                    transform: parseNumber,
                    isValid: isNumberValid,
                    disabled: type !== ActivityType.PLAYING,
                },
                {
                    settingsKey: "partyMaxSize",
                    label: "Maximum Party Size",
                    transform: parseNumber,
                    isValid: isNumberValid,
                    disabled: type !== ActivityType.PLAYING,
                },
            ]} />

            <Divider />

            <PairSetting data={[
                { settingsKey: "imageBig", label: "Large Image URL/Key", isValid: isImageKeyValid },
                { settingsKey: "imageBigTooltip", label: "Large Image Text", isValid: maxLength128 },
            ]} />
            <SingleSetting settingsKey="imageBigURL" label="Large Image clickable URL" isValid={isUrlValid} />

            <PairSetting data={[
                { settingsKey: "imageSmall", label: "Small Image URL/Key", isValid: isImageKeyValid },
                { settingsKey: "imageSmallTooltip", label: "Small Image Text", isValid: maxLength128 },
            ]} />
            <SingleSetting settingsKey="imageSmallURL" label="Small Image clickable URL" isValid={isUrlValid} />

            <Divider />

            <PairSetting data={[
                { settingsKey: "buttonOneText", label: "Button1 Text", isValid: makeValidator(31) },
                { settingsKey: "buttonOneURL", label: "Button1 URL", isValid: isUrlValid },
            ]} />
            <PairSetting data={[
                { settingsKey: "buttonTwoText", label: "Button2 Text", isValid: makeValidator(31) },
                { settingsKey: "buttonTwoURL", label: "Button2 URL", isValid: isUrlValid },
            ]} />

            <Divider />

            <SelectSetting
                settingsKey="timestampMode"
                label="Timestamp Mode"
                options={[
                    {
                        label: "None",
                        value: TimestampMode.NONE,
                        default: true
                    },
                    {
                        label: "Since discord open",
                        value: TimestampMode.NOW
                    },
                    {
                        label: "Same as your current time (not reset after 24h)",
                        value: TimestampMode.TIME
                    },
                    {
                        label: "Since you went Live",
                        value: TimestampMode.LIVE
                    },
                    {
                        label: "Started some minutes ago",
                        value: TimestampMode.AGO
                    },
                    {
                        label: "Custom",
                        value: TimestampMode.CUSTOM
                    }
                ]}
            />

            <SingleSetting
                settingsKey="startMinutesAgo"
                label="Started how many minutes ago"
                transform={parseNumber}
                isValid={isNumberValid}
                disabled={timestampMode !== TimestampMode.AGO}
            />

            <PairSetting data={[
                {
                    settingsKey: "startTime",
                    label: "Start Timestamp (in milliseconds)",
                    transform: parseNumber,
                    isValid: isNumberValid,
                    disabled: timestampMode !== TimestampMode.CUSTOM,
                },
                {
                    settingsKey: "endTime",
                    label: "End Timestamp (in milliseconds)",
                    transform: parseNumber,
                    isValid: isNumberValid,
                    disabled: timestampMode !== TimestampMode.CUSTOM,
                },
            ]} />
        </>
    );
}

/** CustomRPC's settingsAboutComponent: warnings, help and a preview of what others see (the "presence disabled"
 * card is gone: the fields only open while the gallery row says the info is on). */
function About() {
    // only the activity fields: the whole Vocale store also holds objects (the fake voice presets), which
    // the settings store hands back as a new proxy on every read, so the deps would never be equal
    const config = settings.use(RPC_CONFIG_KEYS);
    const [activity] = useAwaiter(createActivity, { fallbackValue: undefined, deps: RPC_CONFIG_KEYS.map(key => config[key]) });
    const gameActivityEnabled = ShowCurrentGame.useSetting();
    const { profileThemeStyle } = useProfileThemeStyle({});

    return (
        <Flex flexDirection="column" gap=".5em">
            {!gameActivityEnabled && (
                <Card variant="danger">
                    <Flex flexDirection="column" gap=".5em" alignItems="flex-start">
                        <Text size="md" weight="bold">Activity Sharing disabled</Text>
                        <Paragraph>Activity Sharing isn't enabled, so people won't be able to see your custom rich presence!</Paragraph>

                        <Button
                            variant="overlayPrimary"
                            onClick={() => ShowCurrentGame.updateSetting(true)}
                        >
                            Enable Activity Sharing
                        </Button>
                    </Flex>
                </Card>
            )}

            <Flex flexDirection="column" gap=".5em">
                <Paragraph>
                    To get the application ID, create an application here: <Link href="https://discord.com/developers/applications">Discord Developer Portal</Link>
                </Paragraph>
                <Paragraph>
                    Upload images in the Rich Presence tab to get the image keys.
                </Paragraph>
                <Paragraph>
                    If you want to use an image link, download your image, reupload it there and get the link by right-clicking the image and selecting "Copy image address": <Link href="https://imgur.com">Imgur</Link>
                </Paragraph>
                <Paragraph>
                    You can't see your own buttons on your profile, but everyone else can see it fine.
                </Paragraph>
                <Paragraph>
                    Some weird unicode text ("fonts" 𝖑𝖎𝖐𝖊 𝖙𝖍𝖎𝖘) may cause the rich presence to not show up, try using normal letters instead.
                </Paragraph>
            </Flex>

            <div style={{ width: "284px", ...profileThemeStyle, borderRadius: 8, background: "var(--background-mod-muted)" }}>
                {activity && <ActivityView
                    activity={activity}
                    user={UserStore.getCurrentUser()}
                    currentUser={UserStore.getCurrentUser()}
                />}
            </div>
        </Flex>
    );
}

export function RPCSettings() {
    const [formVersion, setFormVersion] = useState(0);

    return (
        <div className={cl("root")}>
            <About />
            <Divider />
            <PresetSettings onLoad={() => setFormVersion(version => version + 1)} />
            <Divider />
            <RPCFields key={formVersion} />
        </div>
    );
}
