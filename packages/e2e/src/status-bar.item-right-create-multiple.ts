import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-multiple'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  for (const itemName of ['test.first', 'test.second', 'test.third']) {
    await StatusBar.createItemRight({
      ariaLabel: itemName,
      elements: [{ type: 'text', value: itemName }],
      name: itemName,
      tooltip: itemName,
    })
  }

  const items = Locator('.StatusBarItemsRight .StatusBarItem')
  await expect(items).toHaveCount(3)
}
