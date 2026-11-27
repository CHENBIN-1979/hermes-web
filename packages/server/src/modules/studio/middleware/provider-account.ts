import type { Context, Next } from 'koa'
import { importAccountProviders, withProviderAccount } from '../public/provider-account'

// hermes-web (v0.1): provider projection stripped.
// This middleware no longer calls synchronizeHermesProvider, so no request
// rewrites any Hermes profile's config.yaml / .env / auth.json.
export async function providerAccountMiddleware(ctx: Context, next: Next): Promise<void> {
  if (!ctx.state.user) return next()
  return withProviderAccount(ctx.state.user.id, async () => {
    await importAccountProviders()
    await next()
  }, ctx.state.profile?.name)
}
