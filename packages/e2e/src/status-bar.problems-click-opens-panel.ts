import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'status-bar.problems-click-opens-panel'

// Requires the Problems panel to be registered alongside the status bar in the integrated editor.
export const skip = 1

export const test: Test = async ({ expect, Locator, StatusBar: { click: clickStatusBarItem } }) => {
  await clickStatusBarItem('Problems')

  const problemsTab = Locator('.PanelTab[name="Problems"]')
  await expect(problemsTab).toBeVisible()
  const problemsView = Locator('.Viewlet.Problems')
  await expect(problemsView).toBeVisible()
}
