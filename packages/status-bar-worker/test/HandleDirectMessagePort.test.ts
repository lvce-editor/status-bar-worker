import { expect, jest, test } from '@jest/globals'
import { createMockRpc, PlainMessagePortRpcParent } from '@lvce-editor/rpc'
import { RendererProcess as RendererProcessRegistry, RendererWorker, RendererProcess } from '@lvce-editor/rpc-registry'
import { handleDirectMessagePort } from '../src/parts/HandleDirectMessagePort/HandleDirectMessagePort.ts'

test('direct message port dispatches viewlet commands through the command map', async () => {
  const { port1, port2 } = new MessageChannel()
  const rendererProcessRpc = await PlainMessagePortRpcParent.create({
    commandMap: {},
    messagePort: port1,
  })
  const requestRender = jest.fn(async (_uid: number) => {})
  RendererWorker.set(
    Object.assign(
      createMockRpc({
        commandMap: {
          'Viewlet.requestRender': requestRender,
        },
      }),
      { dispose: jest.fn() },
    ),
  )

  await handleDirectMessagePort(port2)

  expect(RendererProcess.isConnected()).toBe(true)
  await rendererProcessRpc.invoke('Viewlet.executeViewletCommand', 7, 'supportsEditorStatusDeltas')
  expect(requestRender).toHaveBeenCalledWith(7)
  await expect(rendererProcessRpc.invoke('Viewlet.executeViewletCommand', 7, 'missing')).rejects.toThrow('Viewlet command not found: missing')

  await RendererProcessRegistry.dispose()
  await RendererWorker.dispose()
  await rendererProcessRpc.dispose()
})
