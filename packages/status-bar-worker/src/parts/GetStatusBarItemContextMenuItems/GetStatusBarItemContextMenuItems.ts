import type { ContextMenuProps } from '../ContextMenuProps/ContextMenuProps.ts'
import { invokeExtensionCommand } from '../InvokeExtensionCommand/InvokeExtensionCommand.ts'

export const getStatusBarItemContextMenuItems = async (
  extensionId: string,
  providerId: string,
  applicationId?: string,
): Promise<NonNullable<ContextMenuProps['contextMenuItems']>> => {
  try {
    return await invokeExtensionCommand<NonNullable<ContextMenuProps['contextMenuItems']>>(
      applicationId,
      'Extensions.getStatusBarItemContextMenuItems',
      extensionId,
      providerId,
    )
  } catch {
    return []
  }
}
