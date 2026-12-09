import * as HandleMessagePort from '../HandleMessagePort/HandleMessagePort.ts'

export const handleDirectMessagePort = async (port: MessagePort, setAsRendererProcess = true): Promise<void> => {
  // CommandMap references this handler while it is being defined, so the map is loaded lazily to avoid a static import cycle.
  const { commandMap } = await import('../CommandMap/CommandMap.ts')
  await HandleMessagePort.handleMessagePort(port, commandMap, setAsRendererProcess)
}
