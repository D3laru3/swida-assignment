<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { computed } from 'vue'

const props = defineProps<{
  totalItems: number
  itemsPerPage: number
  currentPage: number
}>()

const totalPages = computed(() => {
  return Math.ceil(props.totalItems / props.itemsPerPage)
})
const emit = defineEmits<{
  (e: 'update:currentPage', value: number): void
}>()

const updateCurrentPage = (value: number) => {
  emit('update:currentPage', value)
}
</script>

<template>
  <div v-if="totalPages > 1" class="flex justify-center items-center">
    <button
      class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed hover:disabled:bg-blue-500"
      @click="updateCurrentPage(props.currentPage - 1)"
      :disabled="props.currentPage === 1"
    >
      <ChevronLeftIcon class="w-4 h-4" />
    </button>
    <span class="mx-4">{{ props.currentPage }} of {{ totalPages }}</span>
    <button
      class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed hover:disabled:bg-blue-500"
      @click="updateCurrentPage(props.currentPage + 1)"
      :disabled="props.currentPage === totalPages"
    >
      <ChevronRightIcon class="w-4 h-4" />
    </button>
  </div>
</template>
