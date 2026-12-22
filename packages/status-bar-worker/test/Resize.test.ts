import { expect, test } from '@jest/globals'
import type { StatusBarState } from '../src/parts/StatusBarState/StatusBarState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as Resize from '../src/parts/Resize/Resize.ts'

test('resize should merge dimensions into state', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 1 }
  const { statusBarItemsLeft, statusBarItemsRight } = state
  const dimensions = {
    height: 50,
    width: 100,
  }
  const result = Resize.resize(state, dimensions)
  expect(result.width).toBe(100)
  expect(result).toMatchObject({ height: 50 })
  expect(result.uid).toBe(1)
  expect(result.statusBarItemsLeft).toStrictEqual(statusBarItemsLeft)
  expect(result.statusBarItemsRight).toStrictEqual(statusBarItemsRight)
})

test('resize should preserve existing state properties', () => {
  const state: StatusBarState = {
    ...createDefaultState(),
    disposed: true,
    uid: 5,
  }
  const { statusBarItemsLeft, statusBarItemsRight } = state
  const dimensions = {
    width: 200,
  }
  const result = Resize.resize(state, dimensions)
  expect(result.width).toBe(200)
  expect(result.uid).toBe(5)
  expect(result.disposed).toBe(true)
  expect(result.statusBarItemsLeft).toStrictEqual(statusBarItemsLeft)
  expect(result.statusBarItemsRight).toStrictEqual(statusBarItemsRight)
})

test('resize should overwrite existing properties in dimensions', () => {
  const state: StatusBarState = {
    ...createDefaultState(),
    uid: 1,
  }
  const { statusBarItemsLeft, statusBarItemsRight } = state
  const dimensions = {
    uid: 10,
    width: 300,
  }
  const result = Resize.resize(state, dimensions)
  expect(result.uid).toBe(10)
  expect(result.width).toBe(300)
  expect(result.statusBarItemsLeft).toStrictEqual(statusBarItemsLeft)
  expect(result.statusBarItemsRight).toStrictEqual(statusBarItemsRight)
})

test('resize should handle empty dimensions', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 1 }
  const { statusBarItemsLeft, statusBarItemsRight } = state
  const dimensions = {}
  const result = Resize.resize(state, dimensions)
  expect(result).toStrictEqual(state)
  expect(result.uid).toBe(1)
  expect(result.statusBarItemsLeft).toStrictEqual(statusBarItemsLeft)
  expect(result.statusBarItemsRight).toStrictEqual(statusBarItemsRight)
})

test('resize should not mutate original state', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 1 }
  const { uid: originalUid } = state
  const dimensions = {
    height: 50,
    width: 100,
  }
  Resize.resize(state, dimensions)
  const { uid, width } = state
  expect(uid).toBe(originalUid)
  expect(width).toBe(1024)
  expect(state).not.toHaveProperty('height')
})

test('resize should handle multiple dimension properties', () => {
  const state: StatusBarState = { ...createDefaultState(), uid: 1 }
  const dimensions = {
    height: 50,
    width: 100,
    x: 10,
    y: 20,
  }
  const result = Resize.resize(state, dimensions)
  expect(result.width).toBe(100)
  expect(result).toMatchObject({ height: 50 })
  expect(result).toMatchObject({ x: 10 })
  expect(result).toMatchObject({ y: 20 })
  expect(result.uid).toBe(1)
})
