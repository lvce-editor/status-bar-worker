import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarItemElement } from '../StatusBarItemElement/StatusBarItemElement.ts'
import type { StatusBarItemElementInput } from '../StatusBarItemInput/StatusBarItemInput.ts'
import type { StatusBarItemInput } from '../StatusBarItemInput/StatusBarItemInput.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'

const parseElement = (element: StatusBarItemElementInput): StatusBarItemElement | undefined => {
  switch (element.type) {
    case 'icon':
      return { spinning: element.spinning, type: StatusBarItemElementType.Icon, value: element.value }
    case 'progress':
      return { ariaLabel: element.ariaLabel, max: element.max, type: StatusBarItemElementType.Progress, value: element.value }
    case 'text':
      return { type: StatusBarItemElementType.Text, value: element.value }
    default:
      // Unknown external element types render nothing, as before.
      return undefined
  }
}

export const parseStatusBarItem = (item: StatusBarItemInput): StatusBarItem => {
  const elements: StatusBarItemElement[] = []
  for (const element of item.elements) {
    const parsed = parseElement(element)
    if (parsed) {
      elements.push(parsed)
    }
  }
  return {
    ...item,
    command: item.command ?? '',
    elements,
    enabled: item.enabled ?? true,
    extensionId: item.extensionId ?? '',
    isError: item.isError ?? false,
    providerId: item.providerId ?? '',
  }
}
