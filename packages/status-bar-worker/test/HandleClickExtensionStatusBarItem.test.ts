import { expect, test } from '@jest/globals'
import { ExtensionManagementWorker } from '@lvce-editor/rpc-registry'
import * as HandleClickExtensionStatusBarItem from '../src/parts/HandleClickExtensionStatusBarItem/HandleClickExtensionStatusBarItem.ts'

test('handleClickExtensionStatusBarItem should invoke Extensions.executeCommand', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  await HandleClickExtensionStatusBarItem.handleClickExtensionStatusBarItem('test-command')

  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'test-command']])
})

test('handleClickExtensionStatusBarItem should pass command name to RPC', async () => {
  using mockRpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.executeCommand': async () => {},
  })

  await HandleClickExtensionStatusBarItem.handleClickExtensionStatusBarItem('my-custom-command')

  expect(mockRpc.invocations).toStrictEqual([['Extensions.executeCommand', 'my-custom-command']])
})

test('clicking an application item executes its command in that application', async () => {
  using rpc = ExtensionManagementWorker.registerMockRpc({
    'Extensions.invokeForApplication': async () => {},
  })
  await HandleClickExtensionStatusBarItem.handleClickExtensionStatusBarItem('sample.selectEnvironment', 'preview')
  expect(rpc.invocations).toStrictEqual([['Extensions.invokeForApplication', 'preview', 'Extensions.executeCommand', 'sample.selectEnvironment']])
})
