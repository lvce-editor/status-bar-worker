import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { ViewletCommand } from '@lvce-editor/constants'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import { getStatusBarVirtualDom } from '../GetStatusBarVirtualDom/GetStatusBarVirtualDom.ts'

export const renderItems = (oldState: StatusBarState, newState: StatusBarState): readonly [string, number, readonly VirtualDomNode[]] => {
  const { uid, visibleStatusBarItemsLeft, visibleStatusBarItemsRight } = newState
  const dom = getStatusBarVirtualDom(visibleStatusBarItemsLeft, visibleStatusBarItemsRight)
  return [ViewletCommand.SetDom2, uid, dom]
}
