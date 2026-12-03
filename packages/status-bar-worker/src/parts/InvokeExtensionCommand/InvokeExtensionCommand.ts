import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'

export const invokeExtensionCommand = <T = unknown>(applicationId: string | undefined, command: string, ...args: readonly unknown[]): Promise<T> => {
  if (applicationId !== undefined) {
    return ExtensionManagementWorker.invoke('Extensions.invokeForApplication', applicationId, command, ...args)
  }
  return ExtensionManagementWorker.invoke(command, ...args)
}
