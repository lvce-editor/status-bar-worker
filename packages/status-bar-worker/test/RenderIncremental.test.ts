import { expect, test } from '@jest/globals'
import { ViewletCommand } from '@lvce-editor/constants'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { renderIncremental } from '../src/parts/RenderIncremental/RenderIncremental.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('renderIncremental patches changed status bar item text', () => {
  const oldState = {
    ...createDefaultState(),
    initial: false,
    statusBarItemsLeft: [
      {
        ariaLabel: 'main',
        command: '',
        elements: [{ type: StatusBarItemElementType.Text, value: 'main' }],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'git.showBranchPicker',
        providerId: '',
        tooltip: '',
      },
    ],
    uid: 1,
    visibleStatusBarItemsLeft: [
      {
        ariaLabel: 'main',
        command: '',
        elements: [{ type: StatusBarItemElementType.Text, value: 'main' }],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'git.showBranchPicker',
        providerId: '',
        tooltip: '',
      },
    ],
  }
  const newState = {
    ...oldState,
    statusBarItemsLeft: [
      {
        ariaLabel: 'feature',
        command: '',
        elements: [{ type: StatusBarItemElementType.Text, value: 'feature' }],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'git.showBranchPicker',
        providerId: '',
        tooltip: '',
      },
    ],
    visibleStatusBarItemsLeft: [
      {
        ariaLabel: 'feature',
        command: '',
        elements: [{ type: StatusBarItemElementType.Text, value: 'feature' }],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'git.showBranchPicker',
        providerId: '',
        tooltip: '',
      },
    ],
  }

  const result = renderIncremental(oldState, newState)

  expect(result[0]).toBe(ViewletCommand.SetPatches)
  expect(result[1]).toBe(1)
  expect(result[2]).toContainEqual(
    expect.objectContaining({
      value: 'feature',
    }),
  )
})

test('renderIncremental initially creates the DOM', () => {
  const oldState = createDefaultState()
  const newState = { ...oldState, initial: false, uid: 4 }
  expect(renderIncremental(oldState, newState)[0]).toBe(ViewletCommand.SetDom2)
})

test('renderIncremental returns no patches for the same visible items', () => {
  const state = { ...createDefaultState(), initial: false }
  expect(renderIncremental(state, state)).toEqual([])
})

test('renderIncremental fully renders a newly appended right group instead of sending a legacy Add', () => {
  const oldState = { ...createDefaultState(), initial: false, uid: 3 }
  const newState = {
    ...oldState,
    visibleStatusBarItemsRight: [
      {
        ariaLabel: 'Column',
        command: '',
        elements: [{ type: StatusBarItemElementType.Text, value: 'Col 1' }],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'cursor',
        providerId: '',
        tooltip: '',
      },
    ],
  }
  const result = renderIncremental(oldState, newState)
  expect(result[0]).toBe(ViewletCommand.SetDom2)
  expect(result[2]).toHaveProperty('0', expect.objectContaining({ className: 'StatusBar' }))
})

test.each([
  {
    nextElements: [{ type: StatusBarItemElementType.Icon, value: 'other' }],
    nextName: 'item',
    oldElements: [{ type: StatusBarItemElementType.Icon, value: 'old' }],
  },
  {
    nextElements: [{ type: StatusBarItemElementType.Icon, value: 'old' }],
    nextName: 'other-item',
    oldElements: [{ type: StatusBarItemElementType.Icon, value: 'old' }],
  },
  {
    nextElements: [
      { type: StatusBarItemElementType.Icon, value: 'icon' },
      { type: StatusBarItemElementType.Text, value: 'text' },
    ],
    nextName: 'item',
    oldElements: [
      { type: StatusBarItemElementType.Text, value: 'text' },
      { type: StatusBarItemElementType.Icon, value: 'icon' },
    ],
  },
  {
    nextElements: [
      { type: StatusBarItemElementType.Icon, value: 'one' },
      { type: StatusBarItemElementType.Icon, value: 'two' },
    ],
    nextName: 'item',
    oldElements: [{ type: StatusBarItemElementType.Text, value: 'text' }],
  },
])('renderIncremental fully renders structural or item identity changes %#', ({ nextElements, nextName, oldElements }) => {
  const oldState = {
    ...createDefaultState(),
    initial: false,
    visibleStatusBarItemsRight: [
      {
        ariaLabel: '',
        command: '',
        elements: oldElements,
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item',
        providerId: '',
        tooltip: '',
      },
    ],
  }
  const newState = {
    ...oldState,
    visibleStatusBarItemsRight: [
      {
        ariaLabel: '',
        command: '',
        elements: nextElements,
        enabled: true,
        extensionId: '',
        isError: false,
        name: nextName,
        providerId: '',
        tooltip: '',
      },
    ],
  }
  expect(renderIncremental(oldState, newState)[0]).toBe(ViewletCommand.SetDom2)
})
