/**
 * hermes-web v0.2: the `/api/coding-agents*` HTTP surface was removed from the
 * server. This module keeps only the type vocabulary and the pure helpers that
 * surviving chat/model code still needs, because persisted sessions still carry
 * `source: 'coding_agent'` and an `apiMode`. No dead endpoints are called here;
 * the one surviving lookup (a plugin agent's model catalog) goes through
 * `/api/studio/agents/:id/models`.
 */
import { request } from './client'
import { agentMetadata } from '../utils/agent-catalog'
import type { ProviderApiMode } from './studio/provider-api-mode'

export type CodingAgentId = `plugin:${string}/${string}` | 'claude-code' | 'codex' | 'pi' | 'grok' | 'opencode' | 'dsh' | 'cursor' | 'antigravity' | 'qwen' | 'kimi' | 'codebuddy' | 'qoder' | 'copilot' | 'zcode'
export type ChatCodingAgentId = CodingAgentId | 'ekko-agent'
export const CODING_AGENT_API_MODES = [
  'chat_completions',
  'codex_responses',
  'anthropic_messages',
] as const satisfies readonly ProviderApiMode[]

export type CodingAgentApiMode = typeof CODING_AGENT_API_MODES[number]
export type CodingAgentLaunchMode = 'scoped' | 'global'

export function isCodingAgentApiMode(value: unknown): value is CodingAgentApiMode {
  return typeof value === 'string' && (CODING_AGENT_API_MODES as readonly string[]).includes(value)
}

export function inferCodingAgentApiMode(provider?: string | null, baseUrl?: string | null): CodingAgentApiMode {
  const providerKey = String(provider || '').toLowerCase()
  const normalizedBaseUrl = String(baseUrl || '').toLowerCase()

  if (
    providerKey.includes('claude') ||
    providerKey === 'anthropic' ||
    normalizedBaseUrl.includes('anthropic') ||
    normalizedBaseUrl.includes('/anthropic')
  ) {
    return 'anthropic_messages'
  }

  if (
    providerKey === 'deepseek' ||
    providerKey === 'lmstudio' ||
    normalizedBaseUrl.includes('deepseek') ||
    normalizedBaseUrl.includes('127.0.0.1') ||
    normalizedBaseUrl.includes('localhost')
  ) {
    return 'chat_completions'
  }

  return 'chat_completions'
}

export function normalizeCodingAgentApiMode(
  value: unknown,
  fallback: CodingAgentApiMode = 'codex_responses',
): CodingAgentApiMode {
  return isCodingAgentApiMode(value) ? value : fallback
}

export interface AgentUpdatePolicyState {
  autoUpdate: boolean
  autoUpdateSupported?: boolean
  status: 'unknown' | 'checking' | 'current' | 'available' | 'waiting' | 'updating' | 'failed'
  currentVersion: string
  latestVersion: string
  checkedAt: string
  error?: string
}

export interface CodingAgentModel {
  id: string
  name: string
  resolvedModel?: string
  provider?: string
  isDefault?: boolean
  hidden?: boolean
  contextWindow?: number
  maxOutputTokens?: number
  reasoningEfforts?: string[]
  modelFamily?: string
  modelFamilyName?: string
  reasoningEffort?: string
  inputModalities?: string[]
}

export interface CodingAgentModelCatalog {
  agentId: CodingAgentId
  name: string
  status: 'ready' | 'empty' | 'not_installed' | 'auth_required' | 'unsupported' | 'timeout' | 'error'
  source: 'cli' | 'app-server' | 'control-protocol' | 'sdk' | 'acp' | 'config'
  scope: 'available' | 'configured' | 'builtin'
  models: CodingAgentModel[]
  checkedAt: string
  cached: boolean
}

/**
 * Only plugin-hosted agents keep a model catalog now (`/api/studio/agents/:id/models`).
 * Native CLI catalogs came from the removed `/api/coding-agents/models` endpoint, so
 * they resolve to an empty set and callers fall back to their existing refreshFailed path.
 */
export async function fetchCodingAgentModels(options: { agent?: CodingAgentId; refresh?: boolean; profile?: string } = {}) {
  if (options.agent?.startsWith('plugin:')) {
    const catalog = await request<CodingAgentModelCatalog>(`/api/studio/agents/${encodeURIComponent(options.agent)}/models?refresh=${options.refresh === true}`, options.profile ? { headers: { 'X-Hermes-Profile': options.profile } } : {})
    return { agents: [{ ...catalog, agentId: options.agent, name: agentMetadata(options.agent)?.name || options.agent, source: 'sdk' as const, checkedAt: new Date().toISOString(), cached: false }] }
  }
  return { agents: [] as CodingAgentModelCatalog[] }
}
