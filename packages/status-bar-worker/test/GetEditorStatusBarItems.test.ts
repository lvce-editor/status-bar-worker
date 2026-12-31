import { expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { getEditorStatusBarItems } from '../src/parts/GetEditorStatusBarItems/GetEditorStatusBarItems.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('returns the five editor status items', () => {
  expect(
    getEditorStatusBarItems({
      column: 7,
      encoding: 'utf8',
      endOfLine: 'lf',
      insertSpaces: true,
      languageId: 'javascript',
      line: 2,
      selectedChars: 0,
      tabSize: 4,
    }),
  ).toStrictEqual([
    expect.objectContaining({
      ariaLabel: 'Line 2, Column 7',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Ln 2, Col 7' }],
      name: 'EditorPosition',
      tooltip: 'Go to Line/Column',
    }),
    expect.objectContaining({
      ariaLabel: 'Spaces: 4',
      elements: [{ type: StatusBarItemElementType.Text, value: 'Spaces: 4' }],
      name: 'EditorIndentation',
      tooltip: 'Select Indentation',
    }),
    expect.objectContaining({
      ariaLabel: 'Encoding: UTF-8',
      elements: [{ type: StatusBarItemElementType.Text, value: ['UTF', '8'].join('-') }],
      name: 'EditorEncoding',
      tooltip: 'Select Encoding',
    }),
    expect.objectContaining({
      ariaLabel: 'End of Line: LF',
      elements: [{ type: StatusBarItemElementType.Text, value: 'LF' }],
      name: 'EditorEndOfLine',
      tooltip: 'Select End of Line Sequence',
    }),
    expect.objectContaining({
      ariaLabel: 'Language: JavaScript',
      elements: [{ type: StatusBarItemElementType.Text, value: 'JavaScript' }],
      name: 'EditorLanguage',
      tooltip: 'Select Language Mode',
    }),
  ])
})

test('shows tab indentation', () => {
  const result = getEditorStatusBarItems({
    column: 1,
    encoding: 'utf8',
    endOfLine: 'crlf',
    insertSpaces: false,
    languageId: 'plaintext',
    line: 1,
    selectedChars: 0,
    tabSize: 4,
  })

  expect(result[1].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: 'Tab Size: 4' }])
  expect(result[1].ariaLabel).toBe('Tab Size: 4')
  expect(result[3].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: 'CRLF' }])
})

test('shows selected character count in the position item', () => {
  const result = getEditorStatusBarItems({
    column: 1,
    encoding: 'utf8',
    endOfLine: 'lf',
    insertSpaces: true,
    languageId: 'plaintext',
    line: 1,
    selectedChars: 12,
    tabSize: 4,
  })

  expect(result[0].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: 'Ln 1, Col 1 (12 selected)' }])
  expect(result[0].ariaLabel).toBe('Line 1, Column 1, 12 selected')
})

test('returns no items without an active editor', () => {
  expect(getEditorStatusBarItems(undefined)).toStrictEqual([])
})

test('legacy editor snapshots default to spaces and LF', () => {
  const legacyStatus = JSON.parse('{"column":1,"encoding":"utf8","languageId":"plaintext","line":1,"tabSize":2}')
  const items = getEditorStatusBarItems(legacyStatus)
  expect(items[1].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: 'Spaces: 2' }])
  expect(items[3].elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: 'LF' }])
})

const getLanguageItem = (languageId: string): StatusBarItem => {
  return getEditorStatusBarItems({
    column: 1,
    encoding: 'utf8',
    endOfLine: 'lf',
    insertSpaces: true,
    languageId,
    line: 1,
    selectedChars: 0,
    tabSize: 2,
  })[4]
}

test.each([
  ['typescriptreact', 'TypeScript JSX'],
  ['shellscript', 'Shell Script'],
  ['css', 'CSS'],
])('shows display name %s as %s', (languageId, displayName) => {
  const item = getLanguageItem(languageId)
  expect(item.elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: displayName }])
  expect(item.ariaLabel).toBe(`Language: ${displayName}`)
})

test.each(['my-custom-language', 'constructor', '__proto__'])('falls back to the language id %s', (languageId) => {
  const item = getLanguageItem(languageId)
  expect(item.elements).toStrictEqual([{ type: StatusBarItemElementType.Text, value: languageId }])
  expect(item.ariaLabel).toBe(`Language: ${languageId}`)
})
