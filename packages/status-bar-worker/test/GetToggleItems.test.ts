import { expect, test } from '@jest/globals'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as GetToggleItems from '../src/parts/GetToggleItems/GetToggleItems.ts'

const createItem = (name: string, ariaLabel: string): StatusBarItem => ({
  ariaLabel,
  command: '',
  elements: [],
  enabled: true,
  extensionId: '',
  isError: false,
  name,
  providerId: '',
  tooltip: ariaLabel,
})

test('getToggleItems returns left and right items in order with checked state', () => {
  const state = {
    ...createDefaultState(),
    hiddenItemNames: ['problems'],
    statusBarItemsLeft: [createItem('git.showBranchPicker', 'main'), createItem('problems', 'Problems')],
    statusBarItemsRight: [createItem('encoding', 'Spaces: 2')],
  }
  expect(GetToggleItems.getToggleItems(state)).toStrictEqual([
    { checked: true, id: 'git.showBranchPicker', label: 'main' },
    { checked: false, id: 'problems', label: 'Problems' },
    { checked: true, id: 'encoding', label: 'Spaces: 2' },
  ])
})

test('getToggleItems deduplicates by name and falls back to the name when the label is empty', () => {
  const state = {
    ...createDefaultState(),
    statusBarItemsLeft: [createItem('a', 'first'), createItem('a', 'second'), createItem('b', '')],
  }
  expect(GetToggleItems.getToggleItems(state)).toStrictEqual([
    { checked: true, id: 'a', label: 'first' },
    { checked: true, id: 'b', label: 'b' },
  ])
})
