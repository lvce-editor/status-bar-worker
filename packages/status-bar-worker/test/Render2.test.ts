import { beforeEach, expect, jest, test } from '@jest/globals'
import { createMockRpc } from '@lvce-editor/rpc'
import { RendererProcess } from '@lvce-editor/rpc-registry'
import type { RenderCommand } from '../src/parts/RenderCommand/RenderCommand.ts'
import type { StatusBarItem } from '../src/parts/StatusBarItem/StatusBarItem.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as Render2 from '../src/parts/Render2/Render2.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStates from '../src/parts/StatusBarStates/StatusBarStates.ts'

beforeEach(() => {
  StatusBarStates.clear()
})

const item = (value: string): StatusBarItem => ({
  ariaLabel: value,
  command: '',
  elements: [{ type: StatusBarItemElementType.Text, value }],
  enabled: true,
  extensionId: '',
  isError: false,
  name: 'cursor',
  providerId: '',
  tooltip: value,
})

test('render2 returns renderer commands when no direct renderer is connected', async () => {
  const uid = 1
  const oldState = createDefaultState()
  const newState = { ...oldState, initial: false, uid }
  StatusBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])
  expect(result[0][0]).toBe('Viewlet.setDom2')
  expect(result[0][1]).toBe(uid)
})

test('render2 queues renderer commands and returns a lightweight commit marker', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly RenderCommand[], _applyIfMounted: boolean) => 17)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 2
  const oldState = createDefaultState()
  const newState = { ...oldState, initial: false, uid }
  StatusBarStates.set(uid, oldState, newState)

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, [expect.arrayContaining(['Viewlet.setDom2', uid])], false)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 17]])
})

test('render2 applies a content update of a mounted view directly', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly RenderCommand[], _applyIfMounted: boolean) => 0)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 4
  const oldState = { ...createDefaultState(), initial: false, uid }
  StatusBarStates.set(uid, oldState, { ...oldState, statusBarItemsRight: [item('Col 1')] })

  const result = await Render2.render2(uid, [DiffType.RenderIncremental])

  expect(queueCommands).toHaveBeenCalledWith(uid, [expect.arrayContaining(['Viewlet.setTreePatches', uid])], true)
  expect(result).toStrictEqual([])
})

test('render2 commits a content update when the renderer process does not apply it immediately', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly RenderCommand[], _applyIfMounted: boolean) => 43)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 5
  const oldState = { ...createDefaultState(), initial: false, uid }
  StatusBarStates.set(uid, oldState, { ...oldState, statusBarItemsRight: [item('Col 1')] })

  const result = await Render2.render2(uid, [DiffType.RenderIncremental])

  expect(queueCommands).toHaveBeenCalledWith(uid, [expect.arrayContaining(['Viewlet.setTreePatches', uid])], true)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 43]])
})

test('render2 commits the first render of a view even when it is mounted', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly RenderCommand[], _applyIfMounted: boolean) => 47)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 6
  const oldState = { ...createDefaultState(), initial: true, uid }
  StatusBarStates.set(uid, oldState, { ...oldState, initial: false, statusBarItemsRight: [item('Col 1')] })

  const result = await Render2.render2(uid, [DiffType.RenderItems])

  expect(queueCommands).toHaveBeenCalledWith(uid, [expect.arrayContaining(['Viewlet.setDom2', uid])], false)
  expect(result).toStrictEqual([['Viewlet.commitPending', uid, 47]])
})

test('render2 skips queueCommands when there are no renderer commands', async () => {
  const queueCommands = jest.fn((_uid: number, _commands: readonly unknown[]) => 17)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const uid = 3
  const state = { ...createDefaultState(), initial: false, uid }
  StatusBarStates.set(uid, state, state)

  const result = await Render2.render2(uid, [])

  expect(queueCommands).not.toHaveBeenCalled()
  expect(result).toStrictEqual([])
})

test('render2 advances the snapshot for repeated out-of-band changes and reversions', async () => {
  const uid = 10
  const queued: (readonly RenderCommand[])[] = []
  const queueCommands = jest.fn((_uid: number, commands: readonly RenderCommand[]) => {
    queued.push(commands)
    return queued.length
  })
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const initial = { ...createDefaultState(), uid }
  StatusBarStates.set(uid, initial, { ...initial, initial: false, statusBarItemsRight: [item('Col 1')] })
  await Render2.render2(uid, [DiffType.RenderIncremental])
  for (const value of ['Col 2', 'Col 1', 'Col 3']) {
    const { newState, oldState } = StatusBarStates.get(uid)
    StatusBarStates.set(uid, oldState, { ...newState, statusBarItemsRight: [item(value)] })
    await Render2.render2(uid, [])
    const commands = queued.at(-1)!
    expect(commands[0][0]).toBe('Viewlet.setTreePatches')
    expect(commands[0][2]).toContainEqual(expect.objectContaining({ value }))
  }
})

test('render2 does not apply old-tree patches after a full replacement', async () => {
  const uid = 11
  const queueCommands = jest.fn((_uid: number, _commands: readonly RenderCommand[]) => 1)
  RendererProcess.set(createMockRpc({ commandMap: { 'Viewlet.queueCommands': queueCommands } }))
  const oldState = { ...createDefaultState(), initial: false, uid }
  const item = {
    ariaLabel: 'New',
    command: '',
    elements: [{ type: StatusBarItemElementType.Text, value: 'New' }],
    enabled: true,
    extensionId: '',
    isError: false,
    name: 'new',
    providerId: '',
    tooltip: '',
  }
  StatusBarStates.set(uid, oldState, { ...oldState, statusBarItemsRight: [item] })
  await Render2.render2(uid, [DiffType.RenderItems])
  expect(queueCommands.mock.calls[0][1]).toHaveLength(1)
  expect(queueCommands.mock.calls[0][1][0][0]).toBe('Viewlet.setDom2')
})
