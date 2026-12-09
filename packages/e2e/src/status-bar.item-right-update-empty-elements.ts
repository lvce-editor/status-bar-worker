import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-empty-elements'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.empty-elements',
    elements: [{ type: 'text', value: 'Visible before' }],
    name: 'test.empty-elements',
    tooltip: 'test.empty-elements',
  })
  await StatusBar.updateItemRight({
    ariaLabel: 'test.empty-elements',
    elements: [],
    name: 'test.empty-elements',
    tooltip: 'test.empty-elements',
  })
  const item = Locator('.StatusBarItem[name="test.empty-elements"]')
  const label = item.locator('.StatusBarItemLabel')
  await expect(item).toBeVisible()
  await expect(label).toHaveCount(0)
  await expect(item).toHaveText('')
}
