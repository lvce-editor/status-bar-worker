import { expect, test } from '@jest/globals'
import * as GetBuiltinStatusBarItems from '../src/parts/GetBuiltinStatusBarItems/GetBuiltinStatusBarItems.ts'
import * as GetNotificationsStatusBarItem from '../src/parts/GetNotificationsStatusBarItem/GetNotificationsStatusBarItem.ts'
import * as GetProblemsStatusBarItem from '../src/parts/GetProblemsStatusBarItem/GetProblemsStatusBarItem.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('getNotificationsStatusBarItem should return the notifications item', () => {
  const result = GetNotificationsStatusBarItem.getNotificationsStatusBarItem(true)

  expect(result).toStrictEqual([
    {
      ariaLabel: 'No Notifications',
      command: '',
      elements: [{ type: StatusBarItemElementType.Icon, value: 'NotificationBellIcon' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Notifications',
      providerId: '',
      tooltip: 'No Notifications',
    },
  ])
})

test('getNotificationsStatusBarItem should return empty array when disabled', () => {
  const result = GetNotificationsStatusBarItem.getNotificationsStatusBarItem(false)

  expect(result).toStrictEqual([])
})

test('getNotificationsStatusBarItem should localize singular and plural count labels', () => {
  expect(GetNotificationsStatusBarItem.getNotificationsStatusBarItem(true, 1)[0].ariaLabel).toBe('1 Notification')
  expect(GetNotificationsStatusBarItem.getNotificationsStatusBarItem(true, 2)[0].ariaLabel).toBe('2 Notifications')
})

test('getProblemsStatusBarItem should return the problems item', () => {
  const result = GetProblemsStatusBarItem.getProblemsStatusBarItem(1, 2, true)

  expect(result).toStrictEqual([
    {
      ariaLabel: '1 Problem, 2 Warnings',
      command: '',
      elements: [
        { type: StatusBarItemElementType.Icon, value: 'ProblemsErrorIcon' },
        { type: StatusBarItemElementType.Text, value: '1' },
        { type: StatusBarItemElementType.Icon, value: 'ProblemsWarningIcon' },
        { type: StatusBarItemElementType.Text, value: '2' },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Problems',
      providerId: '',
      tooltip: 'Problems',
    },
  ])
})

test('getProblemsStatusBarItem should return empty array when disabled', () => {
  const result = GetProblemsStatusBarItem.getProblemsStatusBarItem(1, 2, false)

  expect(result).toStrictEqual([])
})

test('getProblemsStatusBarItem should localize its tooltip', () => {
  expect(GetProblemsStatusBarItem.getProblemsStatusBarItem(0, 0, true)[0].tooltip).toBe('Problems')
})

test('getBuiltinStatusBarItems should return all builtin items by default', async () => {
  const result = await GetBuiltinStatusBarItems.getBuiltinStatusBarItems(0, 0)

  expect(result).toStrictEqual([
    {
      ariaLabel: 'No Notifications',
      command: '',
      elements: [{ type: StatusBarItemElementType.Icon, value: 'NotificationBellIcon' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Notifications',
      providerId: '',
      tooltip: 'No Notifications',
    },
    {
      ariaLabel: 'No Problems',
      command: '',
      elements: [
        { type: StatusBarItemElementType.Icon, value: 'ProblemsErrorIcon' },
        { type: StatusBarItemElementType.Text, value: '0' },
        { type: StatusBarItemElementType.Icon, value: 'ProblemsWarningIcon' },
        { type: StatusBarItemElementType.Text, value: '0' },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Problems',
      providerId: '',
      tooltip: 'Problems',
    },
  ])
})

test('getBuiltinStatusBarItems should omit notifications when disabled', async () => {
  const result = await GetBuiltinStatusBarItems.getBuiltinStatusBarItems(1, 2, {
    notificationsEnabled: false,
  })

  expect(result).toStrictEqual([
    {
      ariaLabel: '1 Problem, 2 Warnings',
      command: '',
      elements: [
        { type: StatusBarItemElementType.Icon, value: 'ProblemsErrorIcon' },
        { type: StatusBarItemElementType.Text, value: '1' },
        { type: StatusBarItemElementType.Icon, value: 'ProblemsWarningIcon' },
        { type: StatusBarItemElementType.Text, value: '2' },
      ],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Problems',
      providerId: '',
      tooltip: 'Problems',
    },
  ])
})

test('getBuiltinStatusBarItems should omit problems when disabled', async () => {
  const result = await GetBuiltinStatusBarItems.getBuiltinStatusBarItems(1, 2, {
    problemsEnabled: false,
  })

  expect(result).toStrictEqual([
    {
      ariaLabel: 'No Notifications',
      command: '',
      elements: [{ type: StatusBarItemElementType.Icon, value: 'NotificationBellIcon' }],
      enabled: true,
      extensionId: '',
      isError: false,
      name: 'Notifications',
      providerId: '',
      tooltip: 'No Notifications',
    },
  ])
})

test('getBuiltinStatusBarItems should return empty array when all builtin items are disabled', async () => {
  const result = await GetBuiltinStatusBarItems.getBuiltinStatusBarItems(1, 2, {
    notificationsEnabled: false,
    problemsEnabled: false,
  })

  expect(result).toStrictEqual([])
})
