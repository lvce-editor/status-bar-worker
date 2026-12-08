import { RendererWorker } from '@lvce-editor/rpc-registry'

export const get = async <T = unknown>(key: string): Promise<T> => {
  return RendererWorker.getPreference(key) as Promise<T>
}

export const getMany = async <T = unknown>(keys: readonly string[]): Promise<readonly T[]> => {
  return RendererWorker.invoke('Preferences.getMany', keys) as Promise<readonly T[]>
}
