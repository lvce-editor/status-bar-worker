import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-spinning-toggle'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.spin-toggle',
    elements: [{ spinning: true, type: 'icon', value: 'ToggleIcon' }],
    name: 'test.spin-toggle',
    tooltip: 'test.spin-toggle',
  })
  const item = Locator('.StatusBarItem[name="test.spin-toggle"]')
  const spinning = item.locator('.Spinning')
  const icon = item.locator('.ToggleIcon')
  await expect(spinning).toHaveCount(1)
  await StatusBar.updateItemRight({
    ariaLabel: 'test.spin-toggle',
    elements: [{ spinning: false, type: 'icon', value: 'ToggleIcon' }],
    name: 'test.spin-toggle',
    tooltip: 'test.spin-toggle',
  })
  await expect(icon).toBeVisible()
  await expect(spinning).toHaveCount(0)
}
