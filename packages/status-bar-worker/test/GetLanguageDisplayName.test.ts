import { expect, test } from '@jest/globals'
import { getLanguageDisplayName } from '../src/parts/GetLanguageDisplayName/GetLanguageDisplayName.ts'

test('returns display names for builtin language ids', () => {
  expect(getLanguageDisplayName('typescript')).toBe('TypeScript')
  expect(getLanguageDisplayName('typescriptreact')).toBe('TypeScript JSX')
  expect(getLanguageDisplayName('javascriptreact')).toBe('JavaScript JSX')
  expect(getLanguageDisplayName('shellscript')).toBe('Shell Script')
  expect(getLanguageDisplayName('cpp')).toBe('C++')
  expect(getLanguageDisplayName('plaintext')).toBe('Plain Text')
})

test('returns the id for unknown language ids', () => {
  expect(getLanguageDisplayName('contributed-language')).toBe('contributed-language')
  expect(getLanguageDisplayName('')).toBe('')
})

test('does not resolve inherited object properties', () => {
  expect(getLanguageDisplayName('constructor')).toBe('constructor')
  expect(getLanguageDisplayName('toString')).toBe('toString')
  expect(getLanguageDisplayName('__proto__')).toBe('__proto__')
})
