import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-two-text-elements'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.two-text',
    elements: [
      { type: 'text', value: 'Part one' },
      { type: 'text', value: 'Part two' },
    ],
    name: 'test.two-text',
    tooltip: 'test.two-text',
  })
  const item = Locator('.StatusBarItem[name="test.two-text"]')
  const labels = item.locator('.StatusBarItemLabel')
  const first = labels.nth(0)
  const second = labels.nth(1)
  await expect(labels).toHaveCount(2)
  await expect(first).toHaveText('Part one')
  await expect(second).toHaveText('Part two')
}
