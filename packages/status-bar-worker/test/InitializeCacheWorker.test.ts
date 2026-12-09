import { expect, test } from '@jest/globals'
import { CacheWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import * as InitializeCacheWorker from '../src/parts/InitializeCacheWorker/InitializeCacheWorker.ts'

test('initializeCacheWorker sends the message port lazily', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToCacheWorker': async () => {
      throw new Error('cache worker unavailable')
    },
  })

  await InitializeCacheWorker.initializeCacheWorker()

  expect(mockRpc.invocations).toHaveLength(0)
})

test('initializeCacheWorker retries the connection after a failure', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'SendMessagePortToExtensionHostWorker.sendMessagePortToCacheWorker': async () => {
      throw new Error('cache worker unavailable')
    },
  })

  await InitializeCacheWorker.initializeCacheWorker()

  await expect(CacheWorker.invoke('Cache.test')).rejects.toThrow('cache worker unavailable')
  await expect(CacheWorker.invoke('Cache.test')).rejects.toThrow('cache worker unavailable')

  expect(mockRpc.invocations).toHaveLength(2)
  expect(mockRpc.invocations[0][0]).toBe('SendMessagePortToExtensionHostWorker.sendMessagePortToCacheWorker')
  expect(mockRpc.invocations[1][0]).toBe('SendMessagePortToExtensionHostWorker.sendMessagePortToCacheWorker')
})
