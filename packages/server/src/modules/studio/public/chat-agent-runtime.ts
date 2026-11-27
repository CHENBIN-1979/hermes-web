// hermes-web v0.2: the chat runtime is Hermes Agent's bridge only.
// Upstream Ekko Studio also dispatched to the built-in Ekko agent and to
// external coding agents (claude/codex/cursor/...); those runtimes were
// removed from this fork, so the facade keeps just the Agent Bridge wiring.

export type PrimaryAgentBridgeClient = Record<string, any>
export type PrimaryAgentBridgeContextEstimate = any
export type PrimaryAgentBridgeMessage = any
export type PrimaryAgentBridgeOutput = any
export type PrimaryAgentBridgeRunResult = any
export type ChatAgentMessage = any
export type ChatAgentClarificationRequest = any
export type ChatAgentOutputMessage = any
export type ChatAgentToolCall = any
export type ChatAgentToolApprovalRequest = any
export type ChatAgentToolResult = any
export type ChatModelClient = any
export type ChatModelEvent = any
export type ChatAgentRuntimeEvent = any
export type ChatModelProviderConfig = any
export type ChatModelReasoningEffort = any
export type ChatModelRequest = any
export type ChatModelResponse = any

export interface ChatAgentRuntimeDependencies {
  projectBrowserHistory?<T extends { role: string; content: unknown; name?: string | null; tool_name?: string | null }>(messages: T[], options?: { truncateOtherTools?: (content: string) => string }): T[]
  createPrimaryAgentBridge(options?: Record<string, unknown>): PrimaryAgentBridgeClient
  getPrimaryAgentBridgeManager(): any
  redactPrimaryAgentBridgeError(error: string | undefined, endpoint?: string, replacement?: string): string | undefined
}

let dependencies: ChatAgentRuntimeDependencies | null = null

export function projectChatBrowserHistory<T extends { role: string; content: unknown; name?: string | null; tool_name?: string | null }>(messages: T[], options?: { truncateOtherTools?: (content: string) => string }): T[] {
  return dependencies?.projectBrowserHistory?.(messages, options) ?? messages.map(message => message.role === 'tool' && typeof message.content === 'string' && options?.truncateOtherTools
    ? { ...message, content: options.truncateOtherTools(message.content) } : message)
}

export function configureChatAgentRuntime(next: ChatAgentRuntimeDependencies): void {
  dependencies = next
}

function configured(): ChatAgentRuntimeDependencies {
  if (!dependencies) throw new Error('Studio chat Agent runtime has not been configured')
  return dependencies
}

export const createPrimaryAgentBridge = (options?: Record<string, unknown>) => (
  configured().createPrimaryAgentBridge(options)
)
export const getPrimaryAgentBridgeManager = () => configured().getPrimaryAgentBridgeManager()
export const redactPrimaryAgentBridgeError = (
  error: string | undefined,
  endpoint?: string,
  replacement?: string,
) => configured().redactPrimaryAgentBridgeError(error, endpoint, replacement)
