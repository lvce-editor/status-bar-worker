import type { UiStatusBarItem } from '../UiStatusBarItem/UiStatusBarItem.ts'

export interface ExtensionStatusBarItem {
  readonly ariaLabel?: string
  readonly command?: string
  readonly extensionId?: string
  readonly icon?: string
  readonly id?: string
  readonly name?: string
  readonly onClick?: string
  readonly providerId?: string
  readonly spinning?: boolean
  readonly text?: string
  readonly tooltip?: string
}

const getActualIcon = (extensionStatusBarItem: ExtensionStatusBarItem): string => {
  if (extensionStatusBarItem.icon === 'branch') {
    return 'MaskIconSourceControl'
  }
  return extensionStatusBarItem.icon || ''
}

export const toUiStatusBarItem = (extensionStatusBarItem: ExtensionStatusBarItem): UiStatusBarItem => {
  return {
    ariaLabel: extensionStatusBarItem.ariaLabel || '',
    command: extensionStatusBarItem.onClick || extensionStatusBarItem.command || '',
    icon: getActualIcon(extensionStatusBarItem),
    name: extensionStatusBarItem.id || extensionStatusBarItem.name || '',
    ...(extensionStatusBarItem.extensionId && { extensionId: extensionStatusBarItem.extensionId }),
    ...(extensionStatusBarItem.providerId && { providerId: extensionStatusBarItem.providerId }),
    ...(extensionStatusBarItem.spinning === true && { spinning: true }),
    text: extensionStatusBarItem.text || '',
    tooltip: extensionStatusBarItem.tooltip || '',
  }
}
