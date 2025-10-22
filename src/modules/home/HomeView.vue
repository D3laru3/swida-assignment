<script setup lang="ts">
import PrimaryButton from '@/shared/components/PrimaryButton.vue'
import { useRouter } from 'vue-router'
import OrdersTable from './components/OrdersTable.vue'

const router = useRouter()

const goToCreateOrder = () => {
  router.push('/create-order')
}
</script>
<template>
  <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">Orders List</h1>
      <PrimaryButton label="Add Order" @click="goToCreateOrder"> </PrimaryButton>
    </div>
    <OrdersTable :orders="[]" />
  </div>
</template>
