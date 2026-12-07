import { LazyTransferMessagePortRpcParent } from '@lvce-editor/rpc'
import { CacheWorker, RendererWorker } from '@lvce-editor/rpc-registry'
import * as CommandMap from '../CommandMap/CommandMap.ts'
import { initializeMenuWorker, initializeCacheWorker } from '../InitializeMenuWorker/InitializeMenuWorker.ts'
import { initializeQuickPickWorker } from '../InitializeQuickPickWorker/InitializeQuickPickWorker.ts'
import { registerCommands } from '../StatusBarStates/StatusBarStates.ts'



export const listen = async (): Promise<void> => {
  registerCommands(CommandMap.commandMap)
  await Promise.all([
    RendererWorker.initializeRendererWorkerForWorker(CommandMap.commandMap),
    initializeQuickPickWorker(),
    initializeMenuWorker(),
    RendererWorker.initializeTextMeasurementWorker(),
    initializeCacheWorker(),
  ])
}
