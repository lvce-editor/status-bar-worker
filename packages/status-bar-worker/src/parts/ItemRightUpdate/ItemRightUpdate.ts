import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarItemInput } from '../StatusBarItemInput/StatusBarItemInput.ts'
import type * as StatusBarState from '../StatusBarState/StatusBarState.ts'
import * as ParseStatusBarItem from '../ParseStatusBarItem/ParseStatusBarItem.ts'
import * as UpdateArray from '../UpdateArray/UpdateArray.ts'

export const itemRightUpdate = (
  state: Readonly<StatusBarState.StatusBarState>,
  newItem: Readonly<StatusBarItemInput>,
): StatusBarState.StatusBarState => {
  const { statusBarItemsRight } = state
  const item: StatusBarItem = ParseStatusBarItem.parseStatusBarItem(newItem)
  const newStatusBarItemsRight = UpdateArray.updateArray([...statusBarItemsRight], item)
  return {
    ...state,
    statusBarItemsRight: newStatusBarItemsRight,
  }
}
