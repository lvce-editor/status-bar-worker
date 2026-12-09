import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-items-after-reopen'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-reopen.ts`, 'first\nsecond line')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-reopen.ts`)
  const editorStatusItems = Locator('.StatusBarItemsRight .StatusBarItem[name^="Editor"]')
  await expect(editorStatusItems).toHaveCount(5)
  await Main.closeAllEditors()
  await expect(editorStatusItems).toHaveCount(0)
  await Main.openUri(`${tmpDir}/status-bar-reopen.ts`)
  await expect(editorStatusItems).toHaveCount(5)
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  await expect(position).toHaveText('Ln 1, Col 1')
}
