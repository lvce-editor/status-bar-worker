import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-position-aria-label'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-aria.txt`, 'first\nsecond line')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-aria.txt`)
  await Editor.setCursor(1, 6)
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  await expect(position).toHaveText('Ln 2, Col 7')
  await expect(position).toHaveAttribute('aria-label', 'Line 2, Column 7')
}
