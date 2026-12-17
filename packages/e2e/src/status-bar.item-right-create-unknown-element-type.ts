import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-unknown-element-type'

export const test: Test = async ({ Command, expect, Locator }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.unknown-element',
    elements: [
      { type: 'unsupported', value: 'ignored' },
      { type: 'text', value: 'kept' },
    ],
    name: 'test.unknown-element',
    tooltip: 'test.unknown-element',
  })
  const item = Locator('.StatusBarItem[name="test.unknown-element"]')
  const label = item.locator('.StatusBarItemLabel')
  await expect(item).toBeVisible()
  await expect(label).toHaveCount(1)
  await expect(item).toHaveText('kept')
}
