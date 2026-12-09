import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-unicode-text'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  const value = 'Zürich 🚀 日本語'
  await StatusBar.createItemRight({
    ariaLabel: 'test.unicode-text',
    elements: [{ type: 'text', value }],
    name: 'test.unicode-text',
    tooltip: 'test.unicode-text',
  })
  const item = Locator('.StatusBarItem[name="test.unicode-text"]')
  await expect(item).toHaveText(value)
}
