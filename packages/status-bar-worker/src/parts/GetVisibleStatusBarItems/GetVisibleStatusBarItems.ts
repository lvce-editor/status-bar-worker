import { TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as InputName from '../InputName/InputName.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarMeasurementCache from '../StatusBarMeasurementCache/StatusBarMeasurementCache.ts'

interface TextMeasurementRequest {
  readonly persist: boolean
  readonly value: string
}

const measureTextWidths = async (state: StatusBarState, requests: readonly TextMeasurementRequest[]): Promise<readonly number[]> => {
  if (requests.length === 0) {
    return []
  }
  const { fallbackTextWidth, fontFamily, fontSize } = state
  const cachedWidths = await Promise.all(
    requests.map(({ persist, value }) => (persist ? StatusBarMeasurementCache.getWidth(value, fontSize, fontFamily) : Promise.resolve(undefined))),
  )
  const missing = requests.filter((_, index) => cachedWidths[index] === undefined)
  if (missing.length === 0) {
    return cachedWidths as number[]
  }
  let measuredWidths: readonly number[]
  let measurementSucceeded = true
  try {
    measuredWidths = await TextMeasurementWorker.measureTextWidths(
      missing.map((request) => request.value),
      400,
      fontSize,
      fontFamily,
      0,
      false,
      0,
    )
  } catch {
    measurementSucceeded = false
    measuredWidths = missing.map(() => fallbackTextWidth)
  }
  let measuredIndex = 0
  const widths = cachedWidths.map((width) => {
    if (width !== undefined) {
      return width
    }
    const request = missing[measuredIndex]
    const measuredWidth = measuredWidths[measuredIndex++]
    if (measurementSucceeded && request.persist) {
      void StatusBarMeasurementCache.setWidth(request.value, measuredWidth, fontSize, fontFamily)
    }
    return measuredWidth
  })
  return widths
}

const getElementWidth = (
  state: StatusBarState,
  element: StatusBarItem['elements'][number],
  textWidths: readonly number[],
  textIndex: number,
): number => {
  const { iconWidth, progressWidth } = state
  switch (element.type) {
    case StatusBarItemElementType.Icon:
      return iconWidth
    case StatusBarItemElementType.Progress:
      return progressWidth
    case StatusBarItemElementType.Text:
      return textWidths[textIndex]
  }
}

interface ItemWidths {
  readonly itemWidths: readonly number[]
  readonly measuredItemWidths: ReadonlyMap<StatusBarItem, number>
}

// Widths are cached per state and keyed by item identity. The returned cache
// holds only the items passed in, so removed items do not accumulate.
const getItemWidths = async (state: StatusBarState, items: readonly StatusBarItem[]): Promise<ItemWidths> => {
  const { itemPaddingAndMargin, measuredItemWidths } = state
  const unmeasuredItems = [...new Set(items.filter((item) => !measuredItemWidths.has(item)))]
  const textRequests = unmeasuredItems.flatMap((item) =>
    item.elements
      .filter((element) => element.type === StatusBarItemElementType.Text)
      .map((element) => ({ persist: item.name !== InputName.EditorPosition, value: element.value })),
  )
  const textWidths = await measureTextWidths(state, textRequests)
  const newlyMeasured = new Map<StatusBarItem, number>()
  let textIndex = 0
  for (const item of unmeasuredItems) {
    let itemWidth = itemPaddingAndMargin
    for (const element of item.elements) {
      itemWidth += getElementWidth(state, element, textWidths, textIndex)
      if (element.type === StatusBarItemElementType.Text) {
        textIndex++
      }
    }
    newlyMeasured.set(item, itemWidth)
  }
  const updatedItemWidths = new Map<StatusBarItem, number>()
  const itemWidths = items.map((item) => {
    const width = newlyMeasured.get(item) ?? measuredItemWidths.get(item)!
    updatedItemWidths.set(item, width)
    return width
  })
  return { itemWidths, measuredItemWidths: updatedItemWidths }
}

const fitItems = (
  items: readonly StatusBarItem[],
  widths: readonly number[],
  availableWidth: number,
): { items: readonly StatusBarItem[]; usedWidth: number } => {
  const visible: StatusBarItem[] = []
  let usedWidth = 0
  for (let i = 0; i < items.length; i++) {
    const itemWidth = widths[i]
    const fits = itemWidth <= availableWidth - usedWidth
    if (!fits) {
      continue
    }

    visible.push(items[i])
    usedWidth += itemWidth
  }
  return { items: visible, usedWidth }
}

const equalItems = (left: readonly StatusBarItem[], right: readonly StatusBarItem[]): boolean => {
  return left.length === right.length && left.every((item, index) => item === right[index])
}

export const getVisibleStatusBarItems = async (state: StatusBarState): Promise<StatusBarState> => {
  const { horizontalGroupPadding, statusBarItemsLeft, statusBarItemsRight, visibleStatusBarItemsLeft, visibleStatusBarItemsRight, width } = state
  const innerWidth = Math.max(0, width - horizontalGroupPadding)
  const { itemWidths, measuredItemWidths } = await getItemWidths(state, [...statusBarItemsLeft, ...statusBarItemsRight])
  const leftWidths = itemWidths.slice(0, statusBarItemsLeft.length)
  const rightWidths = itemWidths.slice(statusBarItemsLeft.length)
  const right = fitItems(statusBarItemsRight, rightWidths, innerWidth)
  const left = fitItems(statusBarItemsLeft, leftWidths, innerWidth - right.usedWidth)
  return {
    ...state,
    measuredItemWidths,
    visibleStatusBarItemsLeft: equalItems(visibleStatusBarItemsLeft, left.items) ? visibleStatusBarItemsLeft : left.items,
    visibleStatusBarItemsRight: equalItems(visibleStatusBarItemsRight, right.items) ? visibleStatusBarItemsRight : right.items,
  }
}
