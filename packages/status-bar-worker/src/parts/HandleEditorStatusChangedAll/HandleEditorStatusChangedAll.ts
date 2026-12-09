import type { EditorStatus } from '../EditorStatus/EditorStatus.ts'
import * as EditorStatusState from '../EditorStatusState/EditorStatusState.ts'
import { handleEditorStatusChanged } from '../HandleEditorStatusChanged/HandleEditorStatusChanged.ts'
import { renderOutOfBand } from '../RenderOutOfBand/RenderOutOfBand.ts'
import * as StatusBarStates from '../StatusBarStates/StatusBarStates.ts'

export const handleEditorStatusChangedAll = async (update: Partial<EditorStatus> | undefined, applicationId?: string): Promise<void> => {
  const previous = { editorStatus: EditorStatusState.getStatus(applicationId) }
  const editorStatus = EditorStatusState.applyUpdate(applicationId, update)
  const visible = EditorStatusState.isVisible(applicationId)
  const changedUids: number[] = []
  for (const uid of StatusBarStates.getKeys()) {
    const { newState, oldState } = StatusBarStates.get(uid)
    if (newState.applicationId !== applicationId) {
      continue
    }
    const newerState = visible ? handleEditorStatusChanged(newState, editorStatus, previous) : { ...newState, editorStatus }
    if (newState === newerState || oldState === newerState) {
      continue
    }
    StatusBarStates.set(uid, oldState, newerState)
    changedUids.push(uid)
  }
  await Promise.all(changedUids.map(renderOutOfBand))
}
