import { LazyTransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { RendererWorker, CacheWorker } from '@lvce-editor/rpc-registry'
import * as MenuWorker from '../MenuWorker/MenuWorker.ts'

export const initializeMenuWorker = async (): Promise<void> => {
  const rpc = await LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    async send(port) {
      await RendererWorker.invokeAndTransfer('SendMessagePortToExtensionHostWorker.sendMessagePortToMenuWorker', port)
    },
  })
  MenuWorker.set(rpc)
}



export const initializeCacheWorker = async (): Promise<void> => {
  const lazyRpc = await LazyTransferMessagePortRpcParent.create({
    commandMap: {},
    async send(port): Promise<void> {

      await RendererWorker.sendMessagePortToCacheWorker(port)

    }
  })
  CacheWorker.set(lazyRpc)
}
