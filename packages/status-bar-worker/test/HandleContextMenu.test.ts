import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleContextMenu from '../src/parts/HandleContextMenu/HandleContextMenu.ts'
import * as MenuEntryId from '../src/parts/MenuEntryId/MenuEntryId.ts'
import * as MenuWorker from '../src/parts/MenuWorker/MenuWorker.ts'

test('handleContextMenu should show status bar context menu', async () => {
  using extensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getStatusBarItemContextMenuItems': async () => [],
  })
  using mockRpc = MenuWorker.registerMockRpc({
    'Menu.show2': async () => {},
  })
  const state = {
    ...createDefaultState(),
    uid: 1,
  }
  const result = await HandleContextMenu.handleContextMenu(state, 2, 100, 200)
  expect(result).toBe(state)
  expect(extensionManagementRpc.invocations).toStrictEqual([])
  expect(mockRpc.invocations).toStrictEqual([
    [
      'Menu.show2',
      1,
      MenuEntryId.StatusBar,
      100,
      200,
      {
        contextMenuItems: [],
        menuId: MenuEntryId.StatusBar,
        toggleItems: [],
      },
    ],
  ])
})

test('handleContextMenu passes a checkable entry per status bar item, including hidden items', async () => {
  using _extensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getStatusBarItemContextMenuItems': async () => [],
  })
  using mockRpc = MenuWorker.registerMockRpc({
    'Menu.show2': async () => {},
  })
  const state = {
    ...createDefaultState(),
    hiddenItemNames: ['git.showBranchPicker'],
    statusBarItemsLeft: [
      {
        ariaLabel: 'feature',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'git.showBranchPicker',
        providerId: '',
        tooltip: 'feature',
      },
    ],
    statusBarItemsRight: [
      {
        ariaLabel: 'Spaces: 2',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'encoding',
        providerId: '',
        tooltip: 'Spaces: 2',
      },
    ],
    uid: 1,
  }

  await HandleContextMenu.handleContextMenu(state, 2, 100, 200)

  expect(mockRpc.invocations[0]?.[5]).toStrictEqual({
    contextMenuItems: [],
    menuId: MenuEntryId.StatusBar,
    toggleItems: [
      { checked: false, id: 'git.showBranchPicker', label: 'feature' },
      { checked: true, id: 'encoding', label: 'Spaces: 2' },
    ],
  })
})

test('handleContextMenu queries the clicked item provider', async () => {
  using extensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.getStatusBarItemContextMenuItems': async (extensionId: string, providerId: string) => {
      expect(extensionId).toBe('extension.git')
      expect(providerId).toBe('git.checkout')
      return [{ command: 'git.checkout', id: 'switch-main', label: 'Switch to main branch' }]
    },
  })
  using menuWorkerRpc = MenuWorker.registerMockRpc({
    'Menu.show2': async () => {},
  })
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'feature',
        command: '',
        elements: [],
        enabled: true,
        extensionId: 'extension.git',
        isError: false,
        name: 'git.showBranchPicker',
        providerId: 'git.checkout',
        tooltip: 'feature',
      },
    ],
    uid: 1,
  }

  await HandleContextMenu.handleContextMenu(state, 2, 100, 200, 'git.showBranchPicker')

  expect(extensionManagementRpc.invocations).toStrictEqual([['Extensions.getStatusBarItemContextMenuItems', 'extension.git', 'git.checkout']])
  expect(menuWorkerRpc.invocations[0]?.[5]).toStrictEqual({
    contextMenuItems: [{ command: 'git.checkout', id: 'switch-main', label: 'Switch to main branch' }],
    menuId: MenuEntryId.StatusBar,
    toggleItems: [{ checked: true, id: 'git.showBranchPicker', label: 'feature' }],
  })
})
