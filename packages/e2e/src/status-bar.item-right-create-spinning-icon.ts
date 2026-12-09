import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-spinning-icon'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.spinning-icon',
    elements: [{ spinning: true, type: 'icon', value: 'SpinningIcon' }],
    name: 'test.spinning-icon',
    tooltip: 'test.spinning-icon',
  })
  const icon = Locator('.StatusBarItem[name="test.spinning-icon"] .SpinningIcon')
  await expect(icon).toBeVisible()
  await expect(icon).toHaveAttribute('class', 'MaskIcon StatusBarIcon SpinningIcon Spinning')
}
