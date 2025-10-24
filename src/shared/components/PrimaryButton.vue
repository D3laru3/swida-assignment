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
  <button class="btn-primary" @click="onClick">
    {{ props.label }}
  </button>
</template>
