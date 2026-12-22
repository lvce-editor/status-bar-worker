import { afterEach, expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as EditorStatusState from '../src/parts/EditorStatusState/EditorStatusState.ts'
import { loadContent } from '../src/parts/LoadContent/LoadContent.ts'
import * as NotificationCount from '../src/parts/NotificationCount/NotificationCount.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

afterEach(() => {
  EditorStatusState.reset()
  NotificationCount.reset()
})

test('uses a notification count received while content is loading', async () => {
  using rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [],
  })
  NotificationCount.set(3)

  const result = await loadContent(createDefaultState())

  expect(result.statusBarItemsRight).toHaveLength(1)
  expect(result.statusBarItemsRight[0].ariaLabel).toBe('3 Notifications')
  expect(rendererWorkerRpc.invocations).toHaveLength(1)
  expect(extensionManagementWorkerRpc.invocations).toStrictEqual([
    ['Extensions.activateByEvent', 'onStatusBarItem', '', 0],
    ['Extensions.getStatusBarItems'],
    ['Extensions.getNotificationCount'],
  ])
})

test('uses editor status received before content is loading', async () => {
  using _rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [],
  })
  EditorStatusState.applyUpdate(undefined, {
    column: 7,
    encoding: 'utf8',
    endOfLine: 'lf',
    insertSpaces: true,
    languageId: 'javascript',
    line: 2,
    tabSize: 4,
  })

  const result = await loadContent(createDefaultState())

  expect(result.statusBarItemsRight.map((item) => item.name)).toStrictEqual([
    'EditorPosition',
    'EditorIndentation',
    'EditorEncoding',
    'EditorEndOfLine',
    'EditorLanguage',
    'Notifications',
  ])
})

test('uses the latest editor status when loading finishes', async () => {
  const initial = {
    column: 1,
    encoding: 'utf8',
    endOfLine: 'lf',
    insertSpaces: true,
    languageId: 'javascript',
    line: 1,
    selectedChars: 0,
    tabSize: 4,
  }
  using _rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => {
      EditorStatusState.applyUpdate(undefined, { column: 9 })
      return 0
    },
    'Extensions.getStatusBarItems': async () => [],
  })
  EditorStatusState.applyUpdate(undefined, initial)

  const result = await loadContent(createDefaultState())

  expect(result.editorStatus).toStrictEqual({ ...initial, column: 9 })
  expect(result.statusBarItemsRight[0].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: 'Ln 1, Col 9' }])
})

test('hides cached editor status when loading a non-text active editor', async () => {
  using _rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [],
  })
  EditorStatusState.applyUpdate(undefined, {
    column: 7,
    encoding: 'utf8',
    endOfLine: 'lf',
    insertSpaces: true,
    languageId: 'javascript',
    line: 2,
    tabSize: 4,
  })
  EditorStatusState.setVisible(undefined, false)

  const result = await loadContent(createDefaultState())

  expect(result.statusBarItemsRight.map((item) => item.name)).toStrictEqual(['Notifications'])
})

test('ignores editor status of other applications', async () => {
  using _rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [],
    'Extensions.invokeForApplication': async (_applicationId: string, method: string) => (method === 'Extensions.getStatusBarItems' ? [] : 0),
  })
  EditorStatusState.applyUpdate('app-a', {
    column: 7,
    encoding: 'utf8',
    endOfLine: 'lf',
    insertSpaces: true,
    languageId: 'javascript',
    line: 2,
    tabSize: 4,
  })

  const result = await loadContent({ ...createDefaultState(), applicationId: 'app-b' })

  expect(result.editorStatus).toBeUndefined()
  expect(result.statusBarItemsRight.map((item) => item.name)).toStrictEqual(['Notifications'])
})

test('uses the fetched notification count when no count event has arrived', async () => {
  using _rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 2,
    'Extensions.getStatusBarItems': async () => [],
  })
  const result = await loadContent(createDefaultState())
  expect(result.statusBarItemsRight[0].ariaLabel).toBe('2 Notifications')
})
