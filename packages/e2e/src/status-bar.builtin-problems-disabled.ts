import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.builtin-problems-disabled'

export const test: Test = async ({ Command, expect, Locator, Settings }) => {
  await Settings.update({
    'statusBar.builtinNotificationsEnabled': true,
    'statusBar.builtinProblemsEnabled': false,
    'statusBar.itemsVisible': true,
  })
  await Command.execute('Layout.showStatusBar')
  await Command.execute('Layout.loadStatusBarIfVisible')
  const problems = Locator('.StatusBarItem[name="Problems"]')
  const notifications = Locator('.StatusBarItem[name="Notifications"]')
  await expect(problems).toHaveCount(0)
  await expect(notifications).toBeVisible()
}
