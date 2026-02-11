<template>
  <div class="vk-tooltip" ref="popperContainerNode" v-on="outerEvents">
    <div class="vk-tooltip__trigger" ref="triggerNode" v-on="events">
      <slot />
    </div>
    <Transition :name="transition">
      <div v-if="isOpen" class="vk-tooltip__popper" ref="overlayNode">
        <slot name="content">
          {{ content }}
        </slot>
        <div id="arrow" data-popper-arrow></div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, onUnmounted, ref, watch } from 'vue'
import type { TooltipProps, TooltipEmits, TooltipInstance } from './types'
import { createPopper, type Instance } from '@popperjs/core'
import useClickOutside from '../../hooks/useClickOutside'
import { debounce } from 'lodash-es'
const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'bottom',
  trigger: 'hover',
  transition: 'fade',
  openDelay: 0,
  closeDelay: 0,
})
const emits = defineEmits<TooltipEmits>()
const isOpen = ref(false)
const overlayNode = ref<HTMLElement>()
const triggerNode = ref<HTMLElement>()
const popperContainerNode = ref<HTMLElement>()
let popperInstance: null | Instance = null
let events: Record<string, any> = {}
let outerEvents: Record<string, any> = {}
let openTimes = 0
let closeTimes = 0
const popperOptions = computed(() => ({
  placement: props.placement,
  ...props.popperOptions, //...优先级更高，覆盖前面的
}))
const togglePopper = () => {
  if (isOpen.value) {
    closeFinal()
  } else {
    openFinal()
  }
}
const open = () => {
  openTimes++
  console.log('openTimes', openTimes)
  isOpen.value = true
  emits('visible-change', isOpen.value)
}
const close = () => {
  closeTimes++
  console.log('closeTimes', closeTimes)
  isOpen.value = false
  emits('visible-change', isOpen.value)
}
const openDebounce = debounce(open, props.openDelay)
const closeDebounce = debounce(close, props.closeDelay)

const openFinal = () => {
  closeDebounce.cancel()
  openDebounce()
}
const closeFinal = () => {
  openDebounce.cancel()
  closeDebounce()
}
useClickOutside(popperContainerNode, () => {
  if (props.trigger === 'click' && isOpen.value && !props.manual) {
    closeFinal()
  }
  if (isOpen.value) {
    emits('click-outside', true)
  }
})
const attachEvents = () => {
  if (props.trigger === 'hover') {
    events['mouseenter'] = openFinal
    outerEvents['mouseleave'] = closeFinal
  } else if (props.trigger === 'click') {
    events['click'] = togglePopper
  }
}
if (!props.manual) {
  attachEvents()
}
watch(
  () => props.manual,
  (isManual) => {
    if (isManual) {
      events = {}
      outerEvents = {}
    } else {
      attachEvents()
    }
  },
)
watch(
  () => props.trigger,
  (newTrigger, oldTrigger) => {
    if (oldTrigger !== newTrigger) {
      events = {}
      outerEvents = {}
      attachEvents()
    }
  },
)
watch(
  isOpen,
  (newValue) => {
    if (newValue) {
      if (overlayNode.value && triggerNode.value) {
        popperInstance = createPopper(triggerNode.value, overlayNode.value, popperOptions.value)
      }
    } else {
      popperInstance?.destroy()
    }
  },
  { flush: 'post' },
)
onUnmounted(() => {
  popperInstance?.destroy()
  openDebounce.cancel()
  closeDebounce.cancel()
})
defineExpose<TooltipInstance>({
  show: openFinal,
  hide: closeFinal,
})
</script>
