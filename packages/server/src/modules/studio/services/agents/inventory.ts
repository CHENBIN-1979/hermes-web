import type { PluginIdentity } from '../../contracts/plugins'
// hermes-web v0.2: plugins/host removed; no bundled plugin reconciliation anymore.
import { agentDescriptors, agentStatus, type AgentDescriptor } from './registry'

const PLUGIN_STATUS_TIMEOUT_MS = 5_000

export async function listAgentStatuses(identity: PluginIdentity, origin?: AgentDescriptor['origin']) {
  const signal = AbortSignal.timeout(PLUGIN_STATUS_TIMEOUT_MS)
  const descriptors = agentDescriptors().filter(agent => !origin || agent.origin === origin)
  return Promise.all(descriptors.map(async descriptor => {
    try {
      const { installed, version, source, error } = await agentStatus(descriptor.id, identity, signal)
      return { ...descriptor, status: { installed, version, source, error } }
    } catch (error) {
      return { ...descriptor, status: { installed: false, version: '', error: error instanceof Error ? error.message : String(error) } }
    }
  }))
}
