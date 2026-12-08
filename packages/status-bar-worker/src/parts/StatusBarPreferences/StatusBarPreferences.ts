import * as Preferences from '../Preferences/Preferences.ts'

export interface StatusBarPreferencesState {
  readonly builtinNotificationsEnabled: boolean
  readonly builtinProblemsEnabled: boolean
  readonly itemsVisible: boolean
}

const ITEMS_VISIBLE_KEY = 'statusBar.itemsVisible'
const BUILTIN_NOTIFICATIONS_ENABLED_KEY = 'statusBar.builtinNotificationsEnabled'
const BUILTIN_PROBLEMS_ENABLED_KEY = 'statusBar.builtinProblemsEnabled'

const toBooleanPreference = (value: boolean | undefined = true): boolean => {
  return value
}

const getBooleanPreference = async (key: string): Promise<boolean> => {
  const value = await Preferences.get<boolean | undefined>(key)
  return toBooleanPreference(value)
}

export const itemsVisible = async (): Promise<boolean> => {
  return getBooleanPreference(ITEMS_VISIBLE_KEY)
}

export const builtinNotificationsEnabled = async (): Promise<boolean> => {
  return getBooleanPreference(BUILTIN_NOTIFICATIONS_ENABLED_KEY)
}

export const builtinProblemsEnabled = async (): Promise<boolean> => {
  return getBooleanPreference(BUILTIN_PROBLEMS_ENABLED_KEY)
}

export const loadStatusBarPreferences = async (): Promise<StatusBarPreferencesState> => {
  const [itemsVisibleValue, builtinNotificationsEnabledValue, builtinProblemsEnabledValue] = await Preferences.getMany<boolean | undefined>([
    ITEMS_VISIBLE_KEY,
    BUILTIN_NOTIFICATIONS_ENABLED_KEY,
    BUILTIN_PROBLEMS_ENABLED_KEY,
  ])
  return {
    builtinNotificationsEnabled: toBooleanPreference(builtinNotificationsEnabledValue),
    builtinProblemsEnabled: toBooleanPreference(builtinProblemsEnabledValue),
    itemsVisible: toBooleanPreference(itemsVisibleValue),
  }
}
