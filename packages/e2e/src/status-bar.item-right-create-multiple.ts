import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-multiple'

export const test: Test = async ({ Command, expect, Locator }) => {
  for (const itemName of ['test.first', 'test.second', 'test.third']) {
    // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
    await Command.execute('StatusBar.itemRightCreate', {
      ariaLabel: itemName,
      elements: [{ type: 'text', value: itemName }],
      name: itemName,
      tooltip: itemName,
    })
  }

  const items = Locator('.StatusBarItemsRight .StatusBarItem')
  await expect(items).toHaveCount(3)
}
