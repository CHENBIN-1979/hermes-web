import type { RouteLocationRaw } from 'vue-router'

export interface NavigationEntry {
  id: string
  label?: string
  title?: string
  path?: string
  avatar?: string
  icon?: string
  to: RouteLocationRaw
  viewId?: string
}

// hermes-web v0.2: person, group chat, workflows and the studio plugin center
// were removed from the product, so the rail only offers built-in Hermes pages.
export const builtinNavigationEntries = (): NavigationEntry[] => ([
  { key: 'chat', route: 'hermes.chat', label: 'sidebar.singleChat', path: 'M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
  { key: 'history', route: 'hermes.history', label: 'sidebar.history', path: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2' },
  { key: 'connections', route: 'hermes.connections', label: 'sidebar.connections', path: 'M3 4h14a1 1 0 0 1 1 1v4M3 4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h9M7 16v4M5 20h7M15 9h6a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1M17 18h2' },
  { key: 'models', route: 'hermes.models', label: 'sidebar.models', path: 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1' },
  { key: 'usage', route: 'hermes.usage', label: 'sidebar.usage', path: 'M3 12h4v9H3zM10 7h4v14h-4zM17 3h4v18h-4z' },
  { key: 'apiRelay', route: 'hermes.apiRelay', label: 'sidebar.apiRelay', avatar: '/relay-logo.png' },
]).map(entry => ({ id: entry.key, label: entry.label, path: 'path' in entry ? entry.path : undefined,
  avatar: 'avatar' in entry ? entry.avatar : undefined, to: { name: entry.route } }))

export function navigationCatalog(): NavigationEntry[] {
  return builtinNavigationEntries()
}

export function selectedNavigationEntries(catalog: NavigationEntry[], items: string[]) {
  const entries = new Map(catalog.map(entry => [entry.id, entry]))
  return items.flatMap(id => { const entry = entries.get(id); return entry ? [entry] : [] })
}

/** Sort only displayed slots, preserving entries hidden by account permissions. */
export function reorderNavigationEntries(items: string[], visibleOrder: string[]) {
  const visible = new Set(visibleOrder)
  let index = 0
  return items.map(id => visible.has(id) ? visibleOrder[index++]! : id)
}
