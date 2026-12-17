import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-tooltip'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.update-tooltip',
    elements: [{ type: 'text', value: 'test.update-tooltip' }],
    name: 'test.update-tooltip',
    tooltip: 'Initial tooltip',
  })
  await StatusBar.updateItemRight({
    ariaLabel: 'test.update-tooltip',
    elements: [{ type: 'text', value: 'test.update-tooltip' }],
    name: 'test.update-tooltip',
    tooltip: 'Updated tooltip',
  })

  const item = Locator('.StatusBarItem[name="test.update-tooltip"]')
  await expect(item).toHaveAttribute('title', 'Updated tooltip')
}
