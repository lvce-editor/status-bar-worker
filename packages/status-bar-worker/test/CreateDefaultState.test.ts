import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'

test('createDefaultState should set editorStatus explicitly to undefined', () => {
  const state = createDefaultState()
  const { editorStatus } = state
  expect(Object.hasOwn(state, 'editorStatus')).toBe(true)
  expect(editorStatus).toBeUndefined()
})
