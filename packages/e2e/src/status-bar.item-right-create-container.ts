import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-container'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  const itemsRight = Locator('.StatusBarItemsRight')
  const statusBarItems = itemsRight.locator('.StatusBarItem')
  await expect(itemsRight).toHaveCount(0)

  await StatusBar.createItemRight({
    ariaLabel: 'test.right-container',
    elements: [{ type: 'text', value: 'test.right-container' }],
    name: 'test.right-container',
    tooltip: 'test.right-container',
  })

  await expect(itemsRight).toBeVisible()
  await expect(statusBarItems).toHaveCount(1)
}
