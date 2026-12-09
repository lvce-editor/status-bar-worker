import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-position-selection-aria-label'

export const test: Test = async ({ Editor, expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-selection-aria.txt`, 'first\nsecond line')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-selection-aria.txt`)
  await Editor.setSelections(new Uint32Array([1, 0, 1, 6]))
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  await expect(position).toHaveText('Ln 2, Col 7 (6 selected)')
  await expect(position).toHaveAttribute('aria-label', 'Line 2, Column 7, 6 selected')
}
