import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'

export const resize = (state: StatusBarState, dimensions: Partial<StatusBarState>): StatusBarState => {
  return {
    ...state,
    ...dimensions,
  }
}
