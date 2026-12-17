import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-icon'

export const test: Test = async ({ Command, expect, Locator }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.icon',
    elements: [{ type: 'icon', value: 'TestIcon' }],
    name: 'test.icon',
    tooltip: 'test.icon',
  })

  const icon = Locator('.StatusBarItem[name="test.icon"] .TestIcon')
  await expect(icon).toBeVisible()
  await expect(icon).toHaveAttribute('class', 'MaskIcon StatusBarIcon TestIcon')
}
