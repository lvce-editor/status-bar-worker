import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-leaves-sibling'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.sibling-a',
    elements: [{ type: 'text', value: 'A' }],
    name: 'test.sibling-a',
    tooltip: 'test.sibling-a',
  })
  await StatusBar.createItemRight({
    ariaLabel: 'test.sibling-b',
    elements: [{ type: 'text', value: 'B' }],
    name: 'test.sibling-b',
    tooltip: 'test.sibling-b',
  })
  await StatusBar.updateItemRight({
    ariaLabel: 'test.sibling-b',
    elements: [{ type: 'text', value: 'B2' }],
    name: 'test.sibling-b',
    tooltip: 'test.sibling-b',
  })
  const siblingA = Locator('.StatusBarItem[name="test.sibling-a"]')
  const siblingB = Locator('.StatusBarItem[name="test.sibling-b"]')
  await expect(siblingA).toHaveText('A')
  await expect(siblingB).toHaveText('B2')
}
