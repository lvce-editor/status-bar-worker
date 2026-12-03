import { RendererWorker } from '@lvce-editor/rpc-registry'

export const get = async <T = unknown>(key: string): Promise<T> => {
  return RendererWorker.getPreference(key) as Promise<T>
}
