import { expect, test } from '@jest/globals'
import * as GetStatusBarItemElementVirtualDom from '../src/parts/GetStatusBarItemElementVirtualDom/GetStatusBarItemElementVirtualDom.ts'
import * as StatusBarItemElementType from '../src/parts/StatusBarItemElementType/StatusBarItemElementType.ts'

test('getStatusBarItemElementVirtualDom should render text, icon and progress elements by numeric type', () => {
  const text = GetStatusBarItemElementVirtualDom.getStatusBarItemElementVirtualDom({ type: StatusBarItemElementType.Text, value: 'Hello' }, 'item')
  const icon = GetStatusBarItemElementVirtualDom.getStatusBarItemElementVirtualDom({ type: StatusBarItemElementType.Icon, value: 'MaskIcon' }, 'item')
  const progress = GetStatusBarItemElementVirtualDom.getStatusBarItemElementVirtualDom(
    { ariaLabel: 'Progress', max: 1, type: StatusBarItemElementType.Progress, value: 0.5 },
    'item',
  )
  expect(text).toHaveLength(2)
  expect(text[0]).toMatchObject({ childCount: 1, className: 'StatusBarItemLabel', name: 'item' })
  expect(text[1]).toMatchObject({ text: 'Hello' })
  expect(icon).toHaveLength(1)
  expect(icon[0]).toMatchObject({ childCount: 0, name: 'item' })
  expect(progress).toHaveLength(1)
  expect(progress[0]).toMatchObject({ ariaLabel: 'Progress', max: 1, name: 'item', value: 0.5 })
})
