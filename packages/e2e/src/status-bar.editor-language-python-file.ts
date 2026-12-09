import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-language-python-file'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar.py`, 'print(1)')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar.py`)
  const language = Locator('.StatusBarItem[name="EditorLanguage"]')
  await expect(language).toHaveText('python')
}
