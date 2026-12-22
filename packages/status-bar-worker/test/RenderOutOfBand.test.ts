import { beforeEach, expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { diff2 } from '../src/parts/Diff2/Diff2.ts'
import { render2 } from '../src/parts/Render2/Render2.ts'
import { renderOutOfBand } from '../src/parts/RenderOutOfBand/RenderOutOfBand.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

beforeEach(() => {
  StatusBarStates.clear()
})

const notification: StatusBarItem = {
  ariaLabel: '',
  command: '',
  elements: [],
  enabled: true,
  extensionId: '',
  isError: false,
  name: 'Notifications',
  providerId: '',
  tooltip: '',
}

test('an out-of-band update between loadContent and the load render keeps the first render a full render', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  const sendMultiple = jest.fn()
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands, 'Viewlet.sendMultiple': sendMultiple } }))
  const uid = 51
  const created = { ...createDefaultState(), uid }
  // loadContent has finished, but the viewlet manager has not called diff2/render2 yet.
  const loaded = { ...created, initial: false, statusBarItemsRight: [notification] }
  StatusBarStates.set(uid, created, loaded)

  await renderOutOfBand(uid)

  expect(queueCommands).not.toHaveBeenCalled()
  expect(sendMultiple).not.toHaveBeenCalled()
  expect(StatusBarStates.get(uid).oldState).toBe(created)

  const diffResult = diff2(uid)
  expect(diffResult).not.toHaveLength(0)
  await render2(uid, diffResult)
  expect(queueCommands).toHaveBeenCalledTimes(1)
  const [, commands] = queueCommands.mock.calls[0] as [number, readonly (readonly unknown[])[]]
  expect(commands.map((command) => command[0])).toStrictEqual(['Viewlet.setDom2'])
})

test('renders out of band after the load render', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  const sendMultiple = jest.fn()
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands, 'Viewlet.sendMultiple': sendMultiple } }))
  const uid = 52
  const rendered = { ...createDefaultState(), initial: false, uid }
  StatusBarStates.set(uid, rendered, { ...rendered, statusBarItemsRight: [notification] })

  await renderOutOfBand(uid)

  expect(queueCommands).toHaveBeenCalledTimes(1)
  const [, commands] = queueCommands.mock.calls[0] as [number, readonly (readonly unknown[])[]]
  expect(commands.map((command) => command[0])).toStrictEqual(['Viewlet.setTreePatches'])
  expect(sendMultiple).toHaveBeenCalledWith([['Viewlet.commitPending', uid, 17]])
})
