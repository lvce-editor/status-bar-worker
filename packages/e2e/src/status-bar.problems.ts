import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.problems'

// Requires the integrated editor configuration that enables the built-in status bar items.
export const skip = 1

export const test: Test = async ({ expect, Locator }) => {
  // assert
  const statusBar = Locator('.StatusBar')
  await expect(statusBar).toBeVisible()
  const itemProblems = Locator('.StatusBarItem[name="Problems"]')
  await expect(itemProblems).toBeVisible()
}
