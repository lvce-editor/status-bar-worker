import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.item-right-update-progress-value'

export const test: Test = async ({ expect, Locator, StatusBar }) => {
  await StatusBar.createItemRight({
    ariaLabel: 'test.progress-update',
    elements: [{ ariaLabel: 'Downloading', max: 100, type: 'progress', value: 10 }],
    name: 'test.progress-update',
    tooltip: 'test.progress-update',
  })
  await StatusBar.updateItemRight({
    ariaLabel: 'test.progress-update',
    elements: [{ ariaLabel: 'Downloading', max: 100, type: 'progress', value: 80 }],
    name: 'test.progress-update',
    tooltip: 'test.progress-update',
  })
  const progress = Locator('.StatusBarItem[name="test.progress-update"] .StatusBarItemProgress')
  await expect(progress).toHaveCount(1)
  await expect(progress).toHaveAttribute('value', '80')
}
