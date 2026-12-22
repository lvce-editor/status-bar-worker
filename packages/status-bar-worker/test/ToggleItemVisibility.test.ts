import { expect, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as ToggleItemVisibility from '../src/parts/ToggleItemVisibility/ToggleItemVisibility.ts'

const createItem = (name: string, text = ''): StatusBarItem => ({
  ariaLabel: name,
  command: '',
  elements: text ? [{ type: StatusBarItemElementType.Text, value: text }] : [],
  enabled: true,
  extensionId: '',
  isError: false,
  name,
  providerId: '',
  tooltip: name,
})

const setTextMeasurement = (): void => {
  TextMeasurementWorker.set(
    createMockRpc({
      commandMap: {
        'TextMeasurement.measureTextWidths': async (texts: readonly string[]) => texts.map((text) => text.length * 10),
      },
    }),
  )
}

test('toggleItemVisibility hides a visible item and removes it from the visible items', async () => {
  setTextMeasurement()
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: [createItem('a', 'aa'), createItem('b', 'bb')],
    statusBarItemsRight: [createItem('c', 'cc')],
    width: 1024,
  }
  const result = await ToggleItemVisibility.toggleItemVisibility(state, 'a')
  expect(result.hiddenItemNames).toStrictEqual(['a'])
  expect(result.visibleStatusBarItemsLeft.map((item) => item.name)).toStrictEqual(['b'])
  expect(result.visibleStatusBarItemsRight.map((item) => item.name)).toStrictEqual(['c'])
})

test('toggleItemVisibility shows a hidden item again', async () => {
  setTextMeasurement()
  const state = {
    ...createDefaultState(),
    hiddenItemNames: ['a', 'x'],
    statusBarItemsLeft: [createItem('a', 'aa'), createItem('b', 'bb')],
    width: 1024,
  }
  const result = await ToggleItemVisibility.toggleItemVisibility(state, 'a')
  expect(result.hiddenItemNames).toStrictEqual(['x'])
  expect(result.visibleStatusBarItemsLeft.map((item) => item.name)).toStrictEqual(['a', 'b'])
})

test('toggleItemVisibility ignores unknown item names', async () => {
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: [createItem('a', 'aa')],
  }
  const result = await ToggleItemVisibility.toggleItemVisibility(state, 'missing')
  expect(result).toBe(state)
})
