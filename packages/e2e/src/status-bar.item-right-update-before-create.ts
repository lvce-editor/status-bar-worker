import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-before-create'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  // Updating an unknown item adds it rather than dropping the update.
  await StatusBar.updateItemRight({
    ariaLabel: 'test.update-first',
    elements: [{ type: 'text', value: 'Created by update' }],
    name: 'test.update-first',
    tooltip: 'test.update-first',
  })
  const item = Locator('.StatusBarItem[name="test.update-first"]')
  const items = Locator('.StatusBarItemsRight .StatusBarItem')
  const firstItem = items.nth(0)
  await expect(item).toBeVisible()
  await expect(item).toHaveText('Created by update')
  await expect(firstItem).toHaveAttribute('name', 'test.update-first')
}
