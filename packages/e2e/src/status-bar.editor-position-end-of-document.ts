import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-position-end-of-document'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-end.txt`, 'first\nsecond line')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-end.txt`)
  await Editor.setCursor(1, 11)
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  await expect(position).toHaveText('Ln 2, Col 12')
}
