import type { Context } from 'koa'
import { agentCheckUpdate, agentModels, agentSettings, agentStatus, agentUpgrade, agentRemove, builtinAgentUpdatePolicy } from '../services/agents/registry'
import { listAgentStatuses } from '../services/agents/inventory'
// hermes-web v0.2: plugin-agent update policy and plugins/host removed; identity is a plain PluginIdentity now.
import type { PluginIdentity } from '../contracts/plugins'
import { PluginError } from '../services/agents/errors'
import { runMcpCredentials } from '../services/auth/run-mcp-credentials'

function identity(ctx: Context): PluginIdentity {
  if (!ctx.state.user || ctx.state.sessionShare) throw new PluginError('Studio login required', 'AGENT_FORBIDDEN', 403)
  return { userId: ctx.state.user.id, profile: ctx.state.profile?.name || 'default', surface: 'ui' }
}
async function respond(ctx: Context, work: () => unknown | Promise<unknown>) {
  try { ctx.body = await work() } catch (error: any) { ctx.status = error.status || 500; ctx.body = { error: error.message, code: error.code || 'AGENT_ERROR' } }
}
export const list = (ctx: Context) => respond(ctx, async () => ({ agents: await listAgentStatuses(identity(ctx)) }))
export const status = (ctx: Context) => respond(ctx, () => agentStatus(ctx.params.id, identity(ctx)))
export const models = (ctx: Context) => respond(ctx, () => agentModels(ctx.params.id, identity(ctx), ctx.query.refresh === 'true'))
export const settings = (ctx: Context) => respond(ctx, () => agentSettings(ctx.params.id, identity(ctx)))
export const checkUpdate = (ctx: Context) => respond(ctx, () => {
  if (runMcpCredentials.recognizes(ctx.get('authorization').replace(/^Bearer\s+/i, ''))) throw new PluginError('Agent management requires an interactive login', 'AGENT_FORBIDDEN', 403)
  return agentCheckUpdate(ctx.params.id, identity(ctx))
})
export const upgrade = (ctx: Context) => respond(ctx, () => {
  if (runMcpCredentials.recognizes(ctx.get('authorization').replace(/^Bearer\s+/i, ''))) throw new PluginError('Agent management requires an interactive login', 'AGENT_FORBIDDEN', 403)
  return agentUpgrade(ctx.params.id, identity(ctx), ctx.request.body as { version: string; expectedVersion: string })
})
function managementIdentity(ctx: Context) {
  if (runMcpCredentials.recognizes(ctx.get('authorization').replace(/^Bearer\s+/i, ''))) throw new PluginError('Agent management requires an interactive login', 'AGENT_FORBIDDEN', 403)
  return identity(ctx)
}
export const remove = (ctx: Context) => respond(ctx, () => {
  const who = managementIdentity(ctx)
  return agentRemove(ctx.params.id, who, ctx.request.body as { expectedVersion: string })
})
export const updatePolicy = (ctx: Context) => respond(ctx, () => {
  managementIdentity(ctx)
  return builtinAgentUpdatePolicy(ctx.params.id)
})
export const setUpdatePolicy = (ctx: Context) => respond(ctx, () => {
  const who = managementIdentity(ctx)
  const enabled = (ctx.request.body as { autoUpdate?: unknown })?.autoUpdate
  if (typeof enabled !== 'boolean') throw new PluginError('autoUpdate must be boolean', 'AGENT_UPDATE_POLICY', 400)
  return builtinAgentUpdatePolicy(ctx.params.id, enabled, true)
})
