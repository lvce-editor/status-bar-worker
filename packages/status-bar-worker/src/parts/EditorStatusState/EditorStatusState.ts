import type { EditorStatus } from '../EditorStatus/EditorStatus.ts'

interface ApplicationEditorStatus {
  readonly status: EditorStatus | undefined
  readonly visible: boolean
}

const defaultEntry: ApplicationEditorStatus = { status: undefined, visible: true }

// Each application has at most one status bar. Editor status is tracked per application so that
// an editor in one application never changes the status bar of another one. The main workbench
// uses the undefined application id.
const applications = new Map<string | undefined, ApplicationEditorStatus>()

const getEntry = (applicationId: string | undefined): ApplicationEditorStatus => applications.get(applicationId) || defaultEntry

const setEntry = (applicationId: string | undefined, entry: ApplicationEditorStatus): void => {
  if (entry.status === undefined && entry.visible) {
    applications.delete(applicationId)
    return
  }
  applications.set(applicationId, entry)
}

export const getStatus = (applicationId: string | undefined): EditorStatus | undefined => getEntry(applicationId).status

export const isVisible = (applicationId: string | undefined): boolean => getEntry(applicationId).visible

export const setVisible = (applicationId: string | undefined, visible: boolean): void => {
  setEntry(applicationId, { ...getEntry(applicationId), visible })
}

export const reset = (): void => {
  applications.clear()
}

export const applyUpdate = (applicationId: string | undefined, update: Partial<EditorStatus> | undefined): EditorStatus | undefined => {
  const entry = getEntry(applicationId)
  if (update === undefined) {
    setEntry(applicationId, { ...entry, status: undefined })
    return undefined
  }
  // Older editor workers omit these fields; retain their original display defaults.
  const next = { endOfLine: 'lf', insertSpaces: true, ...entry.status, ...update }
  if (
    typeof next.column !== 'number' ||
    typeof next.encoding !== 'string' ||
    typeof next.endOfLine !== 'string' ||
    typeof next.insertSpaces !== 'boolean' ||
    typeof next.languageId !== 'string' ||
    typeof next.line !== 'number' ||
    (next.selectedChars !== undefined && typeof next.selectedChars !== 'number') ||
    typeof next.tabSize !== 'number'
  ) {
    throw new TypeError('The first editor status update must contain a complete status')
  }
  const status = next as EditorStatus
  setEntry(applicationId, { ...entry, status })
  return status
}
