<template>
  <Transition :name="transitionName" @after-leave="destroyComponent" @enter="updateHeight">
    <div
      class="vk-message"
      v-show="visible"
      :class="{
        [`vk-message--${type}`]: type,
        'is-close': showClose,
      }"
      role="alert"
      :style="cssStyle"
      ref="messageRef"
      @mouseenter="clearTimer"
      @mouseleave="startTimer"
    >
      <div class="vk-message__content">
        <slot>
          <!-- 插槽默认内容 -->
          <RenderVnode :vNode="message" v-if="message" />
        </slot>
      </div>
      <div class="vk-message__close" v-if="showClose">
        <Icon @click.stop="visible = false" icon="xmark" />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import type { MessageProps } from './types'
import { getLastBottomOffset } from './method.ts'
import Icon from '../Icon/Icon.vue'
import RenderVnode from '../Common/RenderVnode.ts'
import useEventListener from '@/hooks/useEventListener.ts'
const props = withDefaults(defineProps<MessageProps>(), {
  duration: 3000,
  type: 'info',
  offset: 20,
  transitionName: 'fade-up',
})
const visible = ref(false)
const messageRef = ref<HTMLDivElement>()
//计算偏移高度
//该div高度
const height = ref(0)
//上一个实例的最下面的偏移高度
const lastOffset = computed(() => getLastBottomOffset(props.id))
//这个元素用的top
const topOffset = computed(() => props.offset + lastOffset.value)
//这个元素为下一个元素预留的offset,也就是最低的bottom的值
const bottomOffset = computed(() => height.value + topOffset.value)
const cssStyle = computed(() => ({
  top: topOffset.value + 'px',
  zIndex: props.zIndex,
}))
let timer: any
function startTimer() {
  if (props.duration === 0) return
  timer = setTimeout(() => {
    visible.value = false
    console.log('延时启动')
  }, props.duration)
}
function clearTimer() {
  clearTimeout(timer)
}
onMounted(async () => {
  visible.value = true
  startTimer()
  // 等dom元素加载完才能获取到height
  // await nextTick()
  // height.value = messageRef.value!.getBoundingClientRect().height
})
// 监听按键esc
function keydown(e: Event) {
  const event = e as KeyboardEvent
  if (event.code === 'Escape') {
    visible.value = false
  }
}
useEventListener(document, 'keydown', keydown)
// watch(visible, (newValue) => {
//   if (!newValue) {
//     props.onDestory()
//   }
// })
function destroyComponent() {
  props.onDestroy()
}
function updateHeight() {
  height.value = messageRef.value!.getBoundingClientRect().height
}
defineExpose({
  bottomOffset,
  visible,
})
</script>
