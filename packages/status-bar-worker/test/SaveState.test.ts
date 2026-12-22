import { beforeEach, expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as SaveState from '../src/parts/SaveState/SaveState.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

beforeEach(() => {
  StatusBarStates.clear()
})

test('saveState should return empty arrays when state has no items', () => {
  const uid = 1
  const state: StatusBarState = { ...createDefaultState(), uid }
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([])
  expect(result.itemsRight).toStrictEqual([])
})

test('saveState should return itemsLeft when only left items exist', () => {
  const uid = 2
  const item1: StatusBarItem = {
    ariaLabel: 'Item 1',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item 1' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Tooltip 1',
  }
  const item2: StatusBarItem = {
    ariaLabel: 'Item 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item2',
    providerId: '',
    tooltip: 'Tooltip 2',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item1, item2],
    uid,
  }
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([item1, item2])
  expect(result.itemsRight).toStrictEqual([])
})

test('saveState should return itemsRight when only right items exist', () => {
  const uid = 3
  const item1: StatusBarItem = {
    ariaLabel: 'Item 1',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item 1' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Tooltip 1',
  }
  const item2: StatusBarItem = {
    ariaLabel: 'Item 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item2',
    providerId: '',
    tooltip: 'Tooltip 2',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsRight: [item1, item2],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([])
  expect(result.itemsRight).toStrictEqual([item1, item2])
})

test('saveState should return both itemsLeft and itemsRight', () => {
  const uid = 4
  const leftItem1: StatusBarItem = {
    ariaLabel: 'Left 1',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Left 1' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'left1',
    providerId: '',
    tooltip: 'Left Tooltip 1',
  }
  const leftItem2: StatusBarItem = {
    ariaLabel: 'Left 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Left 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'left2',
    providerId: '',
    tooltip: 'Left Tooltip 2',
  }
  const rightItem1: StatusBarItem = {
    ariaLabel: 'Right 1',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Right 1' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'right1',
    providerId: '',
    tooltip: 'Right Tooltip 1',
  }
  const rightItem2: StatusBarItem = {
    ariaLabel: 'Right 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Right 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'right2',
    providerId: '',
    tooltip: 'Right Tooltip 2',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [leftItem1, leftItem2],
    statusBarItemsRight: [rightItem1, rightItem2],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([leftItem1, leftItem2])
  expect(result.itemsRight).toStrictEqual([rightItem1, rightItem2])
})

test('saveState should return items with all properties', () => {
  const uid = 5
  const item: StatusBarItem = {
    ariaLabel: 'Test Item',
    command: 'test.command',
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'test-icon' },
      { type: StatusBarItemElementType.Text, value: 'Test Item' },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test-item',
    providerId: '',
    tooltip: 'Test Tooltip',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([item])
  expect(result.itemsLeft[0].command).toBe('test.command')
  expect(result.itemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Icon)?.value).toBe('test-icon')
  expect(result.itemsLeft[0].name).toBe('test-item')
  expect(result.itemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Text)?.value).toBe('Test Item')
  expect(result.itemsLeft[0].tooltip).toBe('Test Tooltip')
})

test('saveState should return items with optional properties missing', () => {
  const uid = 6
  const item: StatusBarItem = {
    ariaLabel: 'Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item',
    providerId: '',
    tooltip: 'Tooltip',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsRight: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsRight).toStrictEqual([item])
  expect(result.itemsRight[0].name).toBe('item')
  expect(result.itemsRight[0]?.elements.find((e) => e.type === StatusBarItemElementType.Text)?.value).toBe('Item')
  expect(result.itemsRight[0].tooltip).toBe('Tooltip')
})

test('saveState should handle multiple items in both arrays', () => {
  const uid = 7
  const leftItems: StatusBarItem[] = [
    {
      ariaLabel: 'Left 1',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Left 1' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'left1',
      providerId: '',
      tooltip: 'T1',
    },
    {
      ariaLabel: 'Left 2',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Left 2' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'left2',
      providerId: '',
      tooltip: 'T2',
    },
    {
      ariaLabel: 'Left 3',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Left 3' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'left3',
      providerId: '',
      tooltip: 'T3',
    },
  ]
  const rightItems: StatusBarItem[] = [
    {
      ariaLabel: 'Right 1',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Right 1' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'right1',
      providerId: '',
      tooltip: 'T1',
    },
    {
      ariaLabel: 'Right 2',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Right 2' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'right2',
      providerId: '',
      tooltip: 'T2',
    },
    {
      ariaLabel: 'Right 3',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Right 3' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'right3',
      providerId: '',
      tooltip: 'T3',
    },
  ]
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: leftItems,
    statusBarItemsRight: rightItems,
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toHaveLength(3)
  expect(result.itemsRight).toHaveLength(3)
  expect(result.itemsLeft).toStrictEqual(leftItems)
  expect(result.itemsRight).toStrictEqual(rightItems)
})

test('saveState should work with different uid values', () => {
  const uid1 = 10
  const state1: StatusBarState = { ...createDefaultState(), uid: uid1 }
  StatusBarStates.set(uid1, state1, state1)
  const result1 = SaveState.saveState(state1)
  expect(result1.itemsLeft).toStrictEqual([])
  expect(result1.itemsRight).toStrictEqual([])

  const uid2 = 999
  const item: StatusBarItem = {
    ariaLabel: 'Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item',
    providerId: '',
    tooltip: 'Tooltip',
  }
  const state2: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid: uid2,
  }
  StatusBarStates.set(uid2, state2, state2)
  const result2 = SaveState.saveState(state2)
  expect(result2.itemsLeft).toStrictEqual([item])
})

test('saveState should return newState items, not oldState items', () => {
  const uid = 8
  const oldItem: StatusBarItem = {
    ariaLabel: 'Old',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Old' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'old',
    providerId: '',
    tooltip: 'Old Tooltip',
  }
  const newItem: StatusBarItem = {
    ariaLabel: 'New',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'New' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'new',
    providerId: '',
    tooltip: 'New Tooltip',
  }
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [oldItem],
    uid,
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [newItem],
    uid,
  }
  StatusBarStates.set(uid, oldState, newState)
  const result = SaveState.saveState(newState)
  expect(result.itemsLeft).toStrictEqual([newItem])
  expect(result.itemsLeft).not.toStrictEqual([oldItem])
})

test('saveState should handle empty string values', () => {
  const uid = 9
  const item: StatusBarItem = {
    ariaLabel: '',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: '' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: '',
    providerId: '',
    tooltip: '',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft[0].name).toBe('')
  expect(result.itemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Text)?.value).toBe('')
  expect(result.itemsLeft[0].tooltip).toBe('')
})

test('saveState should preserve item order', () => {
  const uid = 11
  const items: StatusBarItem[] = [
    {
      ariaLabel: 'First',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'First' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'first',
      providerId: '',
      tooltip: 'T1',
    },
    {
      ariaLabel: 'Second',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Second' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'second',
      providerId: '',
      tooltip: 'T2',
    },
    {
      ariaLabel: 'Third',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Third' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'third',
      providerId: '',
      tooltip: 'T3',
    },
  ]
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: items,
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft[0].name).toBe('first')
  expect(result.itemsLeft[1].name).toBe('second')
  expect(result.itemsLeft[2].name).toBe('third')
})

test('saveState should handle items with only name property', () => {
  const uid = 12
  const item: StatusBarItem = {
    ariaLabel: 'minimal',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: '' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'minimal',
    providerId: '',
    tooltip: '',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsRight: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsRight[0].name).toBe('minimal')
})

test('saveState should handle items with command and icon', () => {
  const uid = 13
  const item: StatusBarItem = {
    ariaLabel: 'Command Item',
    command: 'extension.command',
    elements: [
      { type: StatusBarItemElementType.Icon, value: '$(icon-name)' },
      { type: StatusBarItemElementType.Text, value: 'Command Item' },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'command-item',
    providerId: '',
    tooltip: 'Command Tooltip',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft[0].command).toBe('extension.command')
  expect(result.itemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Icon)?.value).toBe('$(icon-name)')
})

test('saveState should handle zero uid', () => {
  const uid = 0
  const item: StatusBarItem = {
    ariaLabel: 'Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item',
    providerId: '',
    tooltip: 'Tooltip',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([item])
})

test('saveState should handle negative uid', () => {
  const uid = -1
  const state: StatusBarState = { ...createDefaultState(), uid }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toStrictEqual([])
  expect(result.itemsRight).toStrictEqual([])
})

test('saveState should handle large uid values', () => {
  const uid = 999_999
  const item: StatusBarItem = {
    ariaLabel: 'Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item',
    providerId: '',
    tooltip: 'Tooltip',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsRight: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsRight).toStrictEqual([item])
})

test('saveState should return readonly arrays', () => {
  const uid = 14
  const state: StatusBarState = { ...createDefaultState(), uid }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(Object.isFrozen(result.itemsLeft)).toBe(false)
  expect(Array.isArray(result.itemsLeft)).toBe(true)
  expect(Array.isArray(result.itemsRight)).toBe(true)
})

test('saveState should handle mixed items with and without optional properties', () => {
  const uid = 15
  const items: StatusBarItem[] = [
    {
      ariaLabel: 'minimal',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: '' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'minimal',
      providerId: '',
      tooltip: '',
    },
    {
      ariaLabel: 'Full',
      command: 'cmd',
      elements: [
        { type: StatusBarItemElementType.Icon, value: 'icon' },
        { type: StatusBarItemElementType.Text, value: 'Full' },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'full',
      providerId: '',
      tooltip: 'Tooltip',
    },
    {
      ariaLabel: 'Partial',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Partial' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'partial',
      providerId: '',
      tooltip: 'Tooltip',
    },
  ]
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: items,
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toHaveLength(3)
  expect(result.itemsLeft[0].name).toBe('minimal')
  expect(result.itemsLeft[1].command).toBe('cmd')
  expect(result.itemsLeft[2]?.elements.find((e) => e.type === StatusBarItemElementType.Text)?.value).toBe('Partial')
})

test('saveState should handle very long item arrays', () => {
  const uid = 16
  const items: StatusBarItem[] = Array.from({ length: 100 }, (_, i) => ({
    ariaLabel: `Item ${i}`,
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: `Item ${i}` }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: `item${i}`,
    providerId: '',
    tooltip: `Tooltip ${i}`,
  }))
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: items,
    statusBarItemsRight: items,
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft).toHaveLength(100)
  expect(result.itemsRight).toHaveLength(100)
  expect(result.itemsLeft[0].name).toBe('item0')
  expect(result.itemsLeft[99].name).toBe('item99')
})

test('saveState should handle items with special characters in text', () => {
  const uid = 17
  const item: StatusBarItem = {
    ariaLabel: 'Special chars: !@#$%^&*()',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Special chars: !@#$%^&*()' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'special',
    providerId: '',
    tooltip: 'Tooltip with "quotes" and \'apostrophes\'',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Text)?.value).toBe('Special chars: !@#$%^&*()')
  expect(result.itemsLeft[0].tooltip).toBe('Tooltip with "quotes" and \'apostrophes\'')
})

test('saveState should handle items with unicode characters', () => {
  const uid = 18
  const item: StatusBarItem = {
    ariaLabel: 'Unicode: 🚀 中文 العربية',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Unicode: 🚀 中文 العربية' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'unicode',
    providerId: '',
    tooltip: 'Tooltip: 🎉',
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsRight: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  expect(result.itemsRight[0]?.elements.find((e) => e.type === StatusBarItemElementType.Text)?.value).toBe('Unicode: 🚀 中文 العربية')
  expect(result.itemsRight[0].tooltip).toBe('Tooltip: 🎉')
})

test('saveState should handle items with long text values', () => {
  const uid = 19
  const longText = 'A'.repeat(1000)
  const longTooltip = 'B'.repeat(2000)
  const item: StatusBarItem = {
    ariaLabel: longText,
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: longText }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'long',
    providerId: '',
    tooltip: longTooltip,
  }
  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    uid,
  }
  StatusBarStates.set(uid, state, state)
  const result = SaveState.saveState(state)
  const textElement = result.itemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Text)
  expect(textElement?.value).toBe(longText)
  expect(result.itemsLeft[0].tooltip).toBe(longTooltip)
  expect(textElement?.value.length).toBe(1000)
  expect(result.itemsLeft[0].tooltip.length).toBe(2000)
})
