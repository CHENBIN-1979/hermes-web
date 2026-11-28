// hermes-web v0.3: restored session runtime wiring (was dropped in the v0.2
// assembly surgery, which broke /api/studio/sessions/hermes/groups with
// "Studio session agent runtime has not been configured"). The coding-agent
// hooks are no-op stubs — external coding agents were removed from this fork.
import { getAvailableModelGroupsForProfile } from '../modules/hermes/controllers/models'
import { AgentBridgeClient } from '../modules/hermes/services/bridge/client'
import { getAgentBridgeManager } from '../modules/hermes/services/bridge/manager'
import {
  getExactSessionDetailFromDbWithProfile,
  getSessionDetailFromDb,
  getSessionDetailFromDbWithProfile,
  getSessionDetailPaginatedFromDbWithProfile,
  getUsageStatsFromDb,
  listSessionSummaries,
  listSessionSummaryGroups,
} from '../modules/hermes/services/history/sessions-db'
import { deleteSessionForProfile, getSession } from '../modules/hermes/services/runtime/cli'
import { getModelContextLength } from '../modules/hermes/services/models/context'
import { configureSessionAgentRuntime } from '../modules/studio/public/session-agent-runtime'

configureSessionAgentRuntime({
  getAvailableModelGroups: getAvailableModelGroupsForProfile,
  deleteHermesSessionForProfile: deleteSessionForProfile,
  getHermesCliSession: getSession,
  getHermesModelContextLength: getModelContextLength,
  getHermesSessionDetail: getSessionDetailFromDb,
  getHermesSessionDetailForProfile: getSessionDetailFromDbWithProfile,
  getHermesSessionDetailPaginatedForProfile: getSessionDetailPaginatedFromDbWithProfile,
  getExactHermesSessionDetailForProfile: getExactSessionDetailFromDbWithProfile,
  getHermesUsageStats: getUsageStatsFromDb,
  listHermesSessionSummaries: listSessionSummaries,
  listHermesSessionSummaryGroups: listSessionSummaryGroups,
  notifyHermesSessionModelChanged: async (sessionId, model, provider, profile) => {
    const state = getAgentBridgeManager().getRuntimeState()
    if (!state.ready || !state.running) return
    const bridge = new AgentBridgeClient({
      endpoint: state.endpoint,
      timeoutMs: 5000,
      connectRetryMs: 0,
    })
    await bridge.switchSessionModel(
      sessionId,
      model,
      provider,
      profile,
    )
  },
  stopCodingAgentSessionRun: () => undefined,
  invalidateCodingAgentSessionRuntime: () => undefined,
})
