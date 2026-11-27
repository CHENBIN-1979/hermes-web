// hermes-web v0.2: studio plugin system removed; these shims stay inert for Hermes MCP autoinject callers.
export function mergePluginMcpServers<T>(existing: Record<string, T>, desired: Record<string, T>): Record<string, T> {
  return { ...existing, ...desired }
}

/** Installed plugins retain their MCP definition while disabled, preserving per-Agent switches. */
export function pluginMcpServers(): Array<{ name: string; toolset: string }> {
  return []
}

export function isPluginMcpServerName(_name: string): boolean {
  return false
}

export function configurePluginMcpSync(_sync: () => Promise<void>): () => void {
  return () => {}
}

export async function synchronizePluginMcpServers(): Promise<void> {}
