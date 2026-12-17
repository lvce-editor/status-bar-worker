import * as ViewletRegistry from '@lvce-editor//viewlet-registry'
import type { StatusBarState } from '../StatusBarState/StatusBarState.ts'

const registry = ViewletRegistry.create<StatusBarState>()

export const { clear, get, getCommandIds, getKeys, registerCommands, set, wrapCommand, wrapGetter, wrapSerialAsyncCommand } = registry
