import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { handleWorkspaceChangeAndRefresh } from '../src/parts/HandleWorkspaceChangeAndRefresh/HandleWorkspaceChangeAndRefresh.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

test('handleWorkspaceChangeAndRefresh activates extensions and then refreshes status bar items', async () => {
  using extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [{ id: 'git.sync', text: '1↓ 0↑' }],
  })
  const state = { ...createDefaultState(), initial: false, uid: 43 }
  StatusBarStates.set(43, state, state)

  await handleWorkspaceChangeAndRefresh(43, '/workspace')

  expect(extensionManagementWorkerRpc.invocations).toStrictEqual([
    ['Extensions.activateByEvent', 'onStatusBarItem', '', 0],
    ['Extensions.activateByEvent', 'onStatusBarItem', '', 0],
    ['Extensions.getStatusBarItems'],
    ['Extensions.getNotificationCount'],
  ])
  expect(StatusBarStates.get(43).newState.statusBarItemsLeft[0].name).toBe('git.sync')
})
