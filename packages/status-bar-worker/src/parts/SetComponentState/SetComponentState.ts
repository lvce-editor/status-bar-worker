import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as StatusBarStates from '../StatusBarStates/StatusBarStates.ts'

const applyComponentState = (currentState: StatusBarState, state: StatusBarState): StatusBarState => {
  // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- state arrives over RPC from callers that are not type-checked
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    throw new TypeError('Status Bar state must be an object')
  }
  const { uid } = state
  const { uid: currentUid } = currentState
  if (uid !== currentUid) {
    throw new Error(`Status Bar state uid must remain ${currentUid}`)
  }
  return state
}

export const setComponentState = StatusBarStates.wrapCommand(applyComponentState)
