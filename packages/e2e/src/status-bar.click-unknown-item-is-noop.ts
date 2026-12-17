import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.click-unknown-item-is-noop'

export const test: Test = async ({ Command, expect, Locator, StatusBar: { click: clickStatusBarItem } }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.clickable',
    elements: [{ type: 'text', value: 'test.clickable' }],
    name: 'test.clickable',
    tooltip: 'test.clickable',
  })
  await clickStatusBarItem('test.does-not-exist')
  const statusBar = Locator('.StatusBar')
  const clickable = Locator('.StatusBarItem[name="test.clickable"]')
  const quickPick = Locator('#QuickPick')
  await expect(statusBar).toBeVisible()
  await expect(clickable).toHaveText('test.clickable')
  await expect(quickPick).toHaveCount(0)
}
