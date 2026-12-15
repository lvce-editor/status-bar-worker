import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.show-progress'

export const test: Test = async ({ Command, expect, Locator }) => {
  await Command.execute('Layout.showStatusBar')
  await Command.execute('Layout.loadStatusBarIfVisible')
  await Command.execute('StatusBar.showProgress', 'test.heap-snapshot', 'Taking Heap Snapshot')

  const item = Locator('.StatusBarItem[name="progress:test.heap-snapshot"]')
  await expect(item).toBeVisible()
  await expect(item).toHaveText('Taking Heap Snapshot')
  await expect(item.locator('.StatusBarIcon.MaskIconSync.Spinning')).toHaveCount(1)

  await Command.execute('StatusBar.hideProgress', 'test.heap-snapshot')
  await expect(item).toHaveCount(0)
}
