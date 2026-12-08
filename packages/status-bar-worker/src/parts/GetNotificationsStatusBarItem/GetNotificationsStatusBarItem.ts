import type { StatusBarItem } from '../StatusBarItem/StatusBarItem.ts'
import * as InputName from '../InputName/InputName.ts'
import * as StatusBarItemElementType from '../StatusBarItemElementType/StatusBarItemElementType.ts'
import * as StatusBarStrings from '../StatusBarStrings/StatusBarStrings.ts'

const getAriaLabel = (count: number): string => {
  if (count === 0) {
    return StatusBarStrings.noNotifications()
  }
  if (count === 1) {
    return StatusBarStrings.notification(count)
  }
  return StatusBarStrings.notifications(count)
}

export const getNotificationsStatusBarItem = (enabled: boolean, count = 0): readonly StatusBarItem[] => {
  if (!enabled) {
    return []
  }
  return [
    {
      ariaLabel: getAriaLabel(count),
      command: '',
      elements: [
        { type: StatusBarItemElementType.Icon, value: 'NotificationBellIcon' },
        ...(count > 0 ? [{ type: StatusBarItemElementType.Text, value: String(count) }] : []),
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: InputName.Notifications,
      providerId: '',
      tooltip: getAriaLabel(count),
    },
  ]
}
