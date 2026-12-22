import { afterEach, expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { commandMap } from '../src/parts/CommandMap/CommandMap.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { getStatusBarItemVirtualDom } from '../src/parts/GetStatusBarItemVirtualDom/GetStatusBarItemVirtualDom.ts'
import { handleExtensionsChanged } from '../src/parts/HandleExtensionsChanged/HandleExtensionsChanged.ts'
import { hideProgress } from '../src/parts/HideProgress/HideProgress.ts'
import { loadContent } from '../src/parts/LoadContent/LoadContent.ts'
import * as ProgressItems from '../src/parts/ProgressItems/ProgressItems.ts'
import { showProgress } from '../src/parts/ShowProgress/ShowProgress.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

afterEach(() => {
  ProgressItems.reset()
})

const extensionItem: StatusBarItem = {
  ariaLabel: 'git',
  command: '',
  elements: [{ type: StatusBarItemElementType.Text, value: 'main' }],
  enabled: true,
  extensionId: 'git',
  isError: false,
  name: 'git.branch',
  providerId: '',
  tooltip: 'git',
}

test('shows a spinning progress item with a label after the existing left items', () => {
  const state = { ...createDefaultState(), statusBarItemsLeft: [extensionItem] }

  const { statusBarItemsLeft } = showProgress(state, 'heap-snapshot', 'Taking heap snapshot')

  expect(statusBarItemsLeft).toStrictEqual([
    extensionItem,
    {
      ariaLabel: 'Taking heap snapshot',
      command: '',
      elements: [
        { spinning: true, type: StatusBarItemElementType.Icon, value: 'MaskIconSync' },
        { type: StatusBarItemElementType.Text, value: 'Taking heap snapshot' },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'progress:heap-snapshot',
      providerId: '',
      tooltip: 'Taking heap snapshot',
    },
  ])
})

test('renders the progress icon with the spinning class', () => {
  const { statusBarItemsLeft } = showProgress(createDefaultState(), 'heap-snapshot', 'Taking heap snapshot')

  const dom = getStatusBarItemVirtualDom(statusBarItemsLeft[0])

  expect(JSON.stringify(dom)).toContain('Spinning')
  expect(JSON.stringify(dom)).toContain('Taking heap snapshot')
})

test('updates the label of an existing progress item instead of adding another one', () => {
  const first = showProgress(createDefaultState(), 'heap-snapshot', 'First')

  const { statusBarItemsLeft } = showProgress(first, 'heap-snapshot', 'Second')

  expect(statusBarItemsLeft).toHaveLength(1)
  expect(statusBarItemsLeft[0].tooltip).toBe('Second')
})

test('hides only the progress item with the given id', () => {
  const first = showProgress({ ...createDefaultState(), statusBarItemsLeft: [extensionItem] }, 'a', 'A')
  const second = showProgress(first, 'b', 'B')

  const { statusBarItemsLeft } = hideProgress(second, 'a')

  expect(statusBarItemsLeft.map((item) => item.name)).toStrictEqual(['git.branch', 'progress:b'])
})

test('hiding an unknown progress item keeps the state unchanged', () => {
  const state = createDefaultState()

  expect(hideProgress(state, 'missing')).toBe(state)
})

test.each<[string, unknown, unknown]>([
  ['an empty id', '', 'label'],
  ['a non-string id', 1, 'label'],
  ['a non-string label', 'id', undefined],
])('rejects %s', (_name, id, label) => {
  expect(() => showProgress(createDefaultState(), id as string, label as string)).toThrow(TypeError)
})

test('exposes show and hide progress as status bar commands', async () => {
  const state = { ...createDefaultState(), uid: 81 }
  StatusBarStates.set(81, state, state)

  await commandMap['StatusBar.showProgress'](81, 'task', 'Working')
  expect(StatusBarStates.get(81).newState.statusBarItemsLeft.map((item) => item.name)).toStrictEqual(['progress:task'])

  await commandMap['StatusBar.hideProgress'](81, 'task')
  expect(StatusBarStates.get(81).newState.statusBarItemsLeft).toStrictEqual([])
})

test('keeps active progress when status bar content loads', async () => {
  using _rendererWorkerRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getNotificationCount': async () => 0,
    'Extensions.getStatusBarItems': async () => [{ id: 'git.branch', text: 'main' }],
  })
  showProgress(createDefaultState(), 'heap-snapshot', 'Taking heap snapshot')

  const { statusBarItemsLeft } = await loadContent(createDefaultState())

  expect(statusBarItemsLeft.map((item) => item.name)).toStrictEqual(['git.branch', 'Problems', 'progress:heap-snapshot'])
})

test('keeps active progress when extension items are refreshed', async () => {
  using _extensionManagementWorkerRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.activateByEvent': async () => {},
    'Extensions.getStatusBarItems': async () => [{ id: 'git.branch', text: 'main' }],
  })
  const state = showProgress(createDefaultState(), 'heap-snapshot', 'Taking heap snapshot')

  const { statusBarItemsLeft } = await handleExtensionsChanged(state)

  expect(statusBarItemsLeft.map((item) => item.name)).toStrictEqual(['git.branch', 'progress:heap-snapshot'])
})
