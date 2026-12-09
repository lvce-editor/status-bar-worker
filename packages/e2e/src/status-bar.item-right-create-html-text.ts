import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-html-text'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.html-text',
    elements: [{ type: 'text', value: '<b>not bold</b>' }],
    name: 'test.html-text',
    tooltip: 'test.html-text',
  })
  const item = Locator('.StatusBarItem[name="test.html-text"]')
  const bold = item.locator('b')
  // Text elements are inserted as text, so markup must not create child elements.
  await expect(item).toHaveText('<b>not bold</b>')
  await expect(bold).toHaveCount(0)
}
