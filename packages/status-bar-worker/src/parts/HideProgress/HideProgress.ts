import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as ProgressItems from '../ProgressItems/ProgressItems.ts'

export const hideProgress = (state: StatusBarState, id: string): StatusBarState => {
  if (!ProgressItems.hide(id)) {
    return state
  }
  const { statusBarItemsLeft } = state
  return {
    ...state,
    statusBarItemsLeft: ProgressItems.withProgressItems(statusBarItemsLeft),
  }
}
