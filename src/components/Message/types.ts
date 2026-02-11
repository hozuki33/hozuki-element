import type { VNode, ComponentInternalInstance } from 'vue'
export interface MessageProps {
  message?: string | VNode
  duration?: number //经过多少时间对话框关闭
  showClose?: boolean //关闭按钮
  type?: 'success' | 'info' | 'warning' | 'danger'
  onDestroy: () => void
  offset?: number
  id: string
  zIndex: number
  transitionName?: string
}
export interface MessageContext {
  id: string
  vnode: VNode
  vm: ComponentInternalInstance
  props: MessageProps
  destroy: () => void
}
//忽略onDestroy属性,ts的函数自动传入，不用手动传入属性，所以忽略
export type CreateMessageProps = Omit<MessageProps, 'onDestroy' | 'id' | 'zIndex'>
