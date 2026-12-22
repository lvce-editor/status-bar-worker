import { expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as Diff from '../src/parts/Diff/Diff.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('diff should return empty array when states are equal', () => {
  const leftItems: readonly StatusBarItem[] = []
  const rightItems: readonly StatusBarItem[] = []
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: leftItems,
    statusBarItemsRight: rightItems,
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: leftItems,
    statusBarItemsRight: rightItems,
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([])
})

test('diff should return RenderIncremental when left items differ', () => {
  const item1: StatusBarItem = {
    ariaLabel: 'Test',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test',
    providerId: '',
    tooltip: 'Test tooltip',
  }
  const item2: StatusBarItem = {
    ariaLabel: 'Test 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test2',
    providerId: '',
    tooltip: 'Test tooltip 2',
  }
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item1],
    statusBarItemsRight: [],
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item2],
    statusBarItemsRight: [],
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([DiffType.RenderIncremental])
})

test('diff should return RenderIncremental when right items differ', () => {
  const item1: StatusBarItem = {
    ariaLabel: 'Test',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test',
    providerId: '',
    tooltip: 'Test tooltip',
  }
  const item2: StatusBarItem = {
    ariaLabel: 'Test 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test2',
    providerId: '',
    tooltip: 'Test tooltip 2',
  }
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [item1],
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [item2],
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([DiffType.RenderIncremental])
})

test('diff should return RenderIncremental when the available width changes', () => {
  const oldState = { ...createDefaultState(), width: 100 }
  const newState = { ...oldState, width: 101 }
  expect(Diff.diff(oldState, newState)).toStrictEqual([DiffType.RenderIncremental])
})

test('diff should return RenderIncremental when both left and right items differ', () => {
  const item1: StatusBarItem = {
    ariaLabel: 'Test',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test',
    providerId: '',
    tooltip: 'Test tooltip',
  }
  const item2: StatusBarItem = {
    ariaLabel: 'Test 2',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test 2' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test2',
    providerId: '',
    tooltip: 'Test tooltip 2',
  }
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item1],
    statusBarItemsRight: [item1],
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item2],
    statusBarItemsRight: [item2],
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([DiffType.RenderIncremental])
})

test('diff should return RenderIncremental when left array length differs', () => {
  const item1: StatusBarItem = {
    ariaLabel: 'Test',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test',
    providerId: '',
    tooltip: 'Test tooltip',
  }
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [item1],
    statusBarItemsRight: [],
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [],
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([DiffType.RenderIncremental])
})

test('diff should return RenderIncremental when right array length differs', () => {
  const item1: StatusBarItem = {
    ariaLabel: 'Test',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test',
    providerId: '',
    tooltip: 'Test tooltip',
  }
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [item1],
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [],
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([DiffType.RenderIncremental])
})

test('diff should ignore uid when comparing', () => {
  const leftItems: readonly StatusBarItem[] = []
  const rightItems: readonly StatusBarItem[] = []
  const oldState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: leftItems,
    statusBarItemsRight: rightItems,
    uid: 1,
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: leftItems,
    statusBarItemsRight: rightItems,
    uid: 2,
  }
  const result = Diff.diff(oldState, newState)
  expect(result).toStrictEqual([])
})
