import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-preserves-order'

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
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightUpdate', {
    ariaLabel: 'test.first',
    elements: [{ type: 'text', value: 'Updated first' }],
    name: 'test.first',
    tooltip: 'test.first',
  })

  const items = Locator('.StatusBarItemsRight .StatusBarItem')
  const first = items.nth(0)
  await expect(first).toHaveAttribute('name', 'test.first')
  await expect(first).toHaveText('Updated first')
  const second = items.nth(1)
  await expect(second).toHaveAttribute('name', 'test.second')
}
