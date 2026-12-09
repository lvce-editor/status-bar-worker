import { LazyTransferMessagePortRpcParentSmall } from '@lvce-editor/rpc'
import { CacheWorker, RendererWorker } from '@lvce-editor/rpc-registry'

export const initializeCacheWorker = async (): Promise<void> => {
  const rpc = await LazyTransferMessagePortRpcParentSmall.create({
    commandMap: {},
    async send(port): Promise<void> {
      try {
        await RendererWorker.sendMessagePortToCacheWorker(port)
      } catch (error) {
        // the lazy rpc caches a failed connection, so replace it to allow a later retry
        await initializeCacheWorker()
        throw error
      }
    },
  })
  CacheWorker.set(rpc)
}
