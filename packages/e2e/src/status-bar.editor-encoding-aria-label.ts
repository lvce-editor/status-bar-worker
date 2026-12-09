import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.editor-encoding-aria-label'

export const test: Test = async ({ expect, FileSystem, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-encoding.txt`, 'hello')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-encoding.txt`)
  const encoding = Locator('.StatusBarItem[name="EditorEncoding"]')
  const utf8Display = ['UTF', '8'].join('-')
  await expect(encoding).toHaveText(utf8Display)
  await expect(encoding).toHaveAttribute('aria-label', `Encoding: ${utf8Display}`)
}
