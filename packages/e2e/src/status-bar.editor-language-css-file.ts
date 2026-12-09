import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-language-css-file'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar.css`, 'body { color: red; }')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar.css`)
  const language = Locator('.StatusBarItem[name="EditorLanguage"]')
  await expect(language).toHaveText('css')
}
