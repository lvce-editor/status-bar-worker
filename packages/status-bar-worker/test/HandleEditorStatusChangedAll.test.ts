import { afterEach, beforeEach, expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as EditorStatusState from '../src/parts/EditorStatusState/EditorStatusState.ts'
import { handleEditorStatusChangedAll } from '../src/parts/HandleEditorStatusChangedAll/HandleEditorStatusChangedAll.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

beforeEach(() => {
  StatusBarStates.clear()
})

const editorStatus = {
  column: 7,
  encoding: 'utf8',
  endOfLine: 'lf',
  insertSpaces: true,
  languageId: 'javascript',
  line: 2,
  selectedChars: 0,
  tabSize: 4,
}

afterEach(() => {
  EditorStatusState.reset()
})

test('retains editor status changes before a status bar instance exists', async () => {
  await handleEditorStatusChangedAll(editorStatus)

  expect(EditorStatusState.getStatus(undefined)).toStrictEqual(editorStatus)
})

test('renders editor status changes through the direct renderer connection', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  const sendMultiple = jest.fn()
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands, 'Viewlet.sendMultiple': sendMultiple } }))
  const notification = {
    ariaLabel: '',
    command: '',
    elements: [],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'Notifications',
    providerId: '',
    tooltip: '',
  }
  const state = { ...createDefaultState(), initial: false, statusBarItemsRight: [notification], uid: 43 }
  StatusBarStates.set(43, state, state)

  await handleEditorStatusChangedAll(editorStatus)

  expect(queueCommands).toHaveBeenCalledTimes(1)
  const [uid, commands] = queueCommands.mock.calls[0]
  expect(uid).toBe(43)
  expect(JSON.stringify(commands)).toContain('Ln 2, Col 7')
  expect(sendMultiple).toHaveBeenCalledWith([['Viewlet.commitPending', 43, 17]])
})

test('only updates the status bar of the application that owns the editor', async () => {
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': () => 17, 'Viewlet.sendMultiple': () => {} } }))
  const first = { ...createDefaultState(), applicationId: 'app-a', initial: false, uid: 44 }
  const second = { ...createDefaultState(), applicationId: 'app-b', initial: false, uid: 45 }
  const main = { ...createDefaultState(), initial: false, uid: 46 }
  for (const state of [first, second, main]) {
    const { uid } = state
    StatusBarStates.set(uid, state, state)
  }

  await handleEditorStatusChangedAll(editorStatus, 'app-a')
  await handleEditorStatusChangedAll({ ...editorStatus, column: 3, languageId: 'json' }, 'app-b')
  await handleEditorStatusChangedAll({ column: 9 }, 'app-a')

  expect(StatusBarStates.get(44).newState.editorStatus).toStrictEqual({ ...editorStatus, column: 9 })
  expect(StatusBarStates.get(45).newState.editorStatus).toStrictEqual({ ...editorStatus, column: 3, languageId: 'json' })
  expect(StatusBarStates.get(46).newState).toBe(main)
  expect(EditorStatusState.getStatus(undefined)).toBeUndefined()

  await handleEditorStatusChangedAll(undefined, 'app-a')
  expect(StatusBarStates.get(44).newState.editorStatus).toBeUndefined()
  expect(StatusBarStates.get(45).newState.editorStatus?.column).toBe(3)
})

test('advertises application editor status support to editor workers', async () => {
  const { commandMap } = await import('../src/parts/CommandMap/CommandMap.ts')
  expect(commandMap['StatusBar.supportsApplicationEditorStatus']()).toBe(true)
})
