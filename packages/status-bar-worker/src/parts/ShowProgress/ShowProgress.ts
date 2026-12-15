import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as ProgressItems from '../ProgressItems/ProgressItems.ts'

export const showProgress = (state: StatusBarState, id: string, label: string): StatusBarState => {
  if (typeof id !== 'string' || !id) {
    throw new TypeError('progress id must be a non-empty string')
  }
  if (typeof label !== 'string') {
    throw new TypeError('progress label must be a string')
  }
  ProgressItems.show(id, label)
  const { statusBarItemsLeft } = state
  return {
    ...state,
    statusBarItemsLeft: ProgressItems.withProgressItems(statusBarItemsLeft),
  }
}
