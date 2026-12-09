import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-no-duplicates'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.no-duplicate',
    elements: [{ type: 'text', value: 'v0' }],
    name: 'test.no-duplicate',
    tooltip: 'test.no-duplicate',
  })
  for (const value of ['v1', 'v2', 'v3']) {
    await StatusBar.updateItemRight({
      ariaLabel: 'test.no-duplicate',
      elements: [{ type: 'text', value }],
      name: 'test.no-duplicate',
      tooltip: 'test.no-duplicate',
    })
  }
  const item = Locator('.StatusBarItem[name="test.no-duplicate"]')
  await expect(item).toHaveCount(1)
  await expect(item).toHaveText('v3')
}
