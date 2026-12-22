import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetStatusBarItemsVirtualDom from '../src/parts/GetStatusBarItemsVirtualDom/GetStatusBarItemsVirtualDom.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('getStatusBarItemsVirtualDom should return container div with empty array', () => {
  const result = GetStatusBarItemsVirtualDom.getStatusBarItemsVirtualDom([], 'test-class')
  expect(result).toStrictEqual([])
})

test('getStatusBarItemsVirtualDom should return container div with single item', () => {
  const items = [
    {
      ariaLabel: 'Test Item',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Test Item' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'test.item',
      providerId: '',
      tooltip: 'Test Tooltip',
    },
  ]
  const result = GetStatusBarItemsVirtualDom.getStatusBarItemsVirtualDom(items, 'test-class')
  expect(result.length).toBe(4)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: 'test-class',
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    ariaLabel: 'Test Item',
    childCount: 1,
    className: ClassNames.StatusBarItem,
    name: 'test.item',
    tabIndex: -1,
    title: 'Test Tooltip',
    type: VirtualDomElements.Button,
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

test('getStatusBarItemsVirtualDom should return container div with multiple items', () => {
  const items = [
    {
      ariaLabel: 'Item 1',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Item 1' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item1',
      providerId: '',
      tooltip: 'Tooltip 1',
    },
    {
      ariaLabel: 'Item 2',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Item 2' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'item2',
      providerId: '',
      tooltip: 'Tooltip 2',
    },
  ]
  const result = GetStatusBarItemsVirtualDom.getStatusBarItemsVirtualDom(items, 'test-class')
  expect(result.length).toBe(7)
  expect(result[0]).toStrictEqual({
    childCount: 2,
    className: 'test-class',
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    ariaLabel: 'Item 1',
    childCount: 1,
    className: ClassNames.StatusBarItem,
    name: 'item1',
    tabIndex: -1,
    title: 'Tooltip 1',
    type: VirtualDomElements.Button,
  })
  expect(result[2]).toStrictEqual({
    childCount: 1,
    className: 'StatusBarItemLabel',
    name: 'item1',
    type: VirtualDomElements.Span,
  })
  expect(result[3]).toStrictEqual({
    childCount: 0,
    text: 'Item 1',
    type: VirtualDomElements.Text,
  })
  expect(result[4]).toStrictEqual({
    ariaLabel: 'Item 2',
    childCount: 1,
    className: ClassNames.StatusBarItem,
    name: 'item2',
    tabIndex: -1,
    title: 'Tooltip 2',
    type: VirtualDomElements.Button,
  })
  expect(result[5]).toStrictEqual({
    childCount: 1,
    className: 'StatusBarItemLabel',
    name: 'item2',
    type: VirtualDomElements.Span,
  })
  expect(result[6]).toStrictEqual({
    childCount: 0,
    text: 'Item 2',
    type: VirtualDomElements.Text,
  })
})

test('getStatusBarItemsVirtualDom should use provided className', () => {
  const items = [
    {
      ariaLabel: 'Test Item',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Test Item' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'test.item',
      providerId: '',
      tooltip: 'Test Tooltip',
    },
  ]
  const result = GetStatusBarItemsVirtualDom.getStatusBarItemsVirtualDom(items, 'custom-class-name')
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: 'custom-class-name',
    type: VirtualDomElements.Div,
  })
})

test('getStatusBarItemsVirtualDom should handle items with all fields', () => {
  const items = [
    {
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
    },
  ]
  const result = GetStatusBarItemsVirtualDom.getStatusBarItemsVirtualDom(items, 'test-class')
  expect(result.length).toBe(5)
  expect(result[0]).toStrictEqual({
    childCount: 1,
    className: 'test-class',
    type: VirtualDomElements.Div,
  })
  expect(result[1]).toStrictEqual({
    ariaLabel: 'Test Item',
    childCount: 2,
    className: ClassNames.StatusBarItem,
    name: 'test.item',
    tabIndex: -1,
    title: 'Test Tooltip',
    type: VirtualDomElements.Button,
  })
  expect(result[2]).toStrictEqual({
    childCount: 0,
    className: 'MaskIcon StatusBarIcon test-icon',
    name: 'test.item',
    type: VirtualDomElements.Div,
  })
  expect(result[3]).toStrictEqual({
    childCount: 1,
    className: 'StatusBarItemLabel',
    name: 'test.item',
    type: VirtualDomElements.Span,
  })
  expect(result[4]).toStrictEqual({
    childCount: 0,
    text: 'Test Item',
    type: VirtualDomElements.Text,
  })
})
