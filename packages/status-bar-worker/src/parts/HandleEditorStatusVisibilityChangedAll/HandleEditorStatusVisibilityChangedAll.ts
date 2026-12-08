import * as EditorStatusState from '../EditorStatusState/EditorStatusState.ts'
import { handleEditorStatusVisibilityChanged } from '../HandleEditorStatusVisibilityChanged/HandleEditorStatusVisibilityChanged.ts'
import { renderOutOfBand } from '../RenderOutOfBand/RenderOutOfBand.ts'
import * as StatusBarStates from '../StatusBarStates/StatusBarStates.ts'

export const handleEditorStatusVisibilityChangedAll = async (visible: boolean, applicationId?: string): Promise<void> => {
  if (EditorStatusState.isVisible(applicationId) === visible) {
    return
  }
  EditorStatusState.setVisible(applicationId, visible)
  const changedUids: number[] = []
  for (const uid of StatusBarStates.getKeys()) {
    const { newState, oldState } = StatusBarStates.get(uid)
    if (newState.applicationId !== applicationId) {
      continue
    }
    const newerState = handleEditorStatusVisibilityChanged(newState, visible)
    if (newState === newerState || oldState === newerState) {
      continue
    }
    StatusBarStates.set(uid, oldState, newerState)
    changedUids.push(uid)
  }
  await Promise.all(changedUids.map(renderOutOfBand))
}
