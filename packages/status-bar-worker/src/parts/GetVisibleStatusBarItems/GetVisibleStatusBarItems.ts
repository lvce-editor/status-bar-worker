import { TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as FitItems from '../FitItems/FitItems.ts'
import * as InputName from '../InputName/InputName.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarMeasurementCache from '../StatusBarMeasurementCache/StatusBarMeasurementCache.ts'

interface TextMeasurementRequest {
  readonly persist: boolean
  readonly value: string
}

// The persistent cache saves measuring the usual few status bar items at startup. Each
// persisted text costs one Cache Storage read and one write, so only the first texts use it.
// With 100,000 extension items, persisting every width queued 100,000 writes that delayed
// unrelated Cache Storage users (for example disabling an extension) by minutes.
export const maxPersistedTextWidths = 100

const limitPersistedRequests = (requests: readonly TextMeasurementRequest[]): readonly TextMeasurementRequest[] => {
  let persistedCount = 0
  return requests.map((request) => {
    if (!request.persist) {
      return request
    }
    if (persistedCount >= maxPersistedTextWidths) {
      return { ...request, persist: false }
    }
    persistedCount++
    return request
  })
}

const measureTextWidths = async (state: StatusBarState, allRequests: readonly TextMeasurementRequest[]): Promise<readonly number[]> => {
  if (allRequests.length === 0) {
    return []
  }
  const { fallbackTextWidth, fontFamily, fontSize, measurementCacheName } = state
  const requests = limitPersistedRequests(allRequests)
  const cachedWidths = await Promise.all(
    requests.map(({ persist, value }) =>
      persist ? StatusBarMeasurementCache.getWidth(value, measurementCacheName, fontSize, fontFamily) : Promise.resolve(undefined),
    ),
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
      void StatusBarMeasurementCache.setWidth(request.value, measuredWidth, measurementCacheName, fontSize, fontFamily)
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
  readonly newlyMeasuredCount: number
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
  return { itemWidths, measuredItemWidths: updatedItemWidths, newlyMeasuredCount: unmeasuredItems.length }
}

// Reports measure and fit phase durations only when they are slow enough to matter, so
// CI logs show where the time went without adding output to normal renders.
const slowMeasurementThreshold = 1000

const warnIfSlow = (itemCount: number, newlyMeasuredCount: number, measureDuration: number, fitDuration: number): void => {
  if (measureDuration + fitDuration < slowMeasurementThreshold) {
    return
  }
  console.warn(
    `[status-bar-worker] slow status bar measurement: ${itemCount} items, ${newlyMeasuredCount} measured, measure ${Math.round(measureDuration)}ms, fit ${Math.round(fitDuration)}ms`,
  )
}

const equalItems = (left: readonly StatusBarItem[], right: readonly StatusBarItem[]): boolean => {
  return left.length === right.length && left.every((item, index) => item === right[index])
}

export const getVisibleStatusBarItems = async (state: StatusBarState): Promise<StatusBarState> => {
  const {
    hiddenItemNames,
    horizontalGroupPadding,
    statusBarItemsLeft,
    statusBarItemsRight,
    visibleStatusBarItemsLeft,
    visibleStatusBarItemsRight,
    width,
  } = state
  const innerWidth = Math.max(0, width - horizontalGroupPadding)
  // Hidden items are excluded before measurement, so they are neither fitted nor kept in the width cache.
  const hiddenNames = new Set(hiddenItemNames)
  const candidateLeft = statusBarItemsLeft.filter((item) => !hiddenNames.has(item.name))
  const candidateRight = statusBarItemsRight.filter((item) => !hiddenNames.has(item.name))
  const measureStart = performance.now()
  const { itemWidths, measuredItemWidths, newlyMeasuredCount } = await getItemWidths(state, [...candidateLeft, ...candidateRight])
  const fitStart = performance.now()
  const leftWidths = itemWidths.slice(0, candidateLeft.length)
  const rightWidths = itemWidths.slice(candidateLeft.length)
  const right = FitItems.fitItems(candidateRight, rightWidths, innerWidth)
  const left = FitItems.fitItems(candidateLeft, leftWidths, innerWidth - right.usedWidth)
  const fitEnd = performance.now()
  warnIfSlow(itemWidths.length, newlyMeasuredCount, fitStart - measureStart, fitEnd - fitStart)
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- render2 re-runs this measurement when the stored state changed while it was awaiting
    ...state,
    measuredItemWidths,
    visibleStatusBarItemsLeft: equalItems(visibleStatusBarItemsLeft, left.items) ? visibleStatusBarItemsLeft : left.items,
    visibleStatusBarItemsRight: equalItems(visibleStatusBarItemsRight, right.items) ? visibleStatusBarItemsRight : right.items,
  }
}
