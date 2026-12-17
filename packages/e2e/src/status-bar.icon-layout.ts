import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.icon-layout'

export const test: Test = async ({ Command, expect, Locator }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'Synchronize Changes',
    elements: [
      { type: 'icon', value: 'MaskIconSync' },
      { type: 'text', value: '1↓ 0↑' },
    ],
    name: 'git.sync',
    tooltip: 'Synchronize Changes',
  })

  const item = Locator('.StatusBarItem[name="git.sync"]')
  const icon = item.locator('.MaskIconSync')
  const statusBarIcon = item.locator('.StatusBarIcon')
  const label = item.locator('.StatusBarItemLabel')
  await expect(statusBarIcon).toHaveCSS('width', '16px')
  await expect(statusBarIcon).toHaveCSS('height', '16px')
  await expect(icon).toHaveCSS('width', '16px')
  await expect(label).toHaveText('1↓ 0↑')
}
