import { expect, test } from '@jest/globals'
import type { UiStatusBarItem } from '../src/parts/UiStatusBarItem/UiStatusBarItem.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as ToStatusBarItem from '../src/parts/ToStatusBarItem/ToStatusBarItem.ts'
import * as ToUiStatusBarItem from '../src/parts/ToUiStatusBarItem/ToUiStatusBarItem.ts'
import * as ToUiStatusBarItems from '../src/parts/ToUiStatusBarItems/ToUiStatusBarItems.ts'

test('toStatusBarItem should include icon and text elements', () => {
  const uiStatusBarItem: UiStatusBarItem = {
    ariaLabel: '',
    command: 'test.command',
    extensionId: 'extension.git',
    icon: 'TestIcon',
    name: 'test',
    providerId: 'git.checkout',
    text: 'Test',
    tooltip: 'Test tooltip',
  }

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result).toStrictEqual({
    ariaLabel: 'Test',
    command: 'test.command',
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'TestIcon' },
      { type: StatusBarItemElementType.Text, value: 'Test' },
    ],
    enabled: true,
    extensionId: 'extension.git',
    isError: false,
    name: 'test',
    providerId: 'git.checkout',
    tooltip: 'Test tooltip',
  })
})

test('toStatusBarItem should use fallback text element and aria label', () => {
  const uiStatusBarItem: UiStatusBarItem = {
    ariaLabel: '',
    command: '',
    icon: '',
    name: 'test',
    text: '',
    tooltip: 'Test tooltip',
  }

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result).toStrictEqual({
    ariaLabel: 'Test tooltip',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: '' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test',
    providerId: '',
    tooltip: 'Test tooltip',
  })
})

test('toStatusBarItem should use text as tooltip when tooltip is empty', () => {
  const uiStatusBarItem: UiStatusBarItem = {
    ariaLabel: '',
    command: '',
    icon: '',
    name: 'test',
    text: 'Test',
    tooltip: '',
  }

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result.tooltip).toBe('Test')
})

test('toStatusBarItem should use name as tooltip when tooltip and text are empty', () => {
  const uiStatusBarItem: UiStatusBarItem = {
    ariaLabel: '',
    command: '',
    icon: '',
    name: 'test',
    text: '',
    tooltip: '',
  }

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result.tooltip).toBe('test')
})

test('toUiStatusBarItem should normalize branch icon', () => {
  const result = ToUiStatusBarItem.toUiStatusBarItem({
    ariaLabel: 'Current branch is main',
    command: 'test.command',
    extensionId: 'extension.git',
    icon: 'branch',
    id: 'test',
    providerId: 'git.checkout',
    text: 'Test',
    tooltip: 'Test tooltip',
  })

  expect(result).toStrictEqual({
    ariaLabel: 'Current branch is main',
    command: 'test.command',
    extensionId: 'extension.git',
    icon: 'MaskIconSourceControl',
    name: 'test',
    providerId: 'git.checkout',
    text: 'Test',
    tooltip: 'Test tooltip',
  })
})

test('toUiStatusBarItem should use onClick as the command', () => {
  const result = ToUiStatusBarItem.toUiStatusBarItem({
    id: 'test-item',
    onClick: 'test.command',
    text: 'Test',
  })

  expect(result.command).toBe('test.command')
})

test('toUiStatusBarItem should allow the command to be omitted', () => {
  const result = ToUiStatusBarItem.toUiStatusBarItem({
    id: 'test-item',
    text: 'Test',
  })

  expect(result.command).toBe('')
})

test('toStatusBarItem should prefer the extension aria label', () => {
  const uiStatusBarItem = ToUiStatusBarItem.toUiStatusBarItem({
    ariaLabel: 'workspace (Git) - Pull 2 commits from origin/main',
    icon: 'MaskIconSync',
    id: 'git.sync',
    text: '2↓ 0↑',
  })

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result.ariaLabel).toBe('workspace (Git) - Pull 2 commits from origin/main')
})

test('toStatusBarItem should render the normalized branch mask icon class', () => {
  const uiStatusBarItem = ToUiStatusBarItem.toUiStatusBarItem({
    icon: 'branch',
    id: 'git.checkout',
    text: 'main',
  })

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result.elements).toStrictEqual([
    { type: StatusBarItemElementType.Icon, value: 'MaskIconSourceControl' },
    { type: StatusBarItemElementType.Text, value: 'main' },
  ])
})

test('toStatusBarItem should preserve the spinning state on the icon element', () => {
  const uiStatusBarItem = ToUiStatusBarItem.toUiStatusBarItem({
    icon: 'MaskIconSync',
    id: 'git.sync',
    spinning: true,
  })

  const result = ToStatusBarItem.toStatusBarItem(uiStatusBarItem)

  expect(result.elements).toStrictEqual([{ spinning: true, type: StatusBarItemElementType.Icon, value: 'MaskIconSync' }])
})

test('toUiStatusBarItems should return empty array for missing items', () => {
  expect(ToUiStatusBarItems.toUiStatusBarItems(null)).toStrictEqual([])
  expect(ToUiStatusBarItems.toUiStatusBarItems(undefined)).toStrictEqual([])
})
