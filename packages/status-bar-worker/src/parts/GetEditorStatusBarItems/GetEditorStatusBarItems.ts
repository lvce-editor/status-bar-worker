import type { EditorStatus } from '../EditorStatus/EditorStatus.ts'
import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import * as GetLanguageDisplayName from '../GetLanguageDisplayName/GetLanguageDisplayName.ts'
import * as InputName from '../InputName/InputName.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStrings from '../StatusBarStrings/StatusBarStrings.ts'

const textItem = (name: string, text: string, ariaLabel: string, tooltip: string): StatusBarItem => ({
  ariaLabel,
  command: '',
  elements: [{ type: StatusBarItemElementType.Text, value: text }],
  enabled: true,
  extensionId: '',
  isError: false,
  name,
  providerId: '',
  tooltip,
})

export const getEditorStatusBarItems = (status: EditorStatus | undefined): readonly StatusBarItem[] => {
  if (!status) {
    return []
  }
  const { column, encoding, endOfLine = 'lf', insertSpaces = true, languageId, line, selectedChars, tabSize } = status
  const encodingLabel = encoding === 'utf8' ? ['UTF', '8'].join('-') : encoding
  const indentationLabel = insertSpaces ? StatusBarStrings.editorIndentationSpaces(tabSize) : StatusBarStrings.editorIndentationTabs(tabSize)
  const endOfLineLabel = endOfLine.toUpperCase()
  const positionLabel =
    selectedChars > 0 ? StatusBarStrings.editorPositionWithSelection(line, column, selectedChars) : StatusBarStrings.editorPosition(line, column)
  const positionAriaLabel =
    selectedChars > 0
      ? StatusBarStrings.editorPositionWithSelectionAriaLabel(line, column, selectedChars)
      : StatusBarStrings.editorPositionAriaLabel(line, column)
  const languageLabel = GetLanguageDisplayName.getLanguageDisplayName(languageId)
  return [
    textItem(InputName.EditorPosition, positionLabel, positionAriaLabel, StatusBarStrings.goToLineColumn()),
    textItem(InputName.EditorIndentation, indentationLabel, indentationLabel, StatusBarStrings.selectIndentation()),
    textItem(InputName.EditorEncoding, encodingLabel, StatusBarStrings.editorEncoding(encodingLabel), StatusBarStrings.selectEncoding()),
    textItem(InputName.EditorEndOfLine, endOfLineLabel, StatusBarStrings.editorEndOfLine(endOfLineLabel), StatusBarStrings.selectEndOfLineSequence()),
    textItem(InputName.EditorLanguage, languageLabel, StatusBarStrings.editorLanguage(languageLabel), StatusBarStrings.selectLanguageMode()),
  ]
}
