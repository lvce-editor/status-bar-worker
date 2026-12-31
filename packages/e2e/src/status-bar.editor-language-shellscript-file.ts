import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-language-shellscript-file'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar.sh`, 'echo hello')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar.sh`)
  const language = Locator('.StatusBarItem[name="EditorLanguage"]')
  await expect(language).toHaveText('Shell Script')
}
