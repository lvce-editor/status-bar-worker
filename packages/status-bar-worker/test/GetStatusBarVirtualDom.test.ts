import { expect, test } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import * as GetStatusBarVirtualDom from '../src/parts/GetStatusBarVirtualDom/GetStatusBarVirtualDom.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('getStatusBarVirtualDom should render an empty left container when both arrays are empty', () => {
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom([], [])
  expect(result[0]).toMatchObject({
    childCount: 1,
    className: 'StatusBar',
    onContextMenu: DomEventListenerFunctions.HandleContextMenu,
    type: 4,
  })
  expect(result[1]).toStrictEqual({
    childCount: 0,
    className: ClassNames.StatusBarItemsLeft,
    type: VirtualDomElements.Div,
  })
})

test('getStatusBarVirtualDom should return items for left when only left has items', () => {
  const leftItems: readonly StatusBarItem[] = [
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
  ]
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom(leftItems, [])
  expect(result.length).toBeGreaterThan(0)
  const leftDiv = result.find((node) => node.className === ClassNames.StatusBarItemsLeft)
  expect(leftDiv).toBeDefined()
  expect(leftDiv).toMatchObject({
    className: ClassNames.StatusBarItemsLeft,
    type: VirtualDomElements.Div,
  })
})

test('getStatusBarVirtualDom should return items for right when only right has items', () => {
  const rightItems: readonly StatusBarItem[] = [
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
  ]
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom([], rightItems)
  expect(result[0].childCount).toBe(2)
  const leftDiv = result.find((node) => node.className === ClassNames.StatusBarItemsLeft)
  const rightDiv = result.find((node) => node.className === ClassNames.StatusBarItemsRight)
  expect(leftDiv).toStrictEqual({
    childCount: 0,
    className: ClassNames.StatusBarItemsLeft,
    type: VirtualDomElements.Div,
  })
  expect(rightDiv).toBeDefined()
  expect(rightDiv).toMatchObject({
    className: ClassNames.StatusBarItemsRight,
    type: VirtualDomElements.Div,
  })
})

test('getStatusBarVirtualDom should return items for both when both have items', () => {
  const leftItems: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Left Item',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Left Item' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'leftItem',
      providerId: '',
      tooltip: 'Left Tooltip',
    },
  ]
  const rightItems: readonly StatusBarItem[] = [
    {
      ariaLabel: 'Right Item',
      command: '',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Right Item' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'rightItem',
      providerId: '',
      tooltip: 'Right Tooltip',
    },
  ]
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom(leftItems, rightItems)
  expect(result.length).toBeGreaterThan(0)
  const leftDiv = result.find((node) => node.className === ClassNames.StatusBarItemsLeft)
  const rightDiv = result.find((node) => node.className === ClassNames.StatusBarItemsRight)
  expect(leftDiv).toBeDefined()
  expect(rightDiv).toBeDefined()
})

test('getStatusBarVirtualDom should skip empty arrays', () => {
  const leftItems: readonly StatusBarItem[] = [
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
  ]
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom(leftItems, [])
  const rightDiv = result.find((node) => node.className === ClassNames.StatusBarItemsRight)
  expect(rightDiv).toBeUndefined()
})

test('getStatusBarVirtualDom should handle multiple items in left array', () => {
  const leftItems: readonly StatusBarItem[] = [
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
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom(leftItems, [])
  const leftDiv = result.find((node) => node.className === ClassNames.StatusBarItemsLeft)
  expect(leftDiv).toBeDefined()
  expect(leftDiv?.childCount).toBe(2)
})

test('getStatusBarVirtualDom should handle multiple items in right array', () => {
  const rightItems: readonly StatusBarItem[] = [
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
  const result = GetStatusBarVirtualDom.getStatusBarVirtualDom([], rightItems)
  const rightDiv = result.find((node) => node.className === ClassNames.StatusBarItemsRight)
  expect(rightDiv).toBeDefined()
  expect(rightDiv?.childCount).toBe(2)
})

test('status bar root preserves keyboard focus and accessibility semantics', () => {
  const [root] = GetStatusBarVirtualDom.getStatusBarVirtualDom([], [])
  expect(root).toMatchObject({
    ariaLive: 'off',
    ariaRoleDescription: 'Status Bar',
    role: 'status',
    tabIndex: 0,
  })
})
