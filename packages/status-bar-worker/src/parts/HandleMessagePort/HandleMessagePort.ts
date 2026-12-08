import { PlainMessagePortRpcSmall } from '@lvce-editor/rpc'
import { RendererWorker, RendererProcess } from '@lvce-editor/rpc-registry'
import { handleEditorStatusChangedAll } from '../HandleEditorStatusChangedAll/HandleEditorStatusChangedAll.ts'
import { handleEditorStatusVisibilityChangedAll } from '../HandleEditorStatusVisibilityChangedAll/HandleEditorStatusVisibilityChangedAll.ts'
import { supportsApplicationEditorStatus } from '../SupportsApplicationEditorStatus/SupportsApplicationEditorStatus.ts'
import { supportsEditorStatusDeltas } from '../SupportsEditorStatusDeltas/SupportsEditorStatusDeltas.ts'

export const handleMessagePort = async (
  port: MessagePort,
  viewletCommandMap: Readonly<Record<string, unknown>>,
  setAsRendererProcess = true,
): Promise<void> => {
  const executeViewletCommand = async (uid: number, command: string, ...args: readonly unknown[]): Promise<void> => {
    const fn = viewletCommandMap[`StatusBar.${command}`]
    if (typeof fn !== 'function') {
      throw new TypeError(`Viewlet command not found: ${command}`)
    }
    await fn(uid, ...args)
    await RendererWorker.invoke('Viewlet.requestRender', uid)
  }

  const rpc = await PlainMessagePortRpcSmall.create({
    commandMap: {
      'StatusBar.handleEditorStatusChanged': handleEditorStatusChangedAll,
      'StatusBar.handleEditorStatusVisibilityChanged': handleEditorStatusVisibilityChangedAll,
      'StatusBar.supportsApplicationEditorStatus': supportsApplicationEditorStatus,
      'StatusBar.supportsEditorStatusDeltas': supportsEditorStatusDeltas,
      'Viewlet.executeViewletCommand': executeViewletCommand,
    },
    messagePort: port,
  })
  if (setAsRendererProcess) {
    RendererProcess.set(rpc)
  }
}
