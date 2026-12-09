import { handleWorkspaceChange } from '../HandleWorkspaceChange/HandleWorkspaceChange.ts'
import { refreshExtensionItems } from '../RefreshExtensionItems/RefreshExtensionItems.ts'
import { wrapCommand } from '../StatusBarStates/StatusBarStates.ts'

const activateOnWorkspaceChange = wrapCommand<[string]>(handleWorkspaceChange)

export const handleWorkspaceChangeAndRefresh = async (uid: number, workspacePath: string): Promise<void> => {
  await activateOnWorkspaceChange(uid, workspacePath)
  await refreshExtensionItems(uid)
}
