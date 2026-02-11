import type { Ref, InjectionKey } from 'vue'
export type NameType = string | number
export interface CollapseItemProps {
  title?: string
  name: string | number
  disabled?: boolean
}
export interface CollapseProps {
  modelValue: NameType[]
  accordion?: boolean
}
export interface CollapseContext {
  activeNames: Ref<NameType[]>
  handleItemClick: (name: NameType) => void
}
export interface CollapesEmits {
  (e: 'update:modelValue', values: NameType[]): void
  (e: 'change', values: NameType[]): void
}
export const collapseContextKey: InjectionKey<CollapseContext> = Symbol('CollapseContextKey')
