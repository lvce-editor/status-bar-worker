import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleUpdateProgress } from '../src/parts/HandleUpdateProgress/HandleUpdateProgress.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('null progress removes the update item', () => {
  const state = handleUpdateProgress(createDefaultState(), 0.5)
  const { statusBarItemsLeft } = handleUpdateProgress(state, null)
  expect(statusBarItemsLeft).toStrictEqual([])
})

test('undefined progress renders an indeterminate update item with translated labels', () => {
  const { statusBarItemsLeft } = handleUpdateProgress(createDefaultState(), undefined)
  expect(statusBarItemsLeft).toHaveLength(1)
  const [item] = statusBarItemsLeft
  expect(item.ariaLabel).toBe('Update download progress')
  expect(item.tooltip).toBe('Update download progress')
  expect(item.elements).toStrictEqual([
    { type: StatusBarItemElementType.Text, value: 'Update' },
    { ariaLabel: 'Update download progress', max: 1, type: StatusBarItemElementType.Progress },
  ])
})

test('numeric progress is rounded to a percentage and clamped to the 0 to 1 range', () => {
  const cases: ReadonlyArray<readonly [number, number, string]> = [
    [0.2, 0.2, 'Update download progress 20%'],
    [0.455, 0.455, 'Update download progress 46%'],
    [1.7, 1, 'Update download progress 100%'],
    [-0.5, 0, 'Update download progress 0%'],
  ]
  for (const [progress, expectedValue, expectedLabel] of cases) {
    const [item] = handleUpdateProgress(createDefaultState(), progress).statusBarItemsLeft
    expect(item.ariaLabel).toBe(expectedLabel)
    expect(item.tooltip).toBe(expectedLabel)
    expect(item.elements[0]).toStrictEqual({ type: StatusBarItemElementType.Text, value: 'Update' })
    expect(item.elements[1]).toStrictEqual({
      ariaLabel: 'Update download progress',
      max: 1,
      type: StatusBarItemElementType.Progress,
      value: expectedValue,
    })
  }
})
