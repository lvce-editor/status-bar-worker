import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-position-tooltip'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-tooltip.txt`, 'hello')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-tooltip.txt`)
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  const indentation = Locator('.StatusBarItem[name="EditorIndentation"]')
  await expect(position).toHaveAttribute('title', 'Go to Line/Column')
  await expect(indentation).toHaveAttribute('title', 'Select Indentation')
}
