import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import { commandMap } from '../src/parts/CommandMap/CommandMap.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

test('keeps the newest status bar items when refreshes overlap', async () => {
  const firstRefreshStarted = Promise.withResolvers<void>()
  const finishFirstRefresh = Promise.withResolvers<void>()
  let statusBarItemsCallCount = 0
  using extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => {
      statusBarItemsCallCount++
      if (statusBarItemsCallCount === 1) {
        firstRefreshStarted.resolve()
        await finishFirstRefresh.promise
        return []
      }
      return [{ id: 'git.sync', text: '2↓ 0↑' }]
    },
  })
  const state = { ...createDefaultState(), initial: false, uid: 42 }
  StatusBarStates.set(42, state, state)

  const first = commandMap['StatusBar.handleExtensionsChanged'](42)
  await firstRefreshStarted.promise
  const second = commandMap['StatusBar.handleChange'](42, 'git.sync')
  finishFirstRefresh.resolve()
  await Promise.all([first, second])

  expect(statusBarItemsCallCount).toBe(2)
  expect(extensionManagementWorkerRpc.invocations.filter(([command]) => command === 'Extensions.getStatusBarItems')).toHaveLength(2)
  expect(StatusBarStates.get(42).newState.statusBarItemsLeft[0].name).toBe('git.sync')
  expect(StatusBarStates.get(42).newState.statusBarItemsLeft[0].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: '2↓ 0↑' }])
})
