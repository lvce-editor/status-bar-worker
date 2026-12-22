import { expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { CacheWorker, TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as GetVisibleStatusBarItems from '../src/parts/GetVisibleStatusBarItems/GetVisibleStatusBarItems.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

const createItem = (name: string, text = ''): StatusBarItem => ({
  ariaLabel: name,
  command: '',
  elements: text ? [{ type: StatusBarItemElementType.Text, value: text }] : [],
  enabled: true,
  extensionId: '',
  isError: false,
  name,
  providerId: '',
  tooltip: name,
})

const setTextMeasurement = (): void => {
  TextMeasurementWorker.set(
    createMockRpc({
      commandMap: {
        'TextMeasurement.measureTextWidths': async (texts: readonly string[]) => texts.map((text) => text.length * 10),
      },
    }),
  )
}

test('fits whole items at the exact boundary and hides items at zero or tiny widths', async () => {
  setTextMeasurement()
  const item = createItem('item', 'abc')
  const exactFit = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    width: 60,
  })
  expect(exactFit.visibleStatusBarItemsLeft).toStrictEqual([item])

  const zeroWidth = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    width: 0,
  })
  expect(zeroWidth.visibleStatusBarItemsLeft).toStrictEqual([])

  const tinyWidth = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    width: 59,
  })
  expect(tinyWidth.visibleStatusBarItemsLeft).toStrictEqual([])
})

test('accounts for icons, item spacing, and both groups sharing the available width', async () => {
  setTextMeasurement()
  const leftItem: StatusBarItem = {
    ...createItem('left', 'a'),
    elements: [
      { type: StatusBarItemElementType.Icon, value: 'Icon' },
      { type: StatusBarItemElementType.Text, value: 'a' },
    ],
  }
  const rightItem = createItem('right', 'a')
  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [leftItem],
    statusBarItemsRight: [rightItem],
    width: 80,
  })
  expect(result.visibleStatusBarItemsRight).toStrictEqual([rightItem])
  expect(result.visibleStatusBarItemsLeft).toStrictEqual([])
})

test('keeps an update progress item visible when measuring mixed status bar elements', async () => {
  setTextMeasurement()
  const item: StatusBarItem = {
    ariaLabel: 'Update download progress 90%',
    command: '',
    elements: [
      { type: StatusBarItemElementType.Text, value: 'Update' },
      { ariaLabel: 'Update download progress', max: 1, type: StatusBarItemElementType.Progress, value: 0.9 },
    ],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'update-progress',
    providerId: '',
    tooltip: 'Update download progress 90%',
  }
  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    width: 200,
  })
  expect(result.visibleStatusBarItemsLeft).toStrictEqual([item])
})

test('restores hidden items after expansion and uses updated text widths', async () => {
  setTextMeasurement()
  const firstItem = createItem('first', 'a')
  const secondItem = createItem('second', 'b')
  const initial = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [firstItem, secondItem],
    width: 50,
  })
  expect(initial.visibleStatusBarItemsLeft).toStrictEqual([firstItem])
  expect(initial.statusBarItemsLeft).toStrictEqual([firstItem, secondItem])

  const expanded = await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...initial, width: 70 })
  expect(expanded.visibleStatusBarItemsLeft).toStrictEqual([firstItem, secondItem])

  const updatedItem = createItem('first', 'longer')
  const updated = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...expanded,
    statusBarItemsLeft: [updatedItem, secondItem],
    width: 70,
  })
  expect(updated.visibleStatusBarItemsLeft).toStrictEqual([secondItem])
})

test('persists measured text widths and uses them for new items on the next render', async () => {
  const cache = new Map<string, unknown>()
  let measurementCalls = 0
  CacheWorker.set(
    createMockRpc({
      commandMap: {
        'Cache.getCacheStorageJsonItem': async (key: string) => (cache.has(key) ? { value: cache.get(key) } : undefined),
        'Cache.setCacheStorageItem': async (key: string, body: string) => {
          cache.set(key, JSON.parse(body))
        },
      },
    }),
  )
  TextMeasurementWorker.set(
    createMockRpc({
      commandMap: {
        'TextMeasurement.measureTextWidths': async (texts: readonly string[]) => {
          measurementCalls++
          return texts.map((text) => text.length * 10)
        },
      },
    }),
  )
  const firstItem = createItem('first', 'cached label')
  await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: [firstItem] })
  await Promise.resolve()
  expect(measurementCalls).toBe(1)
  expect(cache.size).toBe(1)
  expect(cache.keys().toArray()[0]).toMatch(/^https:\/\/cache\.invalid\/status-bar-measurements\/v1\//)

  const secondItem = createItem('second', 'cached label')
  await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: [secondItem] })
  expect(measurementCalls).toBe(1)
})

test('writes measured widths with a 90 day Expires header and matching content headers', async () => {
  const writes: { body: string; headers: Record<string, string> }[] = []
  const { promise: written, resolve: markWritten } = Promise.withResolvers<void>()
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': () => undefined,
    'Cache.setCacheStorageItem': (_key: string, body: string, _cacheName: string, headers: Record<string, string>) => {
      writes.push({ body, headers })
      markWritten()
      return { success: true }
    },
  })
  using _measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (texts: readonly string[]) => texts.map((text) => text.length * 10),
  })
  const before = Date.now()
  await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [createItem('expires', 'abc')],
    width: 200,
  })
  await written
  const after = Date.now()
  expect(writes).toHaveLength(1)
  const [write] = writes
  expect(write.body).toBe('30')
  expect(write.headers['Content-Type']).toBe('application/json')
  expect(write.headers['Content-Length']).toBe('2')
  const expires = Date.parse(write.headers.Expires)
  const ninetyDays = 90 * 24 * 60 * 60 * 1000
  // toUTCString has one-second precision, so allow that much slack on both ends.
  expect(expires).toBeGreaterThanOrEqual(before + ninetyDays - 1000)
  expect(expires).toBeLessThanOrEqual(after + ninetyDays)
})

test('remeasures malformed cached widths and renders when cache reads or writes fail', async () => {
  let measurementCalls = 0
  CacheWorker.set(
    createMockRpc({
      commandMap: {
        'Cache.getCacheStorageJsonItem': async () => ({ value: NaN }),
        'Cache.setCacheStorageItem': async () => {
          throw new Error('cache unavailable')
        },
      },
    }),
  )
  TextMeasurementWorker.set(
    createMockRpc({
      commandMap: {
        'TextMeasurement.measureTextWidths': async (texts: readonly string[]) => {
          measurementCalls++
          return texts.map((text) => text.length * 10)
        },
      },
    }),
  )
  const item = createItem('item', 'valid label')
  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [item],
    width: 200,
  })
  expect(result.visibleStatusBarItemsLeft).toStrictEqual([item])
  expect(measurementCalls).toBe(1)

  CacheWorker.set(
    createMockRpc({
      commandMap: {
        'Cache.getCacheStorageJsonItem': async () => {
          throw new Error('cache unavailable')
        },
        'Cache.setCacheStorageItem': async () => {
          throw new Error('cache unavailable')
        },
      },
    }),
  )
  const secondResult = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [createItem('another-item', 'another label')],
    width: 200,
  })
  expect(secondResult.visibleStatusBarItemsLeft).toHaveLength(1)
  expect(measurementCalls).toBe(2)
})

test('measured item widths are cached per state and carried only by that state', async () => {
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': () => undefined,
    'Cache.setCacheStorageItem': () => {},
  })
  using measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (texts: readonly string[]) => texts.map((text) => text.length * 10),
  })
  const item = createItem('shared', 'abc')
  const first = await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: [item], width: 200 })
  expect(measurement.invocations).toHaveLength(1)

  await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...first, width: 70 })
  expect(measurement.invocations).toHaveLength(1)

  await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: [item], width: 200 })
  expect(measurement.invocations).toHaveLength(2)
})

test('text measurement uses the font settings stored in state', async () => {
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': () => undefined,
    'Cache.setCacheStorageItem': () => {},
  })
  const calls: unknown[][] = []
  using _measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (...args: unknown[]) => {
      calls.push(args)
      return (args[0] as readonly string[]).map((text) => text.length * 10)
    },
  })
  const item = createItem('custom-font', 'abc')
  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    fontFamily: 'Custom Font',
    fontSize: 20,
    statusBarItemsLeft: [item],
    width: 200,
  })
  expect(result.visibleStatusBarItemsLeft).toStrictEqual([item])
  expect(calls).toStrictEqual([[['abc'], 400, 20, 'Custom Font', 0, false, 0]])
})

test('persists measured widths under the cache name stored in state', async () => {
  const cacheCalls: unknown[][] = []
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': (...args: unknown[]) => {
      cacheCalls.push(['get', ...args])
      return undefined
    },
    'Cache.setCacheStorageItem': (...args: unknown[]) => {
      cacheCalls.push(['set', ...args])
    },
  })
  using _measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (texts: readonly string[]) => texts.map((text) => text.length * 10),
  })
  const item = createItem('custom-cache', 'abc')
  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    measurementCacheName: 'custom-measurement-cache',
    statusBarItemsLeft: [item],
    width: 200,
  })
  expect(result.visibleStatusBarItemsLeft).toStrictEqual([item])
  expect(cacheCalls).toStrictEqual([
    ['get', expect.stringMatching(/^https:\/\/cache\.invalid\//), 'custom-measurement-cache', undefined, undefined],
    [
      'set',
      expect.stringMatching(/^https:\/\/cache\.invalid\//),
      '30',
      'custom-measurement-cache',
      expect.objectContaining({ 'Content-Type': 'application/json' }),
      undefined,
      undefined,
    ],
  ])
})

test('uses the fallback text width from state when measurement fails', async () => {
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': () => undefined,
    'Cache.setCacheStorageItem': () => {},
  })
  using _measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': () => {
      throw new Error('measurement unavailable')
    },
  })
  const item = createItem('fallback', 'abc')
  // item width = itemPaddingAndMargin (16) + fallbackTextWidth (5) = 21; visible when width - horizontalGroupPadding (14) >= 21
  const fits = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    fallbackTextWidth: 5,
    statusBarItemsLeft: [item],
    width: 35,
  })
  expect(fits.visibleStatusBarItemsLeft).toStrictEqual([item])
  const tooNarrow = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    fallbackTextWidth: 5,
    statusBarItemsLeft: [item],
    width: 34,
  })
  expect(tooNarrow.visibleStatusBarItemsLeft).toStrictEqual([])
})

test('hidden items are excluded from visible items without changing the others', async () => {
  setTextMeasurement()
  const hidden = createItem('hidden', 'hidden')
  const shown = createItem('shown', 'shown')
  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    hiddenItemNames: ['hidden'],
    statusBarItemsLeft: [hidden, shown],
    width: 1024,
  })
  expect(result.visibleStatusBarItemsLeft).toStrictEqual([shown])
  expect(result.measuredItemWidths.has(hidden)).toBe(false)
})

test('limits persistent cache reads and writes to the first texts and measures the rest in one batch', async () => {
  const cacheReads: string[] = []
  const cacheWrites: string[] = []
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': (key: string) => {
      cacheReads.push(key)
      return undefined
    },
    'Cache.setCacheStorageItem': (key: string) => {
      cacheWrites.push(key)
    },
  })
  using measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (texts: readonly string[]) => texts.map((text) => text.length * 10),
  })
  const count = GetVisibleStatusBarItems.maxPersistedTextWidths * 3
  const items = Array.from({ length: count }, (_, index) => createItem(`item-${index}`, `Item ${index}`))

  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: items, width: 300 })
  await Promise.resolve()

  expect(cacheReads).toHaveLength(GetVisibleStatusBarItems.maxPersistedTextWidths)
  expect(cacheWrites).toHaveLength(GetVisibleStatusBarItems.maxPersistedTextWidths)
  expect(cacheWrites).toStrictEqual(cacheReads)
  expect(measurement.invocations).toHaveLength(1)
  expect((measurement.invocations[0][1] as readonly string[]).length).toBe(count)
  expect(result.measuredItemWidths.size).toBe(count)
  // "Item 0".."Item 9" are 6 characters (80px with padding), so three fit in 300px.
  expect(result.visibleStatusBarItemsLeft).toStrictEqual(items.slice(0, 3))
})

test('measures texts beyond the persistent cache limit so later narrow items still fit', async () => {
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': () => undefined,
    'Cache.setCacheStorageItem': () => {},
  })
  using _measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (texts: readonly string[]) => texts.map((text) => text.length * 10),
  })
  const wideItems = Array.from({ length: GetVisibleStatusBarItems.maxPersistedTextWidths + 10 }, (_, index) =>
    createItem(`wide-${index}`, `a very wide status bar item ${index}`),
  )
  const narrowItem = createItem('narrow', 'n')

  const result = await GetVisibleStatusBarItems.getVisibleStatusBarItems({
    ...createDefaultState(),
    statusBarItemsLeft: [...wideItems, narrowItem],
    width: 100,
  })

  expect(result.visibleStatusBarItemsLeft).toStrictEqual([narrowItem])
})

test('warns with phase durations only when measuring and fitting is slow', async () => {
  using _cache = CacheWorker.registerMockRpc({
    'Cache.getCacheStorageJsonItem': () => undefined,
    'Cache.setCacheStorageItem': () => {},
  })
  using _measurement = TextMeasurementWorker.registerMockRpc({
    'TextMeasurement.measureTextWidths': (texts: readonly string[]) => texts.map((text) => text.length * 10),
  })
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {})
  const now = jest.spyOn(performance, 'now')
  try {
    const items = [createItem('a', 'a'), createItem('b', 'b')]
    now.mockReturnValueOnce(0).mockReturnValueOnce(10).mockReturnValueOnce(20)
    await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: items })
    expect(warn).not.toHaveBeenCalled()

    now.mockReturnValueOnce(0).mockReturnValueOnce(1500).mockReturnValueOnce(1600)
    await GetVisibleStatusBarItems.getVisibleStatusBarItems({ ...createDefaultState(), statusBarItemsLeft: items })
    expect(warn).toHaveBeenCalledWith('[status-bar-worker] slow status bar measurement: 2 items, 2 measured, measure 1500ms, fit 100ms')
  } finally {
    now.mockRestore()
    warn.mockRestore()
  }
})
