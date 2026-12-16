import { terminate } from '@lvce-editor/viewlet-registry'
import * as StatusBar from '../Create/Create.ts'
import { diff2 } from '../Diff2/Diff2.ts'
import { getComponentDom } from '../GetComponentDom/GetComponentDom.ts'
import { getComponentState } from '../GetComponentState/GetComponentState.ts'
import * as HandleClick from '../HandleClick/HandleClick.ts'
import * as HandleContextMenu from '../HandleContextMenu/HandleContextMenu.ts'
import { handleDirectMessagePort } from '../HandleDirectMessagePort/HandleDirectMessagePort.ts'
import { handleEditorStatusChangedAll } from '../HandleEditorStatusChangedAll/HandleEditorStatusChangedAll.ts'
import { handleEditorStatusVisibilityChangedAll } from '../HandleEditorStatusVisibilityChangedAll/HandleEditorStatusVisibilityChangedAll.ts'
import { handleExtensionManagementMessagePort } from '../HandleExtensionManagementMessagePort/HandleExtensionManagementMessagePort.ts'
import { handleNotificationCountChanged } from '../HandleNotificationCountChanged/HandleNotificationCountChanged.ts'
import { handleProblemsSummaryChange } from '../HandleProblemsSummaryChange/HandleProblemsSummaryChange.ts'
import * as HandleUpdateProgress from '../HandleUpdateProgress/HandleUpdateProgress.ts'
import { handleWorkspaceChangeAndRefresh } from '../HandleWorkspaceChangeAndRefresh/HandleWorkspaceChangeAndRefresh.ts'
import { hideProgress } from '../HideProgress/HideProgress.ts'
import * as ItemLeftUpdate from '../ItemLeftUpdate/ItemLeftUpdate.ts'
import * as ItemRightCreate from '../ItemRightCreate/ItemRightCreate.ts'
import * as ItemRightUpdate from '../ItemRightUpdate/ItemRightUpdate.ts'
import * as LoadContent from '../LoadContent/LoadContent.ts'
import { refreshExtensionItems } from '../RefreshExtensionItems/RefreshExtensionItems.ts'
import { render2 } from '../Render2/Render2.ts'
import { renderEventListeners } from '../RenderEventListeners/RenderEventListeners.ts'
import { resize } from '../Resize/Resize.ts'
import { saveState } from '../SaveState/SaveState.ts'
import { setComponentState } from '../SetComponentState/SetComponentState.ts'
import { showProgress } from '../ShowProgress/ShowProgress.ts'
import { getCommandIds, wrapCommand, wrapGetter } from '../StatusBarStates/StatusBarStates.ts'
import { supportsApplicationEditorStatus } from '../SupportsApplicationEditorStatus/SupportsApplicationEditorStatus.ts'
import { supportsEditorStatusDeltas } from '../SupportsEditorStatusDeltas/SupportsEditorStatusDeltas.ts'
import * as ToggleItemVisibility from '../ToggleItemVisibility/ToggleItemVisibility.ts'

export const commandMap = {
  'StatusBar.create': StatusBar.create,
  'StatusBar.diff2': diff2,
  'StatusBar.getCommandIds': getCommandIds,
  'StatusBar.getComponentDom': getComponentDom,
  'StatusBar.getComponentState': getComponentState,
  'StatusBar.handleChange': refreshExtensionItems,
  'StatusBar.handleClick': wrapCommand(HandleClick.handleClick),
  'StatusBar.handleContextMenu': wrapCommand(HandleContextMenu.handleContextMenu),
  'StatusBar.handleEditorStatusChanged': handleEditorStatusChangedAll,
  'StatusBar.handleEditorStatusVisibilityChanged': handleEditorStatusVisibilityChangedAll,
  'StatusBar.handleExtensionManagementMessagePort': handleExtensionManagementMessagePort,
  'StatusBar.handleExtensionsChanged': refreshExtensionItems,
  'StatusBar.handleItemsChanged': refreshExtensionItems,
  'StatusBar.handleMessagePort': handleDirectMessagePort,
  'StatusBar.handleNotificationCountChanged': wrapCommand(handleNotificationCountChanged),
  'StatusBar.handleProblemsSummaryChange': wrapCommand(handleProblemsSummaryChange),
  'StatusBar.handleUpdateProgress': wrapCommand(HandleUpdateProgress.handleUpdateProgress),
  'StatusBar.handleWorkspaceChange': handleWorkspaceChangeAndRefresh,
  'StatusBar.hideProgress': wrapCommand(hideProgress),
  'StatusBar.itemLeftUpdate': wrapCommand(ItemLeftUpdate.itemLeftUpdate),
  'StatusBar.itemRightCreate': wrapCommand(ItemRightCreate.itemRightCreate),
  'StatusBar.itemRightUpdate': wrapCommand(ItemRightUpdate.itemRightUpdate),
  'StatusBar.loadContent': wrapCommand(LoadContent.loadContent),
  'StatusBar.render2': render2,
  'StatusBar.renderEventListeners': renderEventListeners,
  'StatusBar.resize': wrapCommand(resize),
  'StatusBar.saveState': wrapGetter(saveState),
  'StatusBar.setComponentState': setComponentState,
  'StatusBar.showProgress': wrapCommand(showProgress),
  'StatusBar.supportsApplicationEditorStatus': supportsApplicationEditorStatus,
  'StatusBar.supportsEditorStatusDeltas': supportsEditorStatusDeltas,
  'StatusBar.terminate': terminate,
  'StatusBar.toggleItemVisibility': wrapCommand(ToggleItemVisibility.toggleItemVisibility),
}
