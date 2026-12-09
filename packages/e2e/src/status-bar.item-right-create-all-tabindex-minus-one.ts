import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-all-tabindex-minus-one'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  for (const itemName of ['test.tab-a', 'test.tab-b', 'test.tab-c']) {
    await StatusBar.createItemRight({
      ariaLabel: itemName,
      elements: [{ type: 'text', value: itemName }],
      name: itemName,
      tooltip: itemName,
    })
  }
  const items = Locator('.StatusBarItemsRight button.StatusBarItem')
  await expect(items).toHaveCount(3)
  // Right-hand items stay out of the sequential tab order.
  for (let i = 0; i < 3; i++) {
    const item = items.nth(i)
    await expect(item).toHaveAttribute('tabindex', '-1')
  }
}
