import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'

export interface ToggleItem {
  readonly checked: boolean
  readonly id: string
  readonly label: string
}

// One entry per distinct item name, including hidden items, so they can be shown again.
export const getToggleItems = (state: StatusBarState): readonly ToggleItem[] => {
  const { hiddenItemNames, statusBarItemsLeft, statusBarItemsRight } = state
  const seen = new Set<string>()
  const toggleItems: ToggleItem[] = []
  for (const item of [...statusBarItemsLeft, ...statusBarItemsRight]) {
    if (seen.has(item.name)) {
      continue
    }
    seen.add(item.name)
    toggleItems.push({
      checked: !hiddenItemNames.includes(item.name),
      id: item.name,
      label: item.ariaLabel || item.name,
    })
  }
  return toggleItems
}
