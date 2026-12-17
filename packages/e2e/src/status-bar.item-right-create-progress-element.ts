import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-create-progress-element'

export const test: Test = async ({ Command, expect, Locator }) => {
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright does not type this fixture call
  await Command.execute('StatusBar.itemRightCreate', {
    ariaLabel: 'test.progress',
    elements: [{ ariaLabel: 'Indexing', max: 100, type: 'progress', value: 40 }],
    name: 'test.progress',
    tooltip: 'test.progress',
  })
  const progress = Locator('.StatusBarItem[name="test.progress"] .StatusBarItemProgress')
  await expect(progress).toHaveCount(1)
  await expect(progress).toHaveAttribute('max', '100')
  await expect(progress).toHaveAttribute('value', '40')
  await expect(progress).toHaveAttribute('aria-label', 'Indexing')
}
