<script setup lang="ts">
const props = defineProps<{
  label: string
}>()
const emit = defineEmits<{
  (e: 'click'): void
}>()

const onClick = () => {
  emit('click')
}
</script>
<template>
  <button
    class="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-blue-600"
    @click="onClick"
  >
    {{ props.label }}
  </button>
</template>
