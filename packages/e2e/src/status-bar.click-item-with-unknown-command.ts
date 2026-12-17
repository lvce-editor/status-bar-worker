import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.click-item-with-unknown-command'

export const test: Test = async ({ Command, expect, Locator, StatusBar: { click: clickStatusBarItem } }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.command-item',
    command: 'test.unknown-command',
    elements: [{ type: 'text', value: 'Run' }],
    name: 'test.command-item',
    tooltip: 'test.command-item',
  })
  // A failing extension command must not remove or alter the status item.
  await clickStatusBarItem('test.command-item')
  const item = Locator('.StatusBarItem[name="test.command-item"]')
  const statusBar = Locator('.StatusBar')
  await expect(item).toBeVisible()
  await expect(item).toHaveText('Run')
  await expect(statusBar).toBeVisible()
}
