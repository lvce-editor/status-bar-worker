import type { Test } from '@lvce-editor/test-with-playwright'

// Requires the integrated editor configuration that enables the built-in status bar items.
export const skip = 1

export const name = 'status-bar.problems-no-diagnostics'

export const test: Test = async ({ expect, Locator }) => {
  const statusBar = Locator('.StatusBar')
  await expect(statusBar).toBeVisible()

  const itemProblems = Locator('.StatusBarItem[name="Problems"]')
  await expect(itemProblems).toBeVisible()

  const errorIcon = itemProblems.locator('.ProblemsErrorIcon')
  await expect(errorIcon).toBeVisible()

  const warningIcon = itemProblems.locator('.ProblemsWarningIcon')
  await expect(warningIcon).toBeVisible()

  const labels = itemProblems.locator('.StatusBarItemLabel')
  const errorText = labels.nth(0)
  await expect(errorText).toHaveText('0')

  const warningText = labels.nth(1)
  await expect(warningText).toHaveText('0')
}
