import { afterEach, beforeEach, expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as EditorStatusState from '../src/parts/EditorStatusState/EditorStatusState.ts'
import { getEditorStatusBarItems } from '../src/parts/GetEditorStatusBarItems/GetEditorStatusBarItems.ts'
import { handleEditorStatusChangedAll } from '../src/parts/HandleEditorStatusChangedAll/HandleEditorStatusChangedAll.ts'
import { handleEditorStatusVisibilityChanged } from '../src/parts/HandleEditorStatusVisibilityChanged/HandleEditorStatusVisibilityChanged.ts'
import { handleEditorStatusVisibilityChangedAll } from '../src/parts/HandleEditorStatusVisibilityChangedAll/HandleEditorStatusVisibilityChangedAll.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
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

test('hides editor status items without discarding the cached status', async () => {
  await handleEditorStatusChangedAll(editorStatus)
  const { editorStatus: actualEditorStatus, statusBarItemsRight } = handleEditorStatusVisibilityChanged(
    {
      ...createDefaultState(),
      editorStatus,
      initial: false,
      statusBarItemsRight: [
        {
          ariaLabel: '',
          command: '',
          elements: [],
          enabled: true,
          extensionId: '',
          isError: false,
          name: 'EditorPosition',
          providerId: '',
          tooltip: '',
        },
        { ariaLabel: '', command: '', elements: [], enabled: true, extensionId: '', isError: false, name: 'custom', providerId: '', tooltip: '' },
        {
          ariaLabel: '',
          command: '',
          elements: [],
          enabled: true,
          extensionId: '',
          isError: false,
          name: 'EditorLanguage',
          providerId: '',
          tooltip: '',
        },
      ],
    },
    false,
  )
  expect(actualEditorStatus).toStrictEqual(editorStatus)
  expect(statusBarItemsRight).toStrictEqual([expect.objectContaining({ name: 'custom' })])
})

test('restores cached editor status items when a text editor becomes active', async () => {
  await handleEditorStatusChangedAll(editorStatus)
  const hiddenState = handleEditorStatusVisibilityChanged(
    {
      ...createDefaultState(),
      editorStatus,
      initial: false,
      statusBarItemsRight: [
        { ariaLabel: '', command: '', elements: [], enabled: true, extensionId: '', isError: false, name: 'custom', providerId: '', tooltip: '' },
      ],
    },
    false,
  )

  const { statusBarItemsRight } = handleEditorStatusVisibilityChanged(hiddenState, true)
  expect(statusBarItemsRight.map((item) => item.name)).toStrictEqual([
    'custom',
    'EditorPosition',
    'EditorIndentation',
    'EditorEncoding',
    'EditorEndOfLine',
    'EditorLanguage',
  ])
})

test('updates all loaded status bars and keeps late status updates hidden', async () => {
  const uid = 904
  await handleEditorStatusChangedAll(editorStatus)
  const state = {
    ...createDefaultState(),
    editorStatus,
    initial: false,
    statusBarItemsRight: [
      ...getEditorStatusBarItems(editorStatus),
      { ariaLabel: '', command: '', elements: [], enabled: true, extensionId: '', isError: false, name: 'custom', providerId: '', tooltip: '' },
    ],
    uid,
  }
  StatusBarStates.set(uid, state, state)

  await handleEditorStatusVisibilityChangedAll(false)
  await handleEditorStatusChangedAll({ column: 8 })
  expect(StatusBarStates.get(uid).newState.statusBarItemsRight).toStrictEqual([expect.objectContaining({ name: 'custom' })])

  await handleEditorStatusVisibilityChangedAll(true)
  expect(StatusBarStates.get(uid).newState.statusBarItemsRight.find((item) => item.name === 'EditorPosition')).toStrictEqual(
    expect.objectContaining({ elements: [{ type: StatusBarItemElementType.Text, value: 'Ln 2, Col 8' }] }),
  )
})

test('preserves live labels when switching between visible text editors', async () => {
  const uid = 905
  await handleEditorStatusChangedAll(editorStatus)
  const state = {
    ...createDefaultState(),
    editorStatus,
    initial: false,
    statusBarItemsRight: getEditorStatusBarItems(editorStatus).map((item) =>
      item.name === 'EditorEncoding' ? { ...item, elements: [{ type: StatusBarItemElementType.Text, value: 'Live encoding' }] } : item,
    ),
    uid,
  }
  StatusBarStates.set(uid, state, state)

  await handleEditorStatusVisibilityChangedAll(true)
  await handleEditorStatusVisibilityChangedAll(true)

  expect(StatusBarStates.get(uid).newState).toBe(state)
})

test('hides editor status only in the application whose active editor changed', async () => {
  const first = { ...createDefaultState(), applicationId: 'app-a', initial: false, uid: 906 }
  const second = { ...createDefaultState(), applicationId: 'app-b', initial: false, uid: 907 }
  for (const state of [first, second]) {
    const { uid } = state
    StatusBarStates.set(uid, state, state)
  }
  await handleEditorStatusChangedAll(editorStatus, 'app-a')
  await handleEditorStatusChangedAll(editorStatus, 'app-b')

  await handleEditorStatusVisibilityChangedAll(false, 'app-a')

  expect(EditorStatusState.isVisible('app-a')).toBe(false)
  expect(EditorStatusState.isVisible('app-b')).toBe(true)
  expect(StatusBarStates.get(906).newState.statusBarItemsRight).toStrictEqual([])
  expect(StatusBarStates.get(907).newState.statusBarItemsRight).toHaveLength(5)
})
