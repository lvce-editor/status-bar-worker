import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-icon-to-text'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.icon-to-text',
    elements: [{ type: 'icon', value: 'StatusIcon' }],
    name: 'test.icon-to-text',
    tooltip: 'test.icon-to-text',
  })
  await StatusBar.updateItemRight({
    ariaLabel: 'test.icon-to-text',
    elements: [{ type: 'text', value: 'Done' }],
    name: 'test.icon-to-text',
    tooltip: 'test.icon-to-text',
  })
  const item = Locator('.StatusBarItem[name="test.icon-to-text"]')
  const icon = item.locator('.StatusIcon')
  const label = item.locator('.StatusBarItemLabel')
  await expect(icon).toHaveCount(0)
  await expect(label).toHaveText('Done')
}
