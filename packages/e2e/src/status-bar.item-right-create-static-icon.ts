import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-static-icon'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.static-icon',
    elements: [{ type: 'icon', value: 'StaticIcon' }],
    name: 'test.static-icon',
    tooltip: 'test.static-icon',
  })
  const icon = Locator('.StatusBarItem[name="test.static-icon"] .StaticIcon')
  await expect(icon).toBeVisible()
  // Only spinning icons receive the Spinning class.
  await expect(icon).toHaveAttribute('class', 'MaskIcon StatusBarIcon StaticIcon')
}
