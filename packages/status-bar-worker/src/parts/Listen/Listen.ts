import { LazyTransferMessagePortRpcParentSmall, WebWorkerRpcClientSmall } from '@lvce-editor/rpc'
import { RendererWorker, TextMeasurementWorker } from '@lvce-editor/rpc-registry'
import * as CommandMap from '../CommandMap/CommandMap.ts'
import { initializeCacheWorker } from '../InitializeCacheWorker/InitializeCacheWorker.ts'
import { initializeMenuWorker } from '../InitializeMenuWorker/InitializeMenuWorker.ts'
import { initializeQuickPickWorker } from '../InitializeQuickPickWorker/InitializeQuickPickWorker.ts'
import { registerCommands } from '../StatusBarStates/StatusBarStates.ts'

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
    initializeCacheWorker(),
  ])
}
