import { expect, test } from '@jest/globals'
import * as ParseStatusBarItem from '../src/parts/ParseStatusBarItem/ParseStatusBarItem.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('parseStatusBarItem should convert string element types to numeric types', () => {
  const result = ParseStatusBarItem.parseStatusBarItem({
    ariaLabel: 'Test',
    elements: [
      { spinning: true, type: 'icon', value: 'Icon' },
      { type: 'text', value: 'Text' },
      { ariaLabel: 'Progress', max: 1, type: 'progress', value: 0.5 },
    ],
    name: 'test.item',
    tooltip: 'Tooltip',
  })
  expect(result.elements).toStrictEqual([
    { spinning: true, type: StatusBarItemElementType.Icon, value: 'Icon' },
    { type: StatusBarItemElementType.Text, value: 'Text' },
    { ariaLabel: 'Progress', max: 1, type: StatusBarItemElementType.Progress, value: 0.5 },
  ])
  expect(result.name).toBe('test.item')
  expect(result.tooltip).toBe('Tooltip')
})

test('parseStatusBarItem should drop elements with unknown types', () => {
  const result = ParseStatusBarItem.parseStatusBarItem({
    ariaLabel: 'Test',
    elements: [{ type: 'unknown' } as unknown as { type: 'text'; value: string }],
    name: 'test.item',
    tooltip: 'Tooltip',
  })
  expect(result.elements).toStrictEqual([])
})
