# THE CORD plugins

One folder per plugin: `src/thecordplugins/<pluginName>/index.ts` (or `index.tsx`).
The file must start with `export default definePlugin({ name: "PluginName", ... })`.
Files and folders whose name starts with `_` or `.` are ignored by the build.
`src/userplugins` stays available for local experiments that are not versioned (it is in .gitignore).
