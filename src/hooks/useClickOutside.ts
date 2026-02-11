import { onMounted, onUnmounted, type Ref } from 'vue'
const useClickOutside = (
  elementRef: Ref<undefined | HTMLElement>,
  callback: (e: MouseEvent) => void,
) => {
  const handler = (e: MouseEvent) => {
    //参数是否存在
    if (elementRef.value && e.target) {
      // 判断点击的元素是否在elementRef中
      if (!elementRef.value.contains(e.target as HTMLElement)) {
        callback(e)
      }
    }
  }
  // 组件挂载后，给document绑定全局click事件
  onMounted(() => {
    document.addEventListener('click', handler)
  })
  // 组件卸载前，移除document的click事件监听（防止内存泄漏）
  onUnmounted(() => {
    document.removeEventListener('click', handler)
  })
}
export default useClickOutside
