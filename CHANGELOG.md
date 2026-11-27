# hermes-web changelog

Fork of EKKOLearnAI/ekko-studio stripped to a Hermes-Agent-only web UI.
Each version: build green → local acceptance (login/API/real chat + Hermes state byte-identity) → tag + GitHub Release.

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
