import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-shrinks-elements'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.shrink',
    elements: [
      { type: 'text', value: 'Sync' },
      { type: 'icon', value: 'SyncIcon' },
    ],
    name: 'test.shrink',
    tooltip: 'test.shrink',
  })
  await StatusBar.updateItemRight({
    ariaLabel: 'test.shrink',
    elements: [{ type: 'text', value: 'Synced' }],
    name: 'test.shrink',
    tooltip: 'test.shrink',
  })
  const item = Locator('.StatusBarItem[name="test.shrink"]')
  const syncIcon = item.locator('.SyncIcon')
  await expect(item).toHaveText('Synced')
  // The removed icon element must not linger in the DOM.
  await expect(syncIcon).toHaveCount(0)
}
