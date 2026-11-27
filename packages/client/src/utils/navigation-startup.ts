import type { RouteLocationRaw } from 'vue-router'
import { useNavigationStore } from '@/stores/navigation'
import { navigationCatalog, selectedNavigationEntries } from './navigation-entries'

const fallback: RouteLocationRaw = { name: 'hermes.settings' }

export async function resolveNavigationStartup(): Promise<RouteLocationRaw> {
  const navigation = useNavigationStore()
  await navigation.load()
  if (!navigation.loaded) return fallback

  const items = [...navigation.items]
  // hermes-web v0.2: the navigation catalog is built-in only, so startup resolves
  // straight from the stored order without a plugin catalog round trip.
  return selectedNavigationEntries(navigationCatalog(), items)[0]?.to || fallback
}
