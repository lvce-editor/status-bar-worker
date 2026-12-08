import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'

// External wire format used by StatusBar.itemRightCreate and StatusBar.itemRightUpdate.
// Callers send string element types; they are converted to the numeric internal types.
// Optional fields may be omitted by callers and are filled with defaults by parseStatusBarItem.
interface StatusBarItemTextInput {
  readonly type: 'text'
  readonly value: string
}

interface StatusBarItemIconInput {
  readonly spinning?: boolean
  readonly type: 'icon'
  readonly value: string
}

interface StatusBarItemProgressInput {
  readonly ariaLabel: string
  readonly max: number
  readonly type: 'progress'
  readonly value?: number
}

export type StatusBarItemElementInput = StatusBarItemTextInput | StatusBarItemIconInput | StatusBarItemProgressInput

export type StatusBarItemInput = Omit<StatusBarItem, 'command' | 'elements' | 'enabled' | 'extensionId' | 'isError' | 'providerId'> & {
  readonly command?: string
  readonly elements: readonly StatusBarItemElementInput[]
  readonly enabled?: boolean
  readonly extensionId?: string
  readonly isError?: boolean
  readonly providerId?: string
}
