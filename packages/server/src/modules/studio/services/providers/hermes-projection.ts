// hermes-web (v0.1): Provider projection stripped.
//
// Upstream, this module rewrote every Hermes profile's config.yaml / .env /
// auth.json to force `providers.ekkostudio` + `model.provider: ekkostudio` +
// `api_mode: codex_responses`, routing all Hermes traffic through the Studio
// model gateway. In hermes-web the Hermes profile's own configuration is
// authoritative and is NEVER written by the web UI.
//
// Only studioModelGatewayUrl() is retained so the (still bundled, scheduled
// for removal in v0.2) Ekko agent transport resolver keeps compiling.
import { config } from '../../public/config'

export const studioModelGatewayUrl = () => `http://127.0.0.1:${config.port}/api/ekko-studio/models/v1`
