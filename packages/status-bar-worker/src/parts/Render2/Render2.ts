import { ViewletCommand } from '@lvce-editor/constants'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as Diff from '../Diff/Diff.ts'
import * as DiffType from '../DiffType/DiffType.ts'
import * as GetVisibleStatusBarItems from '../GetVisibleStatusBarItems/GetVisibleStatusBarItems.ts'
import * as StatusBarStates from '../StatusBarStates/StatusBarStates.ts'

// Focus depends on what renderer worker does with other views, so it is applied when renderer worker commits it.
const isFocusCommand = (command: RenderCommand): boolean => command[0].toLowerCase().includes('focus')

const renderDirect = async (uid: number, commands: readonly RenderCommand[], applyIfMounted: boolean): Promise<readonly RenderCommand[]> => {
  const rendererWorkerCommands = commands.filter((command) => command[0] === ViewletCommand.SetFocusContext)
  const rendererProcessCommands = commands.filter((command) => command[0] !== ViewletCommand.SetFocusContext)
  if (rendererProcessCommands.length === 0) {
    return rendererWorkerCommands
  }
  const transactionId: number = await RendererProcess.invoke('Viewlet.queueCommands', uid, rendererProcessCommands, applyIfMounted)
  if (transactionId === 0) {
    // Already applied, or applied together with an earlier batch that is waiting for its commit.
    return rendererWorkerCommands
  }
  return [...rendererWorkerCommands, ['Viewlet.commitPending', uid, transactionId]]
}

export const render2 = async (uid: number, _diffResult: readonly number[]): Promise<readonly RenderCommand[]> => {
  let current = StatusBarStates.get(uid)
  let { newState } = current
  while (true) {
    const measuredState = await GetVisibleStatusBarItems.getVisibleStatusBarItems(newState)
    const latest = StatusBarStates.get(uid)
    const { newState: latestState } = latest
    if (latestState === newState) {
      current = latest
      newState = measuredState
      StatusBarStates.set(uid, current.oldState, newState)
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
  StatusBarStates.set(uid, newState, newState)
  if (!RendererProcess.isConnected()) {
    return commands
  }
  // Until the first render has created the DOM, the renderer process has not mounted this view,
  // so the batch is committed. Later updates only change the content of the mounted view, unless they also change focus.
  const applyIfMounted = false && !oldState.initial && !commands.some(isFocusCommand)
  return renderDirect(uid, commands, applyIfMounted)
}
