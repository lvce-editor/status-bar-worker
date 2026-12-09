import { CacheWorker } from '@lvce-editor/rpc-registry'

const getCacheKey = (text: string, fontSize: number, fontFamily: string): string => {
  const parameters = [text, 400, fontSize, fontFamily, 0, false, 0]
  return `https://cache.invalid/status-bar-measurements/v1/${encodeURIComponent(JSON.stringify(parameters))}`
}

const cacheDuration = 90 * 24 * 60 * 60 * 1000

const isValidWidth = (value: unknown): value is number => {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0
}

export const getWidth = async (text: string, cacheName: string, fontSize: number, fontFamily: string): Promise<number | undefined> => {
  try {
    const item = await CacheWorker.getCacheStorageJsonItem(getCacheKey(text, fontSize, fontFamily), cacheName)
    return item && isValidWidth(item.value) ? item.value : undefined
  } catch {
    return undefined
  }
}

export const setWidth = async (text: string, width: number, cacheName: string, fontSize: number, fontFamily: string): Promise<void> => {
  try {
    const body = JSON.stringify(width)
    await CacheWorker.setCacheStorageItem(getCacheKey(text, fontSize, fontFamily), body, cacheName, {
      'Content-Length': String(new TextEncoder().encode(body).byteLength),
      'Content-Type': 'application/json',
      Expires: new Date(Date.now() + cacheDuration).toUTCString(),
    })
  } catch {
    // Cache writes are best-effort; measurements remain usable without persistence.
  }
}
