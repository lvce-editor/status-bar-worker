import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-indeterminate-progress'

export const test: Test = async ({ Command, expect, Locator }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.indeterminate',
    elements: [{ ariaLabel: 'Working', max: 100, type: 'progress' }],
    name: 'test.indeterminate',
    tooltip: 'test.indeterminate',
  })
  const progress = Locator('.StatusBarItem[name="test.indeterminate"] .StatusBarItemProgress')
  await expect(progress).toHaveCount(1)
  // Without a value the progress bar must not expose a fixed value.
  await expect(progress).toHaveAttribute('value', null)
}
