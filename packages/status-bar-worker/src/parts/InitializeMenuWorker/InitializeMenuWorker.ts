import { LazyTransferMessagePortRpcParentSmall } from '@lvce-editor/rpc'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as MenuWorker from '../MenuWorker/MenuWorker.ts'

export const initializeMenuWorker = async (): Promise<void> => {
  const rpc = await LazyTransferMessagePortRpcParentSmall.create({
    commandMap: {},
    async send(port) {
      await RendererWorker.invokeAndTransfer('SendMessagePortToExtensionHostWorker.sendMessagePortToMenuWorker', port)
    },
  })
  MenuWorker.set(rpc)
}
