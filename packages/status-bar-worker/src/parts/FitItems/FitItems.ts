import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'

export interface FitItemsResult {
  readonly items: readonly StatusBarItem[]
  readonly usedWidth: number
}

// Keeps each item whose width fits in the space left after the items kept before it.
// A wide item that does not fit is skipped, and later narrower items can still fit.
export const fitItems = (items: readonly StatusBarItem[], widths: readonly number[], availableWidth: number): FitItemsResult => {
  const visible: StatusBarItem[] = []
  let usedWidth = 0
  for (let i = 0; i < items.length; i++) {
    const itemWidth = widths[i]
    const fits = itemWidth <= availableWidth - usedWidth
    if (!fits) {
      continue
    }

    visible.push(items[i])
    usedWidth += itemWidth
  }
  return { items: visible, usedWidth }
}
