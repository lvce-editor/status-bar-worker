import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as StatusBarPreferences from '../src/parts/StatusBarPreferences/StatusBarPreferences.ts'

test('itemsVisible should return true when preference is true', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async (key: string) => {
      if (key === 'statusBar.itemsVisible') {
        return true
      }
      return undefined
    },
  })
  const value = await StatusBarPreferences.itemsVisible()
  expect(value).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.itemsVisible']])
})

test('itemsVisible should return false when preference is false', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async (key: string) => {
      if (key === 'statusBar.itemsVisible') {
        return false
      }
      return undefined
    },
  })
  const value = await StatusBarPreferences.itemsVisible()
  expect(value).toBe(false)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.itemsVisible']])
})

test('itemsVisible should return false when preference is undefined', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
  })
  const value = await StatusBarPreferences.itemsVisible()
  expect(value).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.itemsVisible']])
})

test('builtinNotificationsEnabled should return false when preference is false', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async (key: string) => {
      if (key === 'statusBar.builtinNotificationsEnabled') {
        return false
      }
      return undefined
    },
  })

  const value = await StatusBarPreferences.builtinNotificationsEnabled()

  expect(value).toBe(false)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.builtinNotificationsEnabled']])
})

test('builtinNotificationsEnabled should default to true when preference is undefined', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
  })

  const value = await StatusBarPreferences.builtinNotificationsEnabled()

  expect(value).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.builtinNotificationsEnabled']])
})

test('builtinProblemsEnabled should return false when preference is false', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async (key: string) => {
      if (key === 'statusBar.builtinProblemsEnabled') {
        return false
      }
      return undefined
    },
  })

  const value = await StatusBarPreferences.builtinProblemsEnabled()

  expect(value).toBe(false)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.builtinProblemsEnabled']])
})

test('builtinProblemsEnabled should default to true when preference is undefined', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.get': async () => undefined,
  })

  const value = await StatusBarPreferences.builtinProblemsEnabled()

  expect(value).toBe(true)
  expect(mockRpc.invocations).toStrictEqual([['Preferences.get', 'statusBar.builtinProblemsEnabled']])
})

test('loadStatusBarPreferences should load all preferences with a single request', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.getMany': async (keys: readonly string[]) => {
      return keys.map((key) => {
        if (key === 'statusBar.itemsVisible') {
          return false
        }
        if (key === 'statusBar.builtinNotificationsEnabled') {
          return true
        }
        if (key === 'statusBar.builtinProblemsEnabled') {
          return false
        }
        return undefined
      })
    },
  })

  const value = await StatusBarPreferences.loadStatusBarPreferences()

  expect(value).toStrictEqual({
    builtinNotificationsEnabled: true,
    builtinProblemsEnabled: false,
    itemsVisible: false,
  })
  expect(mockRpc.invocations).toStrictEqual([
    ['Preferences.getMany', ['statusBar.itemsVisible', 'statusBar.builtinNotificationsEnabled', 'statusBar.builtinProblemsEnabled']],
  ])
})

test('loadStatusBarPreferences should default undefined preferences to true', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Preferences.getMany': async (keys: readonly string[]) => keys.map(() => undefined),
  })

  const value = await StatusBarPreferences.loadStatusBarPreferences()

  expect(value).toStrictEqual({
    builtinNotificationsEnabled: true,
    builtinProblemsEnabled: true,
    itemsVisible: true,
  })
  expect(mockRpc.invocations).toHaveLength(1)
})
