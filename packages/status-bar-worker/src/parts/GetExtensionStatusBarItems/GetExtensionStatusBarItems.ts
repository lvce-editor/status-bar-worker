import type { ExtensionStatusBarItem } from '../ToUiStatusBarItem/ToUiStatusBarItem.ts'
import { invokeExtensionCommand } from '../InvokeExtensionCommand/InvokeExtensionCommand.ts'

export const getExtensionStatusBarItems = async (
  assetDir: string,
  platform: number,
  applicationId?: string,
): Promise<readonly ExtensionStatusBarItem[]> => {
  await invokeExtensionCommand(applicationId, 'Extensions.activateByEvent', 'onStatusBarItem', assetDir, platform)
  return invokeExtensionCommand<readonly ExtensionStatusBarItem[]>(applicationId, 'Extensions.getStatusBarItems')
}
