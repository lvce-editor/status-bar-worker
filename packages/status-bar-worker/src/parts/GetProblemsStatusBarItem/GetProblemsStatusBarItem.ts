import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import * as ClassNames from '../ClassNames/ClassNames.ts'
import { getProblemsAriaLabel } from '../GetProblemsAriaLabel/GetProblemsAriaLabel.ts'
import * as InputName from '../InputName/InputName.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStrings from '../StatusBarStrings/StatusBarStrings.ts'

export const getProblemsStatusBarItem = (errorCount: number, warningCount: number, enabled: boolean): readonly StatusBarItem[] => {
  if (!enabled) {
    return []
  }
  return [
    {
      ariaLabel: getProblemsAriaLabel(errorCount, warningCount),
      command: '', // TODO should show problems view
      elements: [
        { type: StatusBarItemElementType.Icon, value: ClassNames.ProblemsErrorIcon },
        { type: StatusBarItemElementType.Text, value: String(errorCount) },
        { type: StatusBarItemElementType.Icon, value: ClassNames.ProblemsWarningIcon },
        { type: StatusBarItemElementType.Text, value: String(warningCount) },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: InputName.Problems,
      providerId: '',
      tooltip: StatusBarStrings.problemsTooltip(),
    },
  ]
}
