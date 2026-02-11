import type { CreateMessageProps, MessageContext } from './types'
import { render, h, shallowReactive } from 'vue'
// 导入 Message.vue 组件，并重命名为 MessageConstructor
import MessageConstructor from './Message.vue'
import useZIndex from '@/hooks/useZIndex'
let seed = 1

// const instances: MessageContext[] = []
const instances: MessageContext[] = shallowReactive([])
export const createMessage = (props: CreateMessageProps) => {
  const { nextZIndex } = useZIndex()
  const id = `message_${seed++}`
  const container = document.createElement('div')
  const destroy = () => {
    //删除数组中实例
    const idx = instances.findIndex((instance) => instance.id === id)
    if (idx === -1) return
    instances.splice(idx, 1)
    //清空
    render(null, container)
  }
  //手动删除，手动设置组件中visble的值
  //visible需要暴露出来
  const manualDestroy = () => {
    const instance = instances.find((instance) => instance.id === id)
    if (instance) {
      instance.vm.exposed!.visible.value = false
    }
  }
  const newProps = {
    ...props,
    id,
    zIndex: nextZIndex(),
    onDestroy: destroy,
  }
  //用 h() 创建 Message 组件的虚拟节点；
  const vnode = h(MessageConstructor, newProps)
  //将 VNode 渲染为真实 DOM
  render(vnode, container)
  //！非空断言操作符
  document.body.appendChild(container.firstElementChild!)
  //vm 组件实例
  const vm = vnode.component!
  const instance = {
    id,
    vnode,
    vm,
    props: newProps,
    destroy: manualDestroy,
  }
  instances.push(instance)
  return instance
}
export const getLastInstance = () => {
  return instances[instances.length - 1]
}
export const getLastBottomOffset = (id: string) => {
  const idx = instances.findIndex((instance) => instance.id === id)

  if (idx <= 0) {
    return 0
  } else {
    const prev = instances[idx - 1]
    return prev.vm.exposed!.bottomOffset.value
  }
}

export const closeAll = () => {
  instances.forEach((instance) => {
    instance.destroy()
  })
}
