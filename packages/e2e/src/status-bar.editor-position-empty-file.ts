import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-position-empty-file'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-empty.txt`, '')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-empty.txt`)
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  await expect(position).toHaveText('Ln 1, Col 1')
  await expect(position).toHaveAttribute('aria-label', 'Line 1, Column 1')
}
