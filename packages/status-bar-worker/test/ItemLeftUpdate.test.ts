import { expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as ItemLeftUpdate from '../src/parts/ItemLeftUpdate/ItemLeftUpdate.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('should update existing item in left status bar', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 1 }
  const item1: StatusBarItem = {
    ariaLabel: 'Original Text',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Original Text' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Original Tooltip',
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
  const stateWithItems: StatusBarState = {
    ...state,
    statusBarItemsLeft: [item1, item2],
  }
  const updatedItem: StatusBarItem = {
    ariaLabel: 'Updated Text',
    command: '',
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'updated-icon' },
      { type: StatusBarItemElementType.Text, value: 'Updated Text' },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Updated Tooltip',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(stateWithItems, updatedItem)
  expect(result.statusBarItemsLeft).toHaveLength(2)
  expect(result.statusBarItemsLeft[0]).toStrictEqual(updatedItem)
  expect(result.statusBarItemsLeft[1]).toStrictEqual(item2)
  expect(result.uid).toBe(1)
  expect(result.statusBarItemsRight).toStrictEqual([])
})

test('should insert item at beginning when item does not exist', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 2 }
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
  const stateWithItems: StatusBarState = {
    ...state,
    statusBarItemsLeft: [item1],
  }
  const newItem: StatusBarItem = {
    ariaLabel: 'New Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'New Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'newItem',
    providerId: '',
    tooltip: 'New Tooltip',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(stateWithItems, newItem)
  expect(result.statusBarItemsLeft).toHaveLength(2)
  expect(result.statusBarItemsLeft[0]).toStrictEqual(newItem)
  expect(result.statusBarItemsLeft[1]).toStrictEqual(item1)
})

test('should update item in middle of array', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 3 }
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
  const item3: StatusBarItem = {
    ariaLabel: 'Item 3',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Item 3' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item3',
    providerId: '',
    tooltip: 'Tooltip 3',
  }
  const stateWithItems: StatusBarState = {
    ...state,
    statusBarItemsLeft: [item1, item2, item3],
  }
  const updatedItem: StatusBarItem = {
    ariaLabel: 'Updated Item 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Updated Item 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item2',
    providerId: '',
    tooltip: 'Updated Tooltip 2',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(stateWithItems, updatedItem)
  expect(result.statusBarItemsLeft).toHaveLength(3)
  expect(result.statusBarItemsLeft[0]).toStrictEqual(item1)
  expect(result.statusBarItemsLeft[1]).toStrictEqual(updatedItem)
  expect(result.statusBarItemsLeft[2]).toStrictEqual(item3)
})

test('should preserve right status bar items', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 4 }
  const leftItem: StatusBarItem = {
    ariaLabel: 'Left Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Left Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'leftItem',
    providerId: '',
    tooltip: 'Left Tooltip',
  }
  const rightItem: StatusBarItem = {
    ariaLabel: 'Right Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Right Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'rightItem',
    providerId: '',
    tooltip: 'Right Tooltip',
  }
  const stateWithItems: StatusBarState = {
    ...state,
    statusBarItemsLeft: [leftItem],
    statusBarItemsRight: [rightItem],
  }
  const updatedLeftItem: StatusBarItem = {
    ariaLabel: 'Updated Left Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Updated Left Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'leftItem',
    providerId: '',
    tooltip: 'Updated Left Tooltip',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(stateWithItems, updatedLeftItem)
  expect(result.statusBarItemsRight).toStrictEqual([rightItem])
  expect(result.statusBarItemsRight).toHaveLength(1)
})

test('should preserve uid', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 42 }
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
  const stateWithItems: StatusBarState = {
    ...state,
    statusBarItemsLeft: [item],
  }
  const updatedItem: StatusBarItem = {
    ariaLabel: 'Updated Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Updated Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item',
    providerId: '',
    tooltip: 'Updated Tooltip',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(stateWithItems, updatedItem)
  expect(result.uid).toBe(42)
})

test('should handle empty left items array', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 5 }
  const newItem: StatusBarItem = {
    ariaLabel: 'New Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'New Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'newItem',
    providerId: '',
    tooltip: 'New Tooltip',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(state, newItem)
  expect(result.statusBarItemsLeft).toHaveLength(1)
  expect(result.statusBarItemsLeft[0]).toStrictEqual(newItem)
})

test('should update item with all optional properties', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 6 }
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
  const stateWithItems: StatusBarState = {
    ...state,
    statusBarItemsLeft: [item],
  }
  const updatedItem: StatusBarItem = {
    ariaLabel: 'Updated Text',
    command: 'command-name',
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'icon-name' },
      { type: StatusBarItemElementType.Text, value: 'Updated Text' },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item',
    providerId: '',
    tooltip: 'Updated Tooltip',
  }
  const result = ItemLeftUpdate.itemLeftUpdate(stateWithItems, updatedItem)
  expect(result.statusBarItemsLeft[0]).toStrictEqual(updatedItem)
  expect(result.statusBarItemsLeft[0]?.elements.find((e) => e.type === StatusBarItemElementType.Icon)?.value).toBe('icon-name')
  expect(result.statusBarItemsLeft[0]?.command).toBe('command-name')
})
