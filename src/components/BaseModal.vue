<script setup>
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import UiIcon from './UiIcon.vue'

const props = defineProps({ open: Boolean, title: String, description: String })
const emit = defineEmits(['close'])
const dialog = ref(null)
const titleId = useId()
let previousFocus = null
let previousOverflow = ''

watch(() => props.open, async (open) => {
  await nextTick()
  if (open && dialog.value) {
    previousFocus = document.activeElement
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.value.showModal()
  } else if (dialog.value?.open) {
    dialog.value.close()
    document.body.style.overflow = previousOverflow
    if (previousFocus?.isConnected) previousFocus.focus()
  }
}, { immediate: true })

function backdropClick(event) {
  if (event.target !== dialog.value) return
  const bounds = dialog.value.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) emit('close')
}
onBeforeUnmount(() => {
  if (dialog.value?.open) {
    dialog.value.close()
    document.body.style.overflow = previousOverflow
  }
})
</script>

<template>
  <Teleport to="body">
    <dialog ref="dialog" class="base-modal" :aria-labelledby="titleId" @cancel.prevent="emit('close')" @click="backdropClick">
      <header class="modal-header">
        <div><h2 :id="titleId">{{ title }}</h2><p v-if="description">{{ description }}</p></div>
        <button type="button" class="icon-button" aria-label="关闭弹窗" autofocus @click="emit('close')"><UiIcon name="close" /></button>
      </header>
      <div class="modal-body"><slot /></div>
      <footer v-if="$slots.footer" class="modal-footer"><slot name="footer" /></footer>
    </dialog>
  </Teleport>
</template>
