import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'
import * as GetRenderer from '../GetRenderer/GetRenderer.ts'

export const applyRender = (oldState: StatusBarState, newState: StatusBarState, diffResult: readonly number[]): readonly RenderCommand[] => {
  const commands: RenderCommand[] = []
  for (const item of diffResult) {
    const fn = GetRenderer.getRenderer(item)
    const result = fn(oldState, newState)
    if (result.length > 0) {
      commands.push(result as RenderCommand)
    }
  }
  return commands
}
