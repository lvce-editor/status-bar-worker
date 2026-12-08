import type * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'

interface StatusBarItemBase {
  readonly type: number
}

export interface StatusBarItemText extends StatusBarItemBase {
  readonly type: typeof StatusBarItemElementType.Text
  readonly value: string
}

export interface StatusBarItemIcon extends StatusBarItemBase {
  readonly spinning?: boolean
  readonly type: typeof StatusBarItemElementType.Icon
  readonly value: string
}

export interface StatusBarItemProgress extends StatusBarItemBase {
  readonly ariaLabel: string
  readonly max: number
  readonly type: typeof StatusBarItemElementType.Progress
  readonly value?: number
}

export type StatusBarItemElement = StatusBarItemText | StatusBarItemIcon | StatusBarItemProgress
