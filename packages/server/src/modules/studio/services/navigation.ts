import { BUILTIN_NAVIGATION_IDS, validateNavigationSettings } from '../../../../../shared/navigation-settings'
import { getUserNavigation, saveUserNavigation } from '../repositories/user-navigation-store'
// hermes-web v0.2: plugins/host removed; only builtin navigation ids can be newly registered.

export { getUserNavigation }

export class NavigationValidationError extends Error {}

export function updateUserNavigation(userId: number, input: unknown) {
  let settings
  try { settings = validateNavigationSettings(input) }
  catch (error) { throw new NavigationValidationError((error as Error).message) }
  const previous = new Set(getUserNavigation(userId).items)
  const registered = new Set<string>(BUILTIN_NAVIGATION_IDS)
  // Keep unavailable selections so disabling a plugin does not erase the user's order.
  if (settings.items.some(id => !registered.has(id) && !previous.has(id))) throw new NavigationValidationError('Plugin has no active registered main navigation entry')
  return saveUserNavigation(userId, settings)
}
