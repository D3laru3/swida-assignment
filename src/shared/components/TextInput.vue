<script setup lang="ts">
const props = defineProps<{
  id: string
  label?: string
  type: string
  modelValue?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const updateValue = (value: Event) => {
  const target = value.target as HTMLInputElement
  if (target) {
    emit('update:modelValue', target.value)
  }
}
</script>
<template>
  <div class="mb-4">
    <label v-if="props.label" :for="props.id" class="block text-gray-700 font-bold mb-2">{{
      props.label
    }}</label>
    <input
      :type="props.type"
      :id="props.id"
      :value="props.modelValue"
      class="w-full px-3 py-2 border border-gray-300 rounded-md"
      @input="updateValue($event)"
    />
  </div>
</template>
