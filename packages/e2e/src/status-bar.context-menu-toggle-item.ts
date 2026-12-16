import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.context-menu-toggle-item'

// Depends on the lvce-editor renderer that lists a checkable entry per status bar item.
// The bundled renderer used by this harness does not include those entries yet. Enable this
// test after a lvce-editor release containing them is bundled into the static server.
export const skip = 1

export const test: Test = async ({ ContextMenu, expect, FileSystem, Locator, Main, StatusBar, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/status-bar-toggle.txt`, 'hello')
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/status-bar-toggle.txt`)

  const utf8Display = ['UTF', '8'].join('-')
  const encodingLabel = `Encoding: ${utf8Display}`
  const encoding = Locator('.StatusBarItem[name="EditorEncoding"]')
  await expect(encoding).toBeVisible()

  await StatusBar.handleContextMenu(0, 0, 0)
  const checkbox = Locator('[role="menuitemcheckbox"]', { hasText: encodingLabel })
  await expect(checkbox).toHaveAttribute('aria-checked', 'true')

  // Unchecking the entry hides only this item.
  await ContextMenu.selectItem(encodingLabel)
  await expect(encoding).toHaveCount(0)
  const position = Locator('.StatusBarItem[name="EditorPosition"]')
  await expect(position).toBeVisible()

  // Reopening shows the item unchecked; checking it again restores the item.
  await StatusBar.handleContextMenu(0, 0, 0)
  const uncheckedCheckbox = Locator('[role="menuitemcheckbox"]', { hasText: encodingLabel })
  await expect(uncheckedCheckbox).toHaveAttribute('aria-checked', 'false')
  await ContextMenu.selectItem(encodingLabel)
  await expect(encoding).toBeVisible()
  await expect(encoding).toHaveAttribute('aria-label', encodingLabel)
}
