import { RendererProcess } from '@lvce-editor/rpc-registry'
import { diff2 } from '../Diff2/Diff2.ts'
import { render2 } from '../Render2/Render2.ts'
import * as StatusBarStates from '../StatusBarStates/StatusBarStates.ts'

export const renderOutOfBand = async (uid: number): Promise<void> => {
  if (!RendererProcess.isConnected()) {
    return
  }
  const { newState, oldState } = StatusBarStates.get(uid)
  // Until the viewlet's own render2 has produced the first full DOM, the renderer has
  // not mounted this instance. Rendering out of band here would send that full DOM to
  // an unmounted viewlet and advance oldState, so the load render would find no changes
  // and the status bar root would never appear. The pending load render includes this update.
  if (newState.initial || oldState.initial) {
    return
  }
  const diffResult = diff2(uid)
  if (diffResult.length === 0) {
    return
  }
  const commands = await render2(uid, diffResult)
  if (commands.length === 0) {
    return
  }
  await RendererProcess.invoke('Viewlet.sendMultiple', commands)
}
