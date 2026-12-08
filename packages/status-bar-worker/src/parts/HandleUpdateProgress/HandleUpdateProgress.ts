import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import type { StatusBarItemElement } from '../StatusBarItemElement/StatusBarItemElement.ts'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStrings from '../StatusBarStrings/StatusBarStrings.ts'

const itemName = 'update-progress'

export const handleUpdateProgress = (state: StatusBarState, progress: number | null | undefined): StatusBarState => {
  const { statusBarItemsLeft } = state
  const updatedStatusBarItems = statusBarItemsLeft.filter((item) => item.name !== itemName)
  if (progress === null) {
    return {
      ...state,
      statusBarItemsLeft: updatedStatusBarItems,
    }
  }
  const value = progress === undefined ? undefined : Math.max(0, Math.min(1, progress))
  const percentage = value === undefined ? undefined : Math.round(value * 100)
  const ariaLabel =
    percentage === undefined ? StatusBarStrings.updateDownloadProgress() : StatusBarStrings.updateDownloadProgressPercentage(percentage)
  const progressElement = {
    ariaLabel: StatusBarStrings.updateDownloadProgress(),
    max: 1,
    type: StatusBarItemElementType.Progress,
  }
  const elements: StatusBarItemElement[] = [{ type: StatusBarItemElementType.Text, value: StatusBarStrings.update() }]
  if (value === undefined) {
    elements.push(progressElement)
  } else {
    elements.push({ ...progressElement, value })
  }
  const item: StatusBarItem = {
    ariaLabel,
    command: '',
    elements,
    enabled: true,
    extensionId: '',
    isError: false,
    name: itemName,
    providerId: '',
    tooltip: ariaLabel,
  }
  return {
    ...state,
    statusBarItemsLeft: [...updatedStatusBarItems, item],
  }
}
