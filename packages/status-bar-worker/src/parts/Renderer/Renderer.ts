import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'

export interface Renderer {
  (oldState: StatusBarState, newState: StatusBarState): RenderCommand | readonly []
}
