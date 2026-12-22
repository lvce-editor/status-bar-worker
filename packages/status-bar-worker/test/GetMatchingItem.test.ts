import { expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import * as GetMatchingItem from '../src/parts/GetMatchingItem/GetMatchingItem.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('getMatchingItem should return item from itemsLeft when found', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1',
    },
    {
      ariaLabel: 'Item 2',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item2',
      providerId: '',
      tooltip: 'Item 2',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = []

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result).toStrictEqual({
    ariaLabel: 'Item 1',
    command: '',
    elements: [],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Item 1',
  })
})

test('getMatchingItem should return item from itemsRight when not found in itemsLeft', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 2',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item2',
      providerId: '',
      tooltip: 'Item 2',
    },
  ]

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item2')

  expect(result).toStrictEqual({
    ariaLabel: 'Item 2',
    command: '',
    elements: [],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item2',
    providerId: '',
    tooltip: 'Item 2',
  })
})

test('getMatchingItem should return undefined when item not found in either list', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 2',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item2',
      providerId: '',
      tooltip: 'Item 2',
    },
  ]

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item3')

  expect(result).toBeUndefined()
})

test('getMatchingItem should return undefined when both lists are empty', () => {
  const itemsLeft: readonly StatusBarItem[] = []
  const itemsRight: readonly StatusBarItem[] = []

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result).toBeUndefined()
})

test('getMatchingItem should return first matching item from itemsLeft when multiple items with same name exist', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1 first',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1 first',
    },
    {
      ariaLabel: 'Item 1 second',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1 second',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = []

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result).toStrictEqual({
    ariaLabel: 'Item 1 first',
    command: '',
    elements: [],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Item 1 first',
  })
})

test('getMatchingItem should prefer itemsLeft over itemsRight when item exists in both', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1 from left',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1 from left',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1 from right',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1 from right',
    },
  ]

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result).toStrictEqual({
    ariaLabel: 'Item 1 from left',
    command: '',
    elements: [],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Item 1 from left',
  })
})

test('getMatchingItem should handle items with command property', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1',
      command: 'test.command',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = []

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result).toStrictEqual({
    ariaLabel: 'Item 1',
    command: 'test.command',
    elements: [],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'item1',
    providerId: '',
    tooltip: 'Item 1',
  })
})

test('getMatchingItem should handle items with complex elements array', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1',
      command: '',
      elements: [
        { type: StatusBarItemElementType.Icon, value: 'test-icon' },
        { type: StatusBarItemElementType.Text, value: 'Test Item' },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Item 1',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = []

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result?.name).toBe('item1')
  expect(result?.elements).toStrictEqual([
    { type: StatusBarItemElementType.Icon, value: 'test-icon' },
    { type: StatusBarItemElementType.Text, value: 'Test Item' },
  ])
})

test('getMatchingItem should be case sensitive when searching by name', () => {
  const itemsLeft: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Item 1',
      command: '',
      elements: [],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Item1',
      providerId: '',
      tooltip: 'Item 1',
    },
  ]
  const itemsRight: readonly StatusBarItem[] = []

  const result = GetMatchingItem.getMatchingItem(itemsLeft, itemsRight, 'item1')

  expect(result).toBeUndefined()
})
