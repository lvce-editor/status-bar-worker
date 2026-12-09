import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.context-menu-hide-restore'

export const test: Test = async ({ Command, ContextMenu, expect, Locator, StatusBar }) => {
  await StatusBar.handleContextMenu(0, 0, 0)
  await ContextMenu.selectItem('Hide Status Bar')
  const statusBar = Locator('.StatusBar')
  await expect(statusBar).toHaveCount(0)
  await Command.execute('Layout.showStatusBar')
  await Command.execute('Layout.loadStatusBarIfVisible')
  await expect(statusBar).toBeVisible()
}
