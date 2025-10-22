<script setup lang="ts">
const props = defineProps<{
  label: string
}>()
</script>
<template>
  <button
    class="bg-white text-black border border-gray-300 px-4 py-2 rounded-md cursor-pointer hover:bg-gray-100"
  >
    {{ props.label }}
  </button>
</template>
