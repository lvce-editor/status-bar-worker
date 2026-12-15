import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'

const namePrefix = 'progress:'

// Background tasks outlive individual status bar loads and extension item refreshes,
// so active progress items are tracked here and re-applied whenever left items are rebuilt.
const items = new Map<string, StatusBarItem>()

const createProgressItem = (id: string, label: string): StatusBarItem => {
  return {
    ariaLabel: label,
    command: '',
    elements: [
      { spinning: true, type: StatusBarItemElementType.Icon, value: 'MaskIconSync' },
      { type: StatusBarItemElementType.Text, value: label },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: `${namePrefix}${id}`,
    providerId: '',
    tooltip: label,
  }
}

export const show = (id: string, label: string): void => {
  items.set(id, createProgressItem(id, label))
}

export const hide = (id: string): boolean => {
  return items.delete(id)
}

export const reset = (): void => {
  items.clear()
}

const isProgressItem = (item: StatusBarItem): boolean => {
  return item.name.startsWith(namePrefix)
}

export const withProgressItems = (statusBarItems: readonly StatusBarItem[]): readonly StatusBarItem[] => {
  return [...statusBarItems.filter((item) => !isProgressItem(item)), ...items.values()]
}
