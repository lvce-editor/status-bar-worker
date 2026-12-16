import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'

export const createDefaultState = (): StatusBarState => {
  return {
    assetDir: '',
    editorStatus: undefined,
    errorCount: 0,
    fallbackTextWidth: 150,
    fontFamily: 'system-ui, Ubuntu, Droid Sans, sans-serif',
    fontSize: 12,
    hiddenItemNames: [],
    horizontalGroupPadding: 14,
    iconWidth: 20,
    initial: true,
    itemPaddingAndMargin: 16,
    measuredItemWidths: new Map(),
    measurementCacheName: 'lvce-status-bar-measurements-v1',
    platform: 0,
    progressWidth: 69,
    statusBarItemsLeft: [],
    statusBarItemsRight: [],
    uid: 0,
    visibleStatusBarItemsLeft: [],
    visibleStatusBarItemsRight: [],
    warningCount: 0,
    width: 1024,
  }
}
