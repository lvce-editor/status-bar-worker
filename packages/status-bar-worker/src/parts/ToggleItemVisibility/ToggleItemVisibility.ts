import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as GetVisibleStatusBarItems from '../GetVisibleStatusBarItems/GetVisibleStatusBarItems.ts'

// Toggles whether a status bar item is hidden. Unknown names are ignored.
export const toggleItemVisibility = async (state: StatusBarState, name: string): Promise<StatusBarState> => {
  const { hiddenItemNames, statusBarItemsLeft, statusBarItemsRight } = state
  const exists = [...statusBarItemsLeft, ...statusBarItemsRight].some((item) => item.name === name)
  if (!exists) {
    return state
  }
  const hiddenItemNamesNext = hiddenItemNames.includes(name)
    ? hiddenItemNames.filter((hiddenName) => hiddenName !== name)
    : [...hiddenItemNames, name]
  return GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...state,
    hiddenItemNames: hiddenItemNamesNext,
  })
}
