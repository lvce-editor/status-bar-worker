import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleClick from '../src/parts/HandleClick/HandleClick.ts'
import * as QuickPickWorker from '../src/parts/QuickPickWorker/QuickPickWorker.ts'

test.each(['', 'non-existent-item', 'any-item'])('keeps state unchanged when no item matches "%s"', async (name) => {
  const state: StatusBarState = createDefaultState()
  const result = await HandleClick.handleClick(state, name)
  expect(result).toBe(state)
})

test('handleClick should call handleClickNotification when item is Notifications', async () => {
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'Layout.showPanel': async () => {},
    'Panel.toggleView': async () => {},
    'Viewlet.openWidget': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'Notifications',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'Notifications',
        providerId: '',
        tooltip: 'Notifications',
      },
    ],
    statusBarItemsRight: [],
  }

  await HandleClick.handleClick(state, 'Notifications')

  expect(mockRendererRpc.invocations).toStrictEqual([['Viewlet.openWidget', 'NotificationCenter']])
})

test('handleClick should call handleClickProblems when item is Problems', async () => {
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'Layout.showPanel': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [
      {
        ariaLabel: 'Problems',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'Problems',
        providerId: '',
        tooltip: 'Problems',
      },
    ],
  }

  await HandleClick.handleClick(state, 'Problems')

  expect(mockRendererRpc.invocations).toStrictEqual([['Layout.showPanel', 'Problems']])
})

test('handleClick should call handleClickExtensionStatusBarItem for extension items', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'My Extension Item',
        command: 'my.extension.command',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'my-extension-item',
        providerId: '',
        tooltip: 'My Extension Item',
      },
    ],
    statusBarItemsRight: [],
  }

  await HandleClick.handleClick(state, 'my-extension-item')

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.executeCommand', 'my.extension.command'])
})

test('handleClick should do nothing for an extension item without a command in statusBarItemsLeft', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'Left Item',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'left-item',
        providerId: '',
        tooltip: 'Left Item',
      },
    ],
    statusBarItemsRight: [],
  }

  await HandleClick.handleClick(state, 'left-item')

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([])
})

test('handleClick should do nothing for an extension item without a command in statusBarItemsRight', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [
      {
        ariaLabel: 'Right Item',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'right-item',
        providerId: '',
        tooltip: 'Right Item',
      },
    ],
  }

  await HandleClick.handleClick(state, 'right-item')

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([])
})

test('handleClick should prioritize left items over right items with same name', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'Left Item',
        command: 'left.command',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'duplicate-item',
        providerId: '',
        tooltip: 'Left Item',
      },
    ],
    statusBarItemsRight: [
      {
        ariaLabel: 'Right Item',
        command: 'right.command',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'duplicate-item',
        providerId: '',
        tooltip: 'Right Item',
      },
    ],
  }

  await HandleClick.handleClick(state, 'duplicate-item')

  expect(mockExtensionManagementRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'left.command']])
})

test('handleClick should handle extension item with command property', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'Extension with Command',
        command: 'my.extension.command',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'extension-with-command',
        providerId: '',
        tooltip: 'Extension with Command',
      },
    ],
    statusBarItemsRight: [],
  }

  await HandleClick.handleClick(state, 'extension-with-command')

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.executeCommand', 'my.extension.command'])
})

test('handleClick should handle multiple items in left array', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'Item 1',
        command: 'command-1',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item-1',
        providerId: '',
        tooltip: 'Item 1',
      },
      {
        ariaLabel: 'Item 2',
        command: 'command-2',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item-2',
        providerId: '',
        tooltip: 'Item 2',
      },
      {
        ariaLabel: 'Item 3',
        command: 'command-3',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'item-3',
        providerId: '',
        tooltip: 'Item 3',
      },
    ],
    statusBarItemsRight: [],
  }

  await HandleClick.handleClick(state, 'item-2')

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.executeCommand', 'command-2'])
})

test('handleClick should handle multiple items in right array', async () => {
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [],
    statusBarItemsRight: [
      {
        ariaLabel: 'Right 1',
        command: 'right-command-1',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'right-1',
        providerId: '',
        tooltip: 'Right 1',
      },
      {
        ariaLabel: 'Right 2',
        command: 'right-command-2',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'right-2',
        providerId: '',
        tooltip: 'Right 2',
      },
      {
        ariaLabel: 'Right 3',
        command: 'right-command-3',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'right-3',
        providerId: '',
        tooltip: 'Right 3',
      },
    ],
  }

  await HandleClick.handleClick(state, 'right-2')

  expect(mockExtensionManagementRpc.invocations).toContainEqual(['Extensions.executeCommand', 'right-command-2'])
})

test('handleClick should not call RPC methods for empty name', async () => {
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'Layout.showPanel': async () => {},
    'Panel.toggleView': async () => {},
  })
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = createDefaultState()

  await HandleClick.handleClick(state, '')

  expect(mockRendererRpc.invocations).toStrictEqual([])
  expect(mockExtensionManagementRpc.invocations).toStrictEqual([])
})

test('handleClick should not call RPC methods for item not found', async () => {
  using mockRendererRpc = RendererWorker.registerMockRpc({
    'Layout.showPanel': async () => {},
    'Panel.toggleView': async () => {},
  })
  using mockExtensionManagementRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  const state: StatusBarState = {
    ...createDefaultState(),
    statusBarItemsLeft: [
      {
        ariaLabel: 'Existing Item',
        command: '',
        elements: [],
        enabled: true,
        extensionId: '',
        isError: false,
        name: 'existing-item',
        providerId: '',
        tooltip: 'Existing Item',
      },
    ],
    statusBarItemsRight: [],
  }

  await HandleClick.handleClick(state, 'non-existent-item')

  expect(mockRendererRpc.invocations).toStrictEqual([])
  expect(mockExtensionManagementRpc.invocations).toStrictEqual([])
})

const editorStatus = {
  column: 5,
  encoding: 'utf8',
  endOfLine: 'lf',
  insertSpaces: true,
  languageId: 'typescript',
  line: 3,
  selectedChars: 0,
  tabSize: 2,
}

const createEditorStatusState = (name: string): StatusBarState => ({
  ...createDefaultState(),
  editorStatus,
  statusBarItemsLeft: [],
  statusBarItemsRight: [
    { ariaLabel: name, command: '', elements: [], enabled: true, extensionId: '', isError: false, name, providerId: '', tooltip: name },
  ],
})

test('handleClick should open go to line with the current position', async () => {
  using mockQuickPickWorker = QuickPickWorker.registerMockRpc({
    'QuickPick.openStatusBarPicker': async () => {},
  })

  await HandleClick.handleClick(createEditorStatusState('EditorPosition'), 'EditorPosition')

  expect(mockQuickPickWorker.invocations).toStrictEqual([['QuickPick.openStatusBarPicker', 'go-to-line', 3, 5]])
})

test('handleClick should open the indentation picker', async () => {
  using mockQuickPickWorker = QuickPickWorker.registerMockRpc({
    'QuickPick.openStatusBarPicker': async () => {},
  })

  await HandleClick.handleClick(createEditorStatusState('EditorIndentation'), 'EditorIndentation')

  expect(mockQuickPickWorker.invocations).toStrictEqual([['QuickPick.openStatusBarPicker', 'indentation']])
})

test('handleClick should open the end of line picker', async () => {
  using mockQuickPickWorker = QuickPickWorker.registerMockRpc({
    'QuickPick.openStatusBarPicker': async () => {},
  })

  await HandleClick.handleClick(createEditorStatusState('EditorEndOfLine'), 'EditorEndOfLine')

  expect(mockQuickPickWorker.invocations).toStrictEqual([['QuickPick.openStatusBarPicker', 'end-of-line']])
})

test('handleClick should open the language mode picker', async () => {
  using mockQuickPickWorker = QuickPickWorker.registerMockRpc({
    'QuickPick.openStatusBarPicker': async () => {},
  })

  await HandleClick.handleClick(createEditorStatusState('EditorLanguage'), 'EditorLanguage')

  expect(mockQuickPickWorker.invocations).toStrictEqual([['QuickPick.openStatusBarPicker', 'language-mode']])
})
