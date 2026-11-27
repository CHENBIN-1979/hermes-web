// hermes-web v0.2: model-api gateway types, inlined from the removed ekko-agent package (same shapes, verbatim).
export type AgentMessageRole = 'system' | 'user' | 'assistant' | 'tool'

export type AgentReasoningFormat =
  | 'openai-reasoning-details'
  | 'openai-responses-items'
  | 'anthropic-thinking-blocks'
  | 'gemini-content-parts'

export interface AgentReasoningNative {
  /** Opaque origin identity; Responses history without it cannot be replayed safely. */
  replayScope?: string
  format: AgentReasoningFormat
  data: unknown
}

export interface AgentReasoning {
  text?: string
  native?: AgentReasoningNative
  estimatedTokens?: number
}

export interface AgentMessage {
  role: AgentMessageRole
  content: string
  contentParts?: AgentMessageContentPart[]
  reasoning?: AgentReasoning
  name?: string
  toolCallId?: string
  toolCalls?: AgentToolCall[]
}

export type AgentMessageContentPart =
  | { type: 'text'; text: string }
  | { type: 'image'; data: string; mimeType: string }

export interface AgentToolDefinition {
  name: string
  description?: string
  parameters?: Record<string, unknown>
}

export interface AgentToolCall {
  id: string
  name: string
  arguments: Record<string, unknown>
  rawArguments?: string
}

export interface ModelUsage {
  /** Provider-reported USD cost, when supplied. Missing is not free. */
  costUsd?: number
  costSource?: 'reported' | 'estimated'
  inputTokens?: number
  outputTokens?: number
  totalTokens?: number
  cacheReadTokens?: number
  cacheWriteTokens?: number
  reasoningTokens?: number
}

export type ModelReasoningEffort =
  | 'none'
  | 'minimal'
  | 'low'
  | 'medium'
  | 'high'
  | 'xhigh'
  | 'max'

export type ModelReasoningSummary = 'auto' | 'concise' | 'detailed'

export interface ModelRequest {
  model?: string
  messages: AgentMessage[]
  signal?: AbortSignal
  temperature?: number
  maxTokens?: number
  reasoningEffort?: ModelReasoningEffort
  reasoningSummary?: ModelReasoningSummary
  tools?: AgentToolDefinition[]
  toolChoice?: 'auto' | 'none' | 'required'
  stream?: boolean
  metadata?: Record<string, unknown>
  context?: unknown
}

export interface ModelResponse {
  id?: string
  model?: string
  content: string
  reasoning?: string | AgentReasoning
  toolCalls?: AgentToolCall[]
  usage?: ModelUsage
  finishReason?: string
  context?: unknown
  raw?: unknown
}

export type ModelEvent =
  | { type: 'text-delta'; text: string }
  | { type: 'reasoning-delta'; text: string }
  | { type: 'tool-call'; toolCall: AgentToolCall }
  | { type: 'usage'; usage: ModelUsage }
  | { type: 'done'; response?: Partial<ModelResponse> }
  | { type: 'error'; error: string }
