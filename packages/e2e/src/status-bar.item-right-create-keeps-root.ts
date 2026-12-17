import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-keeps-root'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  const statusBar = Locator('.StatusBar')
  const itemsLeft = Locator('.StatusBar > .StatusBarItemsLeft')
  const itemsRight = Locator('.StatusBar > .StatusBarItemsRight')
  const createdItem = itemsRight.locator('.StatusBarItem[name="test.keeps-root"]')
  await expect(itemsRight).toHaveCount(0)

  // Appending the right group is a single Add patch, which must extend the
  // existing status bar rather than replace it.
  await StatusBar.createItemRight({
    ariaLabel: 'test.keeps-root',
    elements: [{ type: 'text', value: 'test.keeps-root' }],
    name: 'test.keeps-root',
    tooltip: 'test.keeps-root',
  })

  await expect(createdItem).toHaveCount(1)
  await expect(statusBar).toHaveCount(1)
  await expect(itemsLeft).toHaveCount(1)
}
