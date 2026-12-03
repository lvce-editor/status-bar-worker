import type { Rpc } from '@lvce-editor/rpc'
import { RendererProcess as RendererProcessRegistry } from '@lvce-editor/rpc-registry'

const state = {
  connected: false,
}

export const isConnected = (): boolean => {
  const { connected } = state
  return connected
}

export const invoke = <T = unknown>(method: string, ...params: readonly unknown[]): Promise<T> => {
  return RendererProcessRegistry.invoke(method, ...params)
}

export const set = (rpc: Rpc): void => {
  RendererProcessRegistry.set(rpc)
  state.connected = true
}
