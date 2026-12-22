import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetStatusBarItemVirtualDom from '../src/parts/GetStatusBarItemVirtualDom/GetStatusBarItemVirtualDom.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('getStatusBarItemVirtualDom should return button with icon and text elements', () => {
  const statusBarItem = {
    ariaLabel: 'Test Item',
    command: 'test.command',
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'test-icon' },
      { type: StatusBarItemElementType.Text, value: 'Test Item' },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test.item',
    providerId: '',
    tooltip: 'Test Tooltip',
  }
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result.length).toBe(4)
  expect(result[0]).toStrictEqual({
    ariaLabel: 'Test Item',
    childCount: 2,
    className: ClassNames.StatusBarItem,
    name: 'test.item',
    tabIndex: -1,
    title: 'Test Tooltip',
    type: VirtualDomElements.Button,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    className: 'MaskIcon StatusBarIcon test-icon',
    name: 'test.item',
    type: VirtualDomElements.Div,
  })
  expect(result[2]).toStrictEqual({
    childCount: 1,
    className: 'StatusBarItemLabel',
    name: 'test.item',
    type: VirtualDomElements.Span,
  })
  expect(result[3]).toStrictEqual({
    childCount: 0,
    text: 'Test Item',
    type: VirtualDomElements.Text,
  })
})

test('getStatusBarItemVirtualDom should return button with text element', () => {
  const statusBarItem = {
    ariaLabel: 'Test Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test.item',
    providerId: '',
    tooltip: 'Test Tooltip',
  }
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result.length).toBe(3)
  expect(result[0]).toStrictEqual({
    ariaLabel: 'Test Item',
    childCount: 1,
    className: ClassNames.StatusBarItem,
    name: 'test.item',
    tabIndex: -1,
    title: 'Test Tooltip',
    type: VirtualDomElements.Button,
  })
  expect(result[1]).toStrictEqual({
    childCount: 1,
    className: 'StatusBarItemLabel',
    name: 'test.item',
    type: VirtualDomElements.Span,
  })
  expect(result[2]).toStrictEqual({
    childCount: 0,
    text: 'Test Item',
    type: VirtualDomElements.Text,
  })
})

test('getStatusBarItemVirtualDom should add Spinning class to a spinning icon', () => {
  const statusBarItem = {
    ariaLabel: 'Synchronizing Changes',
    command: '',
    elements: [{ spinning: true, type: StatusBarItemElementType.Icon, value: 'MaskIconSync' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'git.sync',
    providerId: '',
    tooltip: 'Synchronizing Changes',
  }

  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)

  expect(result[1]).toStrictEqual({
    childCount: 0,
    className: 'MaskIcon StatusBarIcon MaskIconSync Spinning',
    name: 'git.sync',
    type: VirtualDomElements.Div,
  })
})

test('getStatusBarItemVirtualDom should add the status bar icon class', () => {
  const statusBarItem = {
    ariaLabel: 'Synchronize Changes',
    command: '',
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'MaskIconSync' },
      { type: StatusBarItemElementType.Text, value: '1↓ 0↑' },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'git.sync',
    providerId: '',
    tooltip: 'Synchronize Changes',
  }

  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)

  expect(result[1].className).toBe('MaskIcon StatusBarIcon MaskIconSync')
})

test('getStatusBarItemVirtualDom should handle empty strings', () => {
  const statusBarItem = {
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
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result.length).toBe(3)
  expect(result[0]).toStrictEqual({
    ariaLabel: '',
    childCount: 1,
    className: ClassNames.StatusBarItem,
    name: '',
    tabIndex: -1,
    title: '',
    type: VirtualDomElements.Button,
  })
  expect(result[1]).toStrictEqual({
    childCount: 1,
    className: 'StatusBarItemLabel',
    name: '',
    type: VirtualDomElements.Span,
  })
  expect(result[2]).toStrictEqual({
    childCount: 0,
    text: '',
    type: VirtualDomElements.Text,
  })
})

test('getStatusBarItemVirtualDom should use tooltip as title', () => {
  const statusBarItem = {
    ariaLabel: 'Test Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test.item',
    providerId: '',
    tooltip: 'Custom Tooltip Text',
  }
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result[0].title).toBe('Custom Tooltip Text')
})

test('getStatusBarItemVirtualDom should use text for text node value', () => {
  const statusBarItem = {
    ariaLabel: 'Custom Text Value',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Custom Text Value' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test.item',
    providerId: '',
    tooltip: 'Test Tooltip',
  }
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result[2].text).toBe('Custom Text Value')
})

test('getStatusBarItemVirtualDom should have correct structure properties', () => {
  const statusBarItem = {
    ariaLabel: 'Test Item',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test.item',
    providerId: '',
    tooltip: 'Test Tooltip',
  }
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result[0].childCount).toBe(1)
  expect(result[0].className).toBe(ClassNames.StatusBarItem)
  expect(result[0].role).toBeUndefined()
  expect(result[0].tabIndex).toBe(-1)
  expect(result[0].type).toBe(VirtualDomElements.Button)
  expect(result[1].type).toBe(VirtualDomElements.Span)
  expect(result[2].type).toBe(VirtualDomElements.Text)
})

test('getStatusBarItemVirtualDom should include ariaLabel', () => {
  const statusBarItem = {
    ariaLabel: '5 Problems, 3 Warnings',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'Test Item' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'test.item',
    providerId: '',
    tooltip: 'Test Tooltip',
  }
  const result = GetStatusBarItemVirtualDom.getStatusBarItemVirtualDom(statusBarItem)
  expect(result[0].ariaLabel).toBe('5 Problems, 3 Warnings')
})
