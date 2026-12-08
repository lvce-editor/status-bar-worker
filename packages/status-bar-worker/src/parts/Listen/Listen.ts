import { LazyTransferMessagePortRpcParentSmall, WebWorkerRpcClientSmall } from '@lvce-editor/rpc'
import { CacheWorker, RendererWorker, TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import * as CommandMap from '../CommandMap/CommandMap.ts'
import { initializeMenuWorker } from '../InitializeMenuWorker/InitializeMenuWorker.ts'
import { initializeQuickPickWorker } from '../InitializeQuickPickWorker/InitializeQuickPickWorker.ts'
import { registerCommands } from '../StatusBarStates/StatusBarStates.ts'

const registerCacheWorker = async (): Promise<void> => {
  const lazyRpc = await LazyTransferMessagePortRpcParentSmall.create({
    commandMap: {},
    async send(port): Promise<void> {
      try {
        await RendererWorker.sendMessagePortToCacheWorker(port)
      } catch (error) {
        await registerCacheWorker()
        throw error
      }
    },
  })
  CacheWorker.set(lazyRpc)
}

const initializeRendererWorker = async (): Promise<void> => {
  const rpc = await WebWorkerRpcClientSmall.create({
    commandMap: CommandMap.commandMap,
  })
  RendererWorker.set(rpc)
}

const initializeTextMeasurementWorker = async (): Promise<void> => {
  const rpc = await LazyTransferMessagePortRpcParentSmall.create({
    commandMap: {},
    send: RendererWorker.sendMessagePortToTextMeasurementWorker,
  })
  TextMeasurementWorker.set(rpc)
}

export const listen = async (): Promise<void> => {
  registerCommands(CommandMap.commandMap)
  await Promise.all([
    initializeRendererWorker(),
    initializeQuickPickWorker(),
    initializeMenuWorker(),
    initializeTextMeasurementWorker(),
    registerCacheWorker(),
  ])
}
