import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-two-icons'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.two-icons',
    elements: [
      { type: 'icon', value: 'IconAlpha' },
      { type: 'icon', value: 'IconBeta' },
    ],
    name: 'test.two-icons',
    tooltip: 'test.two-icons',
  })
  const item = Locator('.StatusBarItem[name="test.two-icons"]')
  const icons = item.locator('.StatusBarIcon')
  const alpha = item.locator('.IconAlpha')
  const beta = item.locator('.IconBeta')
  await expect(icons).toHaveCount(2)
  await expect(alpha).toBeVisible()
  await expect(beta).toBeVisible()
}
