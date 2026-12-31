import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import { handleItemsChanged } from '../HandleItemsChanged/HandleItemsChanged.ts'
import * as InputName from '../InputName/InputName.ts'
import * as ProgressItems from '../ProgressItems/ProgressItems.ts'
import { renderOutOfBand } from '../RenderOutOfBand/RenderOutOfBand.ts'
import * as StatusBarStates from '../StatusBarStates/StatusBarStates.ts'

const isProblemsItem = (item: StatusBarItem): boolean => {
  return item.name === InputName.Problems
}

// The refreshed items contain the problems item from before the provider query.
// Problem counts can change while the query is pending, so the current item is kept.
const mergeItems = (currentItems: readonly StatusBarItem[], refreshedItems: readonly StatusBarItem[]): readonly StatusBarItem[] => {
  const extensionItems = refreshedItems.filter((item) => !isProblemsItem(item))
  const problemsItems = currentItems.filter(isProblemsItem)
  return ProgressItems.withProgressItems([...extensionItems, ...problemsItems])
}

export const handleExtensionManagementChange = async (): Promise<void> => {
  for (const uid of StatusBarStates.getKeys()) {
    const { newState, oldState } = StatusBarStates.get(uid)
    const newerState = await handleItemsChanged(newState)
    if (newState === newerState || oldState === newerState) {
      continue
    }
    // Loading and other updates can finish while the provider query is pending.
    // Only replace the extension items; retain the current lifecycle and render baseline.
    const current = StatusBarStates.get(uid)
    const statusBarItemsLeft = mergeItems(current.newState.statusBarItemsLeft, newerState.statusBarItemsLeft)
    StatusBarStates.set(uid, current.oldState, { ...current.newState, statusBarItemsLeft })
    await renderOutOfBand(uid)
  }
}
