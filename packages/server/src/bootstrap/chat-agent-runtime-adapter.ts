// hermes-web v0.2: chat runtime = Hermes Agent bridge only (Ekko agent and
// external coding agents were removed from this fork).
import { AgentBridgeClient } from '../modules/hermes/services/bridge/client'
import { getAgentBridgeManager } from '../modules/hermes/services/bridge/manager'
import { redactAgentBridgeError } from '../modules/hermes/services/bridge/redact'
import { configureChatAgentRuntime } from '../modules/studio/public/chat-agent-runtime'

configureChatAgentRuntime({
  createPrimaryAgentBridge: options => new AgentBridgeClient(options),
  getPrimaryAgentBridgeManager: getAgentBridgeManager,
  redactPrimaryAgentBridgeError: redactAgentBridgeError,
})
