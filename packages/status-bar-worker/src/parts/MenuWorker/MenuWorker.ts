interface WorkerRpc {
  invoke(method: string, ...args: readonly unknown[]): unknown
}

const state: { rpc: WorkerRpc | undefined } = { rpc: undefined }

export const set = (rpc: WorkerRpc): void => {
  state.rpc = rpc
}

export const invoke = (method: string, ...args: readonly unknown[]): unknown => {
  const { rpc } = state
  return rpc!.invoke(method, ...args)
}

export const registerMockRpc = (
  commandMap: Readonly<Record<string, (...args: never[]) => unknown>>,
): { invocations: unknown[][]; [Symbol.dispose]: () => void } => {
  const { rpc: oldRpc } = state
  const invocations: unknown[][] = []
  state.rpc = {
    invoke(command: string, ...args: readonly unknown[]): unknown {
      invocations.push([command, ...args])
      const handler = commandMap[command] as (...args: readonly unknown[]) => unknown
      return handler(...args)
    },
  }
  return {
    invocations,
    [Symbol.dispose](): void {
      state.rpc = oldRpc
    },
  }
}
