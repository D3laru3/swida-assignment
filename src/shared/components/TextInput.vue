<script setup lang="ts">
const props = defineProps<{
  id: string
  label?: string
  type: string
  modelValue?: string
  required?: boolean
  error?: string
  disabled?: boolean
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
    <div class="flex gap-1">
      <label v-if="props.label" :for="props.id" class="block text-gray-700 font-bold mb-2">{{
        props.label
      }}</label>
      <span v-if="props.required" class="text-red-500">*</span>
    </div>
    <input
      :disabled="props.disabled"
      :type="props.type"
      :id="props.id"
      :value="props.modelValue"
      class="w-full px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
      @input="updateValue($event)"
    />

    <p v-if="props.error" class="text-red-500 text-sm">{{ props.error }}</p>
  </div>
</template>
