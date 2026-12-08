import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarItemElement } from '../StatusBarItemElement/StatusBarItemElement.ts'
import type { UiStatusBarItem } from '../UiStatusBarItem/UiStatusBarItem.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'

export const toStatusBarItem = (uiStatusBarItem: UiStatusBarItem): StatusBarItem => {
  const elements: Array<StatusBarItemElement> = []
  if (uiStatusBarItem.icon) {
    elements.push({
      ...(uiStatusBarItem.spinning && { spinning: true }),
      type: StatusBarItemElementType.Icon,
      value: uiStatusBarItem.icon,
    })
  }
  if (uiStatusBarItem.text) {
    elements.push({ type: StatusBarItemElementType.Text, value: uiStatusBarItem.text })
  }
  if (elements.length === 0) {
    elements.push({ type: StatusBarItemElementType.Text, value: '' })
  }
  const ariaLabel = uiStatusBarItem.ariaLabel || uiStatusBarItem.text || uiStatusBarItem.tooltip || uiStatusBarItem.name
  const tooltip = uiStatusBarItem.tooltip || ariaLabel
  return {
    ariaLabel,
    command: uiStatusBarItem.command || '',
    elements,
    enabled: true,
    extensionId: uiStatusBarItem.extensionId || '',
    isError: false,
    name: uiStatusBarItem.name,
    providerId: uiStatusBarItem.providerId || '',
    tooltip,
  }
}
