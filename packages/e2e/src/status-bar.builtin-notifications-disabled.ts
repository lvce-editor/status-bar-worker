import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.builtin-notifications-disabled'

export const test: Test = async ({ Command, expect, Locator, Settings }) => {
  await Settings.update({
    'statusBar.builtinNotificationsEnabled': false,
    'statusBar.builtinProblemsEnabled': true,
    'statusBar.itemsVisible': true,
  })
  await Command.execute('Layout.showStatusBar')
  await Command.execute('Layout.loadStatusBarIfVisible')
  const notifications = Locator('.StatusBarItem[name="Notifications"]')
  const problems = Locator('.StatusBarItem[name="Problems"]')
  await expect(notifications).toHaveCount(0)
  await expect(problems).toBeVisible()
}
