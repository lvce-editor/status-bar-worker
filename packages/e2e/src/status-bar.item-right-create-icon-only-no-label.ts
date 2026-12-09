import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-icon-only-no-label'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.icon-only',
    elements: [{ type: 'icon', value: 'IconOnly' }],
    name: 'test.icon-only',
    tooltip: 'test.icon-only',
  })
  const item = Locator('.StatusBarItem[name="test.icon-only"]')
  const icon = item.locator('.IconOnly')
  const label = item.locator('.StatusBarItemLabel')
  await expect(icon).toBeVisible()
  await expect(label).toHaveCount(0)
}
