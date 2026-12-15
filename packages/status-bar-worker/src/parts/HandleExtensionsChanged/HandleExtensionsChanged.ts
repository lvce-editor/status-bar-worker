import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as GetStatusBarItems from '../GetStatusBarItems/GetStatusBarItems.ts'
import * as InputName from '../InputName/InputName.ts'
import * as ProgressItems from '../ProgressItems/ProgressItems.ts'

const refreshVersions: Record<number, number> = Object.create(null)

export const handleExtensionsChanged = async (state: StatusBarState): Promise<StatusBarState> => {
  const { applicationId, assetDir, errorCount, platform, statusBarItemsLeft, uid, warningCount } = state
  const refreshVersion = (refreshVersions[uid] || 0) + 1
  refreshVersions[uid] = refreshVersion
  // TODO requery status bar items
  const statusBarItems = await GetStatusBarItems.getStatusBarItems({
    applicationId,
    assetDir,
    builtinNotificationsEnabled: false,
    builtinProblemsEnabled: false,
    errorCount,
    platform,
    showItems: true,
    warningCount,
  })
  if (refreshVersions[uid] !== refreshVersion) {
    return state
  }
  const builtinProblemsItem = statusBarItemsLeft.find((item) => item.name === InputName.Problems)
  return {
    ...state,
    statusBarItemsLeft: ProgressItems.withProgressItems(builtinProblemsItem ? [...statusBarItems, builtinProblemsItem] : statusBarItems),
  }
}
