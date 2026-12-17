import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-preserves-order'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  for (const itemName of ['test.first', 'test.second']) {
    await StatusBar.createItemRight({
      ariaLabel: itemName,
      elements: [{ type: 'text', value: itemName }],
      name: itemName,
      tooltip: itemName,
    })
  }
  await StatusBar.updateItemRight({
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
