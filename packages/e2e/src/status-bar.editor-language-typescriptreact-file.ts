import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-language-typescriptreact-file'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar.tsx`, 'export const value = <p>hello</p>')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar.tsx`)
  const language = Locator('.StatusBarItem[name="EditorLanguage"]')
  await expect(language).toHaveText('TypeScript JSX')
}
