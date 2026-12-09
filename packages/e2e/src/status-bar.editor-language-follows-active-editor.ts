import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-language-follows-active-editor'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.setFiles([
    { content: 'const a = 1', uri: `${tmpDir}/status-bar-lang.ts` },
    { content: '{}', uri: `${tmpDir}/status-bar-lang.json` },
  ])
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-lang.ts`)
  const language = Locator('.StatusBarItem[name="EditorLanguage"]')
  await expect(language).toHaveText('typescript')
  await Main.openUri(`${tmpDir}/status-bar-lang.json`)
  await expect(language).toHaveText('json')
}
