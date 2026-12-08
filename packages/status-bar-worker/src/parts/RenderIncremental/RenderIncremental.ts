import { diffTree } from '@lvce-editor/virtual-dom-worker'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import { getStatusBarVirtualDom } from '../GetStatusBarVirtualDom/GetStatusBarVirtualDom.ts'
import { renderItems } from '../RenderItems/RenderItems.ts'

// Unlike Viewlet.setPatches, this command never treats a single Add patch
// as a complete render, so diffTree output can be applied as is.
const SetTreePatches = 'Viewlet.setTreePatches'

export const renderIncremental = (oldState: StatusBarState, newState: StatusBarState): RenderCommand | readonly [] => {
  if (oldState.initial) {
    return renderItems(oldState, newState)
  }
  const oldDom = getStatusBarVirtualDom(oldState.visibleStatusBarItemsLeft, oldState.visibleStatusBarItemsRight)
  const newDom = getStatusBarVirtualDom(newState.visibleStatusBarItemsLeft, newState.visibleStatusBarItemsRight)
  const patches = diffTree(oldDom, newDom)
  if (patches.length === 0) {
    return []
  }
  return [SetTreePatches, newState.uid, patches]
}
