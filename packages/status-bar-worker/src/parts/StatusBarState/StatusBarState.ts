import type { EditorStatus } from '../EditorStatus/EditorStatus.ts'
import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'

export interface StatusBarState {
  readonly applicationId?: string
  readonly assetDir: string
  readonly disposed?: boolean
  readonly editorStatus: EditorStatus | undefined
  readonly errorCount: number
  readonly fallbackTextWidth: number
  readonly fontFamily: string
  readonly fontSize: number
  readonly hiddenItemNames: readonly string[]
  readonly horizontalGroupPadding: number
  readonly iconWidth: number
  readonly initial: boolean
  readonly itemPaddingAndMargin: number
  readonly measuredItemWidths: ReadonlyMap<StatusBarItem, number>
  readonly measurementCacheName: string
  readonly platform: number
  readonly progressWidth: number
  readonly statusBarItemsLeft: readonly StatusBarItem[]
  readonly statusBarItemsRight: readonly StatusBarItem[]
  readonly uid: number
  readonly visibleStatusBarItemsLeft: readonly StatusBarItem[]
  readonly visibleStatusBarItemsRight: readonly StatusBarItem[]
  readonly warningCount: number
  readonly width: number
}
