// 1. 导入测试工具：vitest（测试框架） + vue-test-utils（Vue组件测试工具）
import { describe, test, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Tooltip from './Tooltip.vue'

// 2. 模拟 @popperjs/core 库（避免测试时依赖真实的 Popper 实例，加快测试速度）
vi.mock('@popperjs/core')

// 3. 模拟 onVisibleChange 事件回调（用来检测事件是否被正确触发）
const onVisibleChange = vi.fn()

// 4. 定义测试套件：所有和 Tooltip 相关的测试都放在这里
describe('Tooltip.vue', () => {
  // 5. 每个测试用例执行前的准备工作：模拟定时器（因为Tooltip有防抖/延迟逻辑）
  beforeEach(() => {
    vi.useFakeTimers() // 替换真实的 setTimeout/setInterval 为模拟定时器
  })

  // 6. 核心测试用例：测试 Tooltip 的基础功能（初始状态、点击显示/隐藏、点击外部关闭）
  test('basic tooltip', async () => {
    // 7. 挂载组件：把Tooltip渲染到测试环境的 body 里（模拟真实DOM）
    const wrapper = mount(
      // 要挂载的组件结构（JSX写法，和你写业务组件的语法一致）
      () => (
        <div>
          <div id="outside"></div> {/* 外部区域：用来测试点击外部关闭 */}
          <Tooltip
            content="hello tooltip" // Tooltip 内容
            trigger="click" // 触发方式：点击
            onVisibleChange={onVisibleChange} // 监听显示/隐藏事件
          >
            <button id="trigger">Trigger</button> {/* 触发按钮 */}
          </Tooltip>
        </div>
      ),
      {
        attachTo: document.body, // 必须挂载到body，否则测试点击外部会失效
      },
    )

    // 8. 第一步测试：初始状态验证（静态测试）
    const trigger = wrapper.find('#trigger') // 找到触发按钮
    expect(trigger.exists()).toBeTruthy() // 断言：触发按钮存在（渲染正常）
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy() // 断言：浮层初始隐藏
    console.log('before', wrapper.html()) // 打印当前DOM结构（调试用）

    // 9. 第二步测试：点击触发按钮，验证浮层显示
    trigger.trigger('click') // 模拟点击触发按钮
    await vi.runAllTimers() // 执行所有模拟定时器（触发防抖/延迟逻辑）
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeTruthy() // 断言：浮层显示
    expect(wrapper.get('.vk-tooltip__popper').text()).toBe('hello tooltip') // 断言：浮层内容正确
    expect(onVisibleChange).toHaveBeenCalledWith(true) // 断言：事件触发，参数是true（显示）
    console.log('after', wrapper.html()) // 打印点击后的DOM（调试用）

    // 10. 第三步测试：再次点击触发按钮，验证浮层隐藏
    trigger.trigger('click') // 再次模拟点击
    await vi.runAllTimers() // 执行定时器
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy() // 断言：浮层隐藏
    expect(onVisibleChange).toHaveBeenLastCalledWith(false) // 断言：事件触发，参数是false（隐藏）
    console.log('after', wrapper.html()) // 调试用

    // 11. 第四步测试：点击外部区域，验证浮层关闭
    wrapper.find('#outside').trigger('click') // 模拟点击外部区域
    await vi.runAllTimers() // 执行定时器
    expect(wrapper.find('.vk-tooltip__popper').exists()).toBeFalsy() // 断言：浮层隐藏
    expect(onVisibleChange).toHaveBeenLastCalledWith(false) // 断言：事件触发，参数是false
    console.log('after', wrapper.html()) // 调试用
  })
})
