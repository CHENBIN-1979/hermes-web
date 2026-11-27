// hermes-web v0.2: studio plugin-agent system removed; plugin-side registry entries are inert, builtin path kept.
import type { AgentMode, AgentScopedModel, AgentStatus, PluginIdentity } from '../../contracts/plugins'
import { PluginError } from './errors'

export function isPluginAgentId(id: unknown): boolean {
  return typeof id === 'string' && id.startsWith('plugin:')
}
export interface AgentDescriptor {
  installGuideUrl?: string
  id: string; name: string; vendor: string; description: string; icon: string; origin: 'builtin' | 'plugin'; pluginId?: string
  modes: AgentMode[]; surfaces: string[]; actions: { settings: boolean; checkUpdate: boolean; upgrade: boolean; remove?: boolean; autoUpdate?: boolean }
}
export interface BuiltinAgentServices {
  list(): AgentDescriptor[]
  status(id: string): Promise<AgentStatus>
  settings(id: string): unknown
  models(id: string, refresh: boolean): Promise<unknown>
  checkUpdate(id: string): Promise<unknown>
  upgrade(id: string, input: { version: string; expectedVersion: string }): Promise<unknown>
  remove?(id: string, input: { expectedVersion: string }): Promise<unknown>
  updatePolicy?(id: string): Promise<unknown>
  setUpdatePolicy?(id: string, enabled: unknown): Promise<unknown>
  scopedModel(input: { identity: PluginIdentity; agentId: string; provider: string; model: string; apiMode: string; protocols: string[]; reasoningEffort?: string; signal: AbortSignal }): Promise<{ model: AgentScopedModel; dispose(): void }>
  mcpServers?(profile: string, tokenFile: string): Record<string, Record<string, unknown>>
}
let builtin: BuiltinAgentServices | undefined
export function configureBuiltinAgents(services: BuiltinAgentServices) { builtin = services }
export function agentDescriptors(): AgentDescriptor[] {
  return builtin?.list() || []
}
export function agentDescriptor(id: string) { return agentDescriptors().find(agent => agent.id === id) }
function core(id: string) {
  if (!builtin || !builtin.list().some(agent => agent.id === id)) throw new PluginError('Unknown Agent', 'AGENT_NOT_FOUND', 404)
  return builtin
}
export async function agentStatus(id: string, _identity: PluginIdentity, _signal?: AbortSignal): Promise<AgentStatus> {
  return core(id).status(id)
}
export async function agentModels(id: string, _identity: PluginIdentity, refresh = false) {
  return core(id).models(id, refresh)
}
export async function agentSettings(id: string, _identity: PluginIdentity) {
  return core(id).settings(id)
}
export async function agentCheckUpdate(id: string, _identity: PluginIdentity) {
  return core(id).checkUpdate(id)
}
export async function agentUpgrade(id: string, _identity: PluginIdentity, input: { version: string; expectedVersion: string }) {
  return core(id).upgrade(id, input)
}
export async function agentRemove(id: string, _identity: PluginIdentity, input: { expectedVersion: string }) {
  const services = core(id)
  if (!services.remove) throw new PluginError('Agent removal is unavailable', 'AGENT_UNSUPPORTED', 400)
  return services.remove(id, input)
}
export async function builtinAgentUpdatePolicy(id: string, enabled?: unknown, write = false) {
  const services = core(id)
  const operation = write ? services.setUpdatePolicy : services.updatePolicy
  if (!operation) throw new PluginError('Agent update policy is unavailable', 'AGENT_UNSUPPORTED', 400)
  return write ? services.setUpdatePolicy!(id, enabled) : services.updatePolicy!(id)
}
export function scopedAgentModel(input: Parameters<BuiltinAgentServices['scopedModel']>[0]) {
  if (!builtin) throw new PluginError('Studio model transport is unavailable', 'AGENT_UNAVAILABLE', 503)
  return builtin.scopedModel(input)
}

export function pluginAgentMode(_id: string, _mode: AgentMode): boolean { return false }
export function pluginAgentIsGlobalOnly(_id: unknown): boolean { return false }
export async function closePluginAgentSession(_sessionId: string): Promise<void> {}
export function pluginAgentMcpServers(profile: string, tokenFile: string) { return builtin?.mcpServers?.(profile, tokenFile) || {} }
