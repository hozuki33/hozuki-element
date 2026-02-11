<template>
  <i class="vk-icon" :class="{ [`vk-icon--${type}`]: type }" :style="custonStyles" v-bind="$attrs">
    <font-awesome-icon v-bind="filterProps" />
  </i>
</template>

<script setup lang="ts">
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import type { IconProps } from './types'
import { omit } from 'lodash-es'
import { computed } from 'vue'
defineOptions({
  name: 'VKIcon',
  inheritAttrs: false,
})

const props = defineProps<IconProps>()
const filterProps = computed(() => omit(props, ['type', 'color']))
const custonStyles = computed(() => {
  return props.color ? { color: props.color } : {}
})
</script>

<style scoped></style>
