import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.context-menu-reopen-after-escape'

export const test: Test = async ({ expect, KeyBoard, Locator, StatusBar }) => {
  await StatusBar.handleContextMenu(0, 0, 0)
  await KeyBoard.press('Escape')
  const hideStatusBar = Locator('.MenuItem', { hasText: 'Hide Status Bar' })
  await expect(hideStatusBar).toHaveCount(0)
  // Dismissing the menu must not leave the status bar unable to open it again.
  await StatusBar.handleContextMenu(0, 0, 0)
  await expect(hideStatusBar).toBeVisible()
}
