import { expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import * as FitItems from '../src/parts/FitItems/FitItems.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

const createItem = (name: string): StatusBarItem => ({
  ariaLabel: name,
  command: '',
  elements: [{ type: StatusBarItemElementType.Text, value: name }],
  enabled: true,
  extensionId: '',
  isError: false,
  name,
  providerId: '',
  tooltip: name,
})

test('returns no items and zero used width for empty input', () => {
  expect(FitItems.fitItems([], [], 100)).toStrictEqual({ items: [], usedWidth: 0 })
})

test('keeps every item and sums their widths when everything fits', () => {
  const a = createItem('a')
  const b = createItem('b')
  expect(FitItems.fitItems([a, b], [10, 20], 100)).toStrictEqual({ items: [a, b], usedWidth: 30 })
})

test('keeps an item whose width exactly equals the remaining space', () => {
  const a = createItem('a')
  const b = createItem('b')
  expect(FitItems.fitItems([a, b], [30, 30], 60)).toStrictEqual({ items: [a, b], usedWidth: 60 })
})

test('keeps no items when available width is zero or negative', () => {
  const a = createItem('a')
  expect(FitItems.fitItems([a], [10], 0)).toStrictEqual({ items: [], usedWidth: 0 })
  expect(FitItems.fitItems([a], [10], -5)).toStrictEqual({ items: [], usedWidth: 0 })
})

test('skips a wide item and still keeps a later narrower item that fits, preserving order', () => {
  const a = createItem('a')
  const b = createItem('b')
  const c = createItem('c')
  expect(FitItems.fitItems([a, b, c], [50, 40, 10], 60)).toStrictEqual({ items: [a, c], usedWidth: 60 })
})

test('keeps zero-width items even when no space is left', () => {
  const a = createItem('a')
  const b = createItem('b')
  expect(FitItems.fitItems([a, b], [0, 0], 0)).toStrictEqual({ items: [a, b], usedWidth: 0 })
})

test('counts used width only for visible items', () => {
  const a = createItem('a')
  const b = createItem('b')
  const c = createItem('c')
  expect(FitItems.fitItems([a, b, c], [20, 100, 20], 45)).toStrictEqual({ items: [a, c], usedWidth: 40 })
})
