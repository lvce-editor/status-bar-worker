import { expect, test } from '@jest/globals'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import * as Create from '../src/parts/Create/Create.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

test('create should store applicationId in the created state', () => {
  const uid = 124
  Create.create(uid, '', 0, 0, 0, 0, 0, '', 'preview')
  const { newState } = StatusBarStates.get(uid)
  expect(newState.applicationId).toBe('preview')
})

test('create should store state with the given uid', () => {
  const uid = 123
  Create.create(uid, '', 0, 0, 0, 0, 0, '', 'test-application')
  const result = StatusBarStates.get(uid)
  const { newState } = result
  const newStateTyped: StatusBarState = newState
  const { oldState } = result
  const oldStateTyped: StatusBarState = oldState
  expect(newStateTyped).toBeDefined()
  expect(newStateTyped.uid).toBe(uid)
  expect(newStateTyped.statusBarItemsLeft).toStrictEqual([])
  expect(newStateTyped.statusBarItemsRight).toStrictEqual([])
  expect(oldStateTyped).toBeDefined()
  expect(oldStateTyped.uid).toBe(uid)
})
