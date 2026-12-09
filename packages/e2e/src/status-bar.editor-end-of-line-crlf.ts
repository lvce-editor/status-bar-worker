import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-end-of-line-crlf'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-crlf.txt`, 'first\r\nsecond')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-crlf.txt`)
  const endOfLine = Locator('.StatusBarItem[name="EditorEndOfLine"]')
  await expect(endOfLine).toHaveText('CRLF')
}
