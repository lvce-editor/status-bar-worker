import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-order'

export const test: Test = async ({ Command, expect, Locator }) => {
  for (const itemName of ['test.first', 'test.second']) {
    // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
    await Command.execute('StatusBar.itemRightCreate', {
      ariaLabel: itemName,
      elements: [{ type: 'text', value: itemName }],
      name: itemName,
      tooltip: itemName,
    })
  }

  const items = Locator('.StatusBarItemsRight .StatusBarItem')
  const first = items.nth(0)
  await expect(first).toHaveAttribute('name', 'test.first')
  const second = items.nth(1)
  await expect(second).toHaveAttribute('name', 'test.second')
}
