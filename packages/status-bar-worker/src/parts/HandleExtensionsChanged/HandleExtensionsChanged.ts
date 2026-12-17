import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as GetStatusBarItems from '../GetStatusBarItems/GetStatusBarItems.ts'
import * as InputName from '../InputName/InputName.ts'
import * as ProgressItems from '../ProgressItems/ProgressItems.ts'

const refreshVersions: Record<number, number | undefined> = Object.create(null)
// Versions are unique across uids and refreshes, so a finished refresh can drop its entry
// without a later refresh for the same uid ever reusing its version.
let lastRefreshVersion = 0

const finishRefresh = (uid: number, refreshVersion: number): boolean => {
  if (refreshVersions[uid] !== refreshVersion) {
    return false
  }
  delete refreshVersions[uid]
  return true
}

export const handleExtensionsChanged = async (state: StatusBarState): Promise<StatusBarState> => {
  const { applicationId, assetDir, errorCount, platform, statusBarItemsLeft, uid, warningCount } = state
  lastRefreshVersion += 1
  const refreshVersion = lastRefreshVersion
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
  if (!finishRefresh(uid, refreshVersion)) {
    return state
  }
  const builtinProblemsItem = statusBarItemsLeft.find((item) => item.name === InputName.Problems)
  return {
    // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- refreshExtensionItems only merges statusBarItemsLeft from this result into the latest state
    ...state,
    statusBarItemsLeft: ProgressItems.withProgressItems(builtinProblemsItem ? [...statusBarItems, builtinProblemsItem] : statusBarItems),
  }
}
