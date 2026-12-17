import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-icon-text'

export const test: Test = async ({ Command, expect, Locator }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.icon-text',
    elements: [
      { type: 'icon', value: 'TestIcon' },
      { type: 'text', value: 'Ready' },
    ],
    name: 'test.icon-text',
    tooltip: 'test.icon-text',
  })

  const item = Locator('.StatusBarItem[name="test.icon-text"]')
  const icon = item.locator('.TestIcon')
  const label = item.locator('.StatusBarItemLabel')
  await expect(icon).toBeVisible()
  await expect(label).toHaveText('Ready')
}
