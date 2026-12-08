import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarItemElement } from '../StatusBarItemElement/StatusBarItemElement.ts'
import type { UiStatusBarItem } from '../UiStatusBarItem/UiStatusBarItem.ts'

export const toStatusBarItem = (uiStatusBarItem: UiStatusBarItem): StatusBarItem => {
  const elements: Array<StatusBarItemElement> = []
  if (uiStatusBarItem.icon) {
    elements.push({
      ...(uiStatusBarItem.spinning && { spinning: true }),
      type: 'icon',
      value: uiStatusBarItem.icon,
    })
  }
  if (uiStatusBarItem.text) {
    elements.push({ type: 'text', value: uiStatusBarItem.text })
  }
  if (elements.length === 0) {
    elements.push({ type: 'text', value: '' })
  }
  const ariaLabel = uiStatusBarItem.ariaLabel || uiStatusBarItem.text || uiStatusBarItem.tooltip || uiStatusBarItem.name
  const tooltip = uiStatusBarItem.tooltip || ariaLabel
  return {
    ariaLabel,
    command: uiStatusBarItem.command || undefined,
    elements,
    name: uiStatusBarItem.name,
    ...(uiStatusBarItem.extensionId && { extensionId: uiStatusBarItem.extensionId }),
    ...(uiStatusBarItem.providerId && { providerId: uiStatusBarItem.providerId }),
    tooltip,
  }
}
