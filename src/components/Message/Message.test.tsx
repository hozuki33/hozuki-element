import { describe, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import { createMessage, closeAll } from './method'
// 等待 DOM 异步渲染完成（关键！避免测试代码比 DOM 渲染快）
//函数式组件测试，和其他组件不同
export const rAF = async () => {
  return new Promise((res) => {
    // 双重 requestAnimationFrame：确保浏览器完成一次重绘，DOM 完全更新
    requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        res(null) // 执行完后，Promise 完成
        await nextTick() // 再等 Vue 的 nextTick，确保组件更新完成
      })
    })
  })
}
// 获取元素的 top 样式值（转成数字，比如 "100px" → 100）
function getTopValue(element: Element) {
  const styles = window.getComputedStyle(element)
  const topValue = styles.getPropertyValue('top')
  return Number.parseFloat(topValue)
}
describe('createMessage', () => {
  test('调用方法应该创建对应的 Message 组件', async () => {
    const instance = createMessage({ message: 'hello world', duration: 0 })
    // 等待 DOM 渲染完成（否则 DOM 还没生成，断言会失败）
    await rAF()
    console.log('html', document.body.innerHTML)
    expect(document.querySelector('.vk-message')).toBeTruthy()
    instance.destroy()
    await rAF()
    console.log('html2', document.body.innerHTML)
    expect(document.querySelector('.vk-message')).toBeFalsy()
  })
  test('多次调用方法应该创建多个实例', async () => {
    createMessage({ message: 'hello world', duration: 0 })
    createMessage({ message: 'hello world 2', duration: 0 })
    await rAF()
    const elements = document.querySelectorAll('.vk-message')
    expect(elements.length).toBe(2)
    closeAll()
    await rAF()
    expect(document.querySelector('.vk-message')).toBeFalsy()
  })
  test('创建多个实例应该设置正确的 offset', async () => {
    createMessage({ message: 'hello world', duration: 0, offset: 100 })
    createMessage({ message: 'hello world 2', duration: 0, offset: 50 })
    await rAF()
    const elements = document.querySelectorAll('.vk-message')
    expect(elements.length).toBe(2)
    const firstElementTop = getTopValue(elements[0])
    const secondElementTop = getTopValue(elements[1])

    expect(firstElementTop).toBe(100)
    expect(secondElementTop).toBe(150)
  })
})
