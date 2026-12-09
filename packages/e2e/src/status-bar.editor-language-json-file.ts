import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-language-json-file'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar.json`, '{}')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar.json`)
  const language = Locator('.StatusBarItem[name="EditorLanguage"]')
  await expect(language).toHaveText('json')
}
