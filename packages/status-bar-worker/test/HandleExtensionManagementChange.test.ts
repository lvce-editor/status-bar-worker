import { beforeEach, expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { ExtensionManagementWorker, RendererProcess } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getProblemsStatusBarItem } from '../src/parts/GetProblemsStatusBarItem/GetProblemsStatusBarItem.ts'
import { handleExtensionManagementChange } from '../src/parts/HandleExtensionManagementChange/HandleExtensionManagementChange.ts'
import { handleProblemsSummaryChange } from '../src/parts/HandleProblemsSummaryChange/HandleProblemsSummaryChange.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

beforeEach(() => {
  StatusBarStates.clear()
})

test('renders extension item changes through the direct renderer connection', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [{ id: 'sample.status', text: 'Ready' }],
  })
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  const sendMultiple = jest.fn()
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands, 'Viewlet.sendMultiple': sendMultiple } }))
  const state = { ...createDefaultState(), initial: false, uid: 42 }
  StatusBarStates.set(42, state, state)

  await handleExtensionManagementChange()

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([
    ['Extensions.activateByEvent', 'onStatusBarItem', '', 0],
    ['Extensions.getStatusBarItems'],
    ['Extensions.getNotificationCount'],
  ])
  expect(queueCommands).toHaveBeenCalledTimes(1)
  expect(sendMultiple).toHaveBeenCalledWith([['Viewlet.commitPending', 42, 17]])
})

test('defers extension item rendering until the status bar has mounted', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [{ id: 'sample.status', text: 'Ready' }],
  })
  const queueCommands = jest.fn()
  const sendMultiple = jest.fn()
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands, 'Viewlet.sendMultiple': sendMultiple } }))
  const state = { ...createDefaultState(), initial: true, uid: 42 }
  StatusBarStates.set(42, state, state)

  await handleExtensionManagementChange()

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([
    ['Extensions.activateByEvent', 'onStatusBarItem', '', 0],
    ['Extensions.getStatusBarItems'],
    ['Extensions.getNotificationCount'],
  ])
  expect(StatusBarStates.get(42).newState.statusBarItemsLeft).toHaveLength(1)
  expect(StatusBarStates.get(42).newState.statusBarItemsLeft[0].name).toBe('sample.status')
  expect(queueCommands).not.toHaveBeenCalled()
  expect(sendMultiple).not.toHaveBeenCalled()
})

test('preserves mounted state when an extension refresh started during loading', async () => {
  const pendingItems = Promise.withResolvers<readonly { id: string; text: string }[]>()
  const requestedItems = Promise.withResolvers<void>()
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => {
      requestedItems.resolve()
      return pendingItems.promise
    },
  })
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 18)
  const sendMultiple = jest.fn()
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands, 'Viewlet.sendMultiple': sendMultiple } }))
  const loading = { ...createDefaultState(), initial: true, uid: 42 }
  StatusBarStates.set(42, loading, loading)

  const refresh = handleExtensionManagementChange()
  await requestedItems.promise
  const mounted = { ...loading, initial: false, warningCount: 3 }
  StatusBarStates.set(42, mounted, mounted)
  pendingItems.resolve([{ id: 'git.sync', text: '2↓ 0↑' }])
  await refresh

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.getStatusBarItems'])
  expect(StatusBarStates.get(42).newState.initial).toBe(false)
  expect(StatusBarStates.get(42).newState.warningCount).toBe(3)
  expect(StatusBarStates.get(42).newState.statusBarItemsLeft[0].elements).toContainEqual({ type: StatusBarItemElementType.Text, value: '2↓ 0↑' })
  expect(queueCommands).toHaveBeenCalledTimes(1)
  expect(sendMultiple).toHaveBeenCalledWith([['Viewlet.commitPending', 42, 18]])
})

test('keeps problem counts that arrive while an extension refresh is pending', async () => {
  const pendingItems = Promise.withResolvers<readonly { id: string; text: string }[]>()
  const requestedItems = Promise.withResolvers<void>()
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => {
      requestedItems.resolve()
      return pendingItems.promise
    },
  })
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const state = { ...createDefaultState(), initial: false, statusBarItemsLeft: getProblemsStatusBarItem(0, 0, true), uid: 42 }
  StatusBarStates.set(42, state, state)

  const refresh = handleExtensionManagementChange()
  await requestedItems.promise
  const { newState, oldState } = StatusBarStates.get(42)
  StatusBarStates.set(42, oldState, handleProblemsSummaryChange(newState, { errorCount: 0, hasEditor: true, warningCount: 2 }))
  pendingItems.resolve([{ id: 'git.sync', text: '2↓ 0↑' }])
  await refresh

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.getStatusBarItems'])
  const { statusBarItemsLeft, warningCount } = StatusBarStates.get(42).newState
  expect(warningCount).toBe(2)
  expect(statusBarItemsLeft.map((item) => item.name)).toStrictEqual(['git.sync', 'Problems'])
  expect(statusBarItemsLeft[1]).toStrictEqual(getProblemsStatusBarItem(0, 2, true)[0])
})

test('keeps the problems item when the status bar finishes loading while an extension refresh is pending', async () => {
  const pendingItems = Promise.withResolvers<readonly { id: string; text: string }[]>()
  const requestedItems = Promise.withResolvers<void>()
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => {
      requestedItems.resolve()
      return pendingItems.promise
    },
  })
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': () => 0 } }))
  const loading = { ...createDefaultState(), initial: true, uid: 42 }
  StatusBarStates.set(42, loading, loading)

  const refresh = handleExtensionManagementChange()
  await requestedItems.promise
  const loaded = { ...loading, initial: false, statusBarItemsLeft: getProblemsStatusBarItem(1, 0, true) }
  StatusBarStates.set(42, loaded, loaded)
  pendingItems.resolve([{ id: 'git.sync', text: '2↓ 0↑' }])
  await refresh

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.getStatusBarItems'])
  expect(StatusBarStates.get(42).newState.statusBarItemsLeft.map((item) => item.name)).toStrictEqual(['git.sync', 'Problems'])
})
