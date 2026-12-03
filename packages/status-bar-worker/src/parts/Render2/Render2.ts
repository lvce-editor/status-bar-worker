import { ViewletCommand } from '@lvce-editor/constants'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as Diff from '../Diff/Diff.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as GetVisibleStatusBarItems from '../GetVisibleStatusBarItems/GetVisibleStatusBarItems.ts'
import * as RendererProcess from '../RendererProcess/RendererProcess.ts'
import * as SourceControlStates from '../StatusBarStates/StatusBarStates.ts'

const renderDirect = async (uid: number, commands: readonly RenderCommand[]): Promise<readonly RenderCommand[]> => {
  const rendererWorkerCommands = commands.filter((command) => command[0] === ViewletCommand.SetFocusContext)
  const rendererProcessCommands = commands.filter((command) => command[0] !== ViewletCommand.SetFocusContext)
  if (rendererProcessCommands.length === 0) {
    return rendererWorkerCommands
  }
  const transactionId = await RendererProcess.invoke<number>('Viewlet.queueCommands', uid, rendererProcessCommands)
  return [...rendererWorkerCommands, ['Viewlet.commitPending', uid, transactionId]]
}

export const render2 = async (uid: number, _diffResult: readonly number[]): Promise<readonly RenderCommand[]> => {
  let current = SourceControlStates.get(uid)
  let { newState } = current
  while (true) {
    const measuredState = await GetVisibleStatusBarItems.getVisibleStatusBarItems(newState)
    const latest = SourceControlStates.get(uid)
    const { newState: latestState } = latest
    if (latestState === newState) {
      current = latest
      newState = measuredState
      SourceControlStates.set(uid, current.oldState, newState)
      break
    }
    newState = latestState
  }
  const changed = [...new Set([..._diffResult, ...Diff.diff(current.oldState, newState)])]
  // A full replacement already includes every change; do not patch its new tree
  // using paths calculated against the old tree.
  const diffResult = changed.includes(DiffType.RenderItems) ? changed.filter((type) => type !== DiffType.RenderIncremental) : changed
  const { oldState } = current
  const commands = ApplyRender.applyRender(oldState, newState, diffResult)
  // Advance synchronously: subsequent out-of-band updates must diff against
  // the DOM commands just generated, including updates that revert a value.
  SourceControlStates.set(uid, newState, newState)
  if (!RendererProcess.isConnected()) {
    return commands
  }
  return renderDirect(uid, commands)
}
