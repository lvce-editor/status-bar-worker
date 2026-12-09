import { expect, test } from '@jest/globals'
import { ViewletCommand } from '@lvce-editor/constants'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as RenderItems from '../src/parts/RenderItems/RenderItems.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('renderItems should return SetDom2 command with uid and empty dom when no items', () => {
  const oldState: StatusBarState = createDefaultState()
  const newState: StatusBarState = { ...createDefaultState(), initial: false, uid: 1 }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[1]).toBe(1)
  expect(Array.isArray(result[2])).toBe(true)
  expect(result[2].length).toBeGreaterThan(0)
})

test('renderItems should return SetDom2 command with items in left side', () => {
  const oldState: StatusBarState = createDefaultState()
  const newState: StatusBarState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsLeft: [
      {
        ariaLabel: 'Item 1',
        command: 'command1',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon1' },
          { type: StatusBarItemElementType.Text, value: 'Item 1' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item1',
        providerId: '',
        tooltip: 'Tooltip 1',
      },
    ],
    uid: 2,
  }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[1]).toBe(2)
  expect(Array.isArray(result[2])).toBe(true)
  expect(result[2].length).toBeGreaterThan(0)
})

test('renderItems should return SetDom2 command with items in right side', () => {
  const oldState: StatusBarState = createDefaultState()
  const newState: StatusBarState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsRight: [
      {
        ariaLabel: 'Item 2',
        command: 'command2',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon2' },
          { type: StatusBarItemElementType.Text, value: 'Item 2' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item2',
        providerId: '',
        tooltip: 'Tooltip 2',
      },
    ],
    uid: 3,
  }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[1]).toBe(3)
  expect(Array.isArray(result[2])).toBe(true)
  expect(result[2].length).toBeGreaterThan(0)
})

test('renderItems should return SetDom2 command with items in both sides', () => {
  const oldState: StatusBarState = createDefaultState()
  const newState: StatusBarState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsLeft: [
      {
        ariaLabel: 'Item 1',
        command: 'command1',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon1' },
          { type: StatusBarItemElementType.Text, value: 'Item 1' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item1',
        providerId: '',
        tooltip: 'Tooltip 1',
      },
    ],
    statusBarItemsRight: [
      {
        ariaLabel: 'Item 2',
        command: 'command2',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon2' },
          { type: StatusBarItemElementType.Text, value: 'Item 2' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item2',
        providerId: '',
        tooltip: 'Tooltip 2',
      },
    ],
    uid: 4,
  }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[1]).toBe(4)
  expect(Array.isArray(result[2])).toBe(true)
  expect(result[2].length).toBeGreaterThan(0)
})

test('renderItems should use uid from newState', () => {
  const oldState: StatusBarState = { ...createDefaultState(), uid: 10 }
  const newState: StatusBarState = { ...createDefaultState(), initial: false, uid: 20 }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[1]).toBe(20)
})

test('renderItems should render an empty status bar root while content is initial', () => {
  const oldState: StatusBarState = createDefaultState()
  const newState: StatusBarState = { ...createDefaultState(), initial: true, uid: 20 }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[1]).toBe(20)
  expect(result[2].length).toBeGreaterThan(0)
})

test('renderItems should ignore oldState and only use newState', () => {
  const oldState: StatusBarState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsLeft: [
      {
        ariaLabel: 'Old Item',
        command: 'old-command',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'old-icon' },
          { type: StatusBarItemElementType.Text, value: 'Old Item' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'old-item',
        providerId: '',
        tooltip: 'Old Tooltip',
      },
    ],
    uid: 100,
  }
  const newState: StatusBarState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsLeft: [
      {
        ariaLabel: 'New Item',
        command: 'new-command',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'new-icon' },
          { type: StatusBarItemElementType.Text, value: 'New Item' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'new-item',
        providerId: '',
        tooltip: 'New Tooltip',
      },
    ],
    uid: 200,
  }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[1]).toBe(200)
  expect(result[2].length).toBeGreaterThan(0)
})

test('renderItems should handle multiple items', () => {
  const oldState: StatusBarState = createDefaultState()
  const newState: StatusBarState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsLeft: [
      {
        ariaLabel: 'Item 1',
        command: 'command1',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon1' },
          { type: StatusBarItemElementType.Text, value: 'Item 1' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item1',
        providerId: '',
        tooltip: 'Tooltip 1',
      },
      {
        ariaLabel: 'Item 2',
        command: 'command2',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon2' },
          { type: StatusBarItemElementType.Text, value: 'Item 2' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item2',
        providerId: '',
        tooltip: 'Tooltip 2',
      },
    ],
    statusBarItemsRight: [
      {
        ariaLabel: 'Item 3',
        command: 'command3',
        elements: [
          { type: StatusBarItemElementType.Icon, value: 'icon3' },
          { type: StatusBarItemElementType.Text, value: 'Item 3' },
        ],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item3',
        providerId: '',
        tooltip: 'Tooltip 3',
      },
    ],
    uid: 5,
  }

  const result = RenderItems.renderItems(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[1]).toBe(5)
  expect(Array.isArray(result[2])).toBe(true)
  expect(result[2].length).toBeGreaterThan(0)
})
