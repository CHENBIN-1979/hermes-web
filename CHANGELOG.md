# hermes-web changelog

Fork of EKKOLearnAI/ekko-studio stripped to a Hermes-Agent-only web UI.
Each version: build green → local acceptance (login/API/real chat + Hermes state byte-identity) → tag + GitHub Release.

## v0.4 — 2026-11-27 (prerelease)

### Changed (rebrand)
- Product name `Ekko Studio` → **Hermes Web** everywhere user-visible: window/tab title, PWA manifest, login page, i18n (12 locales), chat-context prompt strings (`runs/prompt.ts`, `chat-run.ts` session banners), agent-status provider, OpenRouter attribution headers, GitHub/privacy links. Dormant code symbols (`ekko-agent` session types, MCP tool names, `/api/studio/*` paths) intentionally unchanged.
- New app icon: dark rounded square + orange `H` (logo.png 1024² + favicon.ico 64²), replacing the Ekko logo.
- `package.json` name `ekko-studio` → `hermes-web` (`package-info` whitelist extended so health/update keep reading the version).
- Removed the `Ekko` entry from the new-chat agent picker (`AGENT_OPTIONS`).
- Rewrote `README.md` (concise, Chinese): features, install, env vars (the three opt-in safety switches), per-version delta table vs upstream, license note. Deleted upstream `README_zh.md`.

### Added
- `install.sh` (node>=23 check → npm ci → build → npm link) and `start.sh` (no-link launcher). Both wrap the existing `hermes-web-ui` CLI (start/stop/status/reset-default-login, default port 8648).

### Verified
- vue-tsc 0 / vite build 0; served `<title>Hermes Web</title>`; login + chat pages contain zero `Ekko` strings; real chat `output: OK`; 15 Hermes config/env/auth files byte-identical.

## v0.3 — 2026-11-27 (prerelease)

### Removed
- Server: `media` (1061 LOC grok-video/MiniMax proxy, 0 client callers), `jev` + `services/jev` + `browser/jev` (Ekko memory-chain), `app-connections` / `app-relay` routes + local relay server startup + cloud host restore, `app-upload`, `push-registration`, `social-messages` (116 K service), `announcements`, `services/devices` (orphan dir). 296 endpoints / 42 tags remain (was 334 / 48).
- Client: `views/social-messages/`, `components/hermes/connections/` (ConnectionsPanel, AppConnectionsPanel, RemoteDevicesPanel), `StudioAnnouncementPrompt.vue`, `JevSettingsPanel.vue`, `api/studio/{announcements,app-connections,app-relay,jev,social-messages}.ts`, `i18n/social-messages*`, connections/agents content-modes in ChatView/ChatPanel, connections nav rail entry, JEV tab in ModelsView. 13 files, ~5160 lines.

### Fixed
- **Latent v0.2 regression**: the v0.2 assembly surgery orphaned `bootstrap/session-agent-runtime-adapter.ts` (a side-effect registrar whose importer was deleted), so `/api/studio/sessions/hermes/groups` returned 500 `Studio session agent runtime has not been configured` and the History page silently showed no sessions since v0.2 (v0.2 acceptance only checked "no white screen", not content). Restored the adapter (coding-agent hooks are no-op stubs — coding agents were removed from this fork). History now lists sessions (137 default / 15 plc). A full sweep of `bootstrap/*.ts` side-effect modules found no other orphans.

### Kept dormant (no HTTP entry; cannot pair or fire)
- `services/app-relay` internals, notifications push, session-shares, App JWT branch in auth — all deeply woven into `chat-run` / `sessions` / `middleware/auth`; hard-removal risk outweighed benefit for a dormant path.

### Verified
- vue-tsc 0 / vite build 0 / server tsc 0; 977 `@/` imports, 0 dangling; login 200 + real chat `output: OK`; sidebar reduced to chat/history/models/usage/api-relay/settings; 15 Hermes config/env/auth files byte-identical after boot + login + chat.

## v0.2 — 2026-11-27 (prerelease)

### Removed
- Desktop-pet GIFs (56 MB `dist/client/person/`), MCU firmware package, Electron desktop package.
- Server: Ekko agent runtime, coding-agents (DSH), person/pets/petdex, group chat, workflows, studio plugin center, MCU routes, projection orphans. `sockets/chat-run.ts` 3925 → 3229 lines (Hermes bridge + response-stream only). 569 files, −101 701 lines.
- Client: `views/ekko/`, Person/DesktopPet/GroupChat×3/Workflow/Petdex/CodingAgentConfig/StudioPlugins/PluginPage/AgentManager views, person/group-chat/pets/workflow/coding-agents/plugins component dirs, dead api modules, 4 stores, orphaned composables; router + sidebar entries for all deleted pages. Server bundle 13.2 → 10.7 MB.
- OpenAPI generator: −330 lines of decorations for deleted subsystems (334 endpoints / 48 tags remain).

### Fixed
- `agent-profile-adapter` / `authorized-provider-adapter` were orphaned by the assembly surgery (their importers were deleted) → login 500 `Studio profile config has not been configured`. Re-attached as side-effect imports in `bootstrap/routes.ts`.
- `MessageList.vue`: orphaned `v-else` after person-flow branch removal; unused `defineEmits<Record<string, never>>` placeholder that @vue/compiler-sfc cannot resolve (vue-tsc does NOT catch template-level breakage — vite build does).

### Changed (Hermes-state integrity, opt-in escapes)
- Startup model-catalog refresh now **off by default** (`HERMES_WEB_UI_ENABLE_MODEL_CATALOG_REFRESH=1` to re-enable). It previously probed every profile × configured provider credential at boot, which rotates/mutates the Hermes credential pool (`auth.json` request_count/last_status observed on the video profile).
- Bundled-skill injection now **off by default** (`HERMES_WEB_UI_ENABLE_SKILL_INJECTION=1` to re-enable). The web UI must not write into `~/.hermes/**/skills/` unattended.
- Acceptance gate: 15 Hermes config/env/auth files must be byte-identical after boot + login + models + a real chat run. v0.2: 15/15 identical.

## v0.1 — 2026-11-27 (prerelease)

### Removed
- Provider projection into Hermes config (all four call sites + `hermes-projection.ts` 107 → 12 lines): the web UI no longer rewrites `~/.hermes/**/config.yaml` provider sections.

### Changed
- Studio managed-MCP auto-injection (`ekko-studio-*` MCP servers) is **off by default** (`HERMES_WEB_UI_ENABLE_MCP_AUTOINJECT=1` to re-enable).
