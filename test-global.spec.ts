// 根目录 test-global.spec.ts
// 仅使用Vitest基础语法，不导入任何Vue组件/第三方库
import { describe, test, expect } from 'vitest'

// 测试基础断言（纯JS，无DOM/Vue依赖）
describe('Vitest配置全局测试', () => {
  test('基础数字断言', () => {
    expect(1 + 1).toBe(2)
    expect(10 - 5).toEqual(5)
  })

  test('字符串/布尔断言', () => {
    expect('vitest-config').toContain('config')
    expect(true).toBeTruthy()
    expect(false).not.toBeTruthy()
  })

  test('数组断言', () => {
    expect([1,2,3]).toHaveLength(3)
    expect([1,2,3]).toContain(2)
  })
})

// 测试DOM环境（验证jsdom是否生效，解决document is not defined）
test('jsdom DOM环境测试', () => {
  // 模拟浏览器创建div元素，验证document/window存在
  const div = document.createElement('div')
  div.id = 'test-div'
  div.innerText = '测试DOM'
  document.body.appendChild(div)

  // 断言DOM元素创建成功
  expect(document.getElementById('test-div')).not.toBeNull()
  expect(document.getElementById('test-div')?.innerText).toBe('测试DOM')
})