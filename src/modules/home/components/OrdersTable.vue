<script setup lang="ts">
import { useOrderStore } from '@/shared/store/orderStore'
import { computed, onMounted } from 'vue'
import { PencilIcon, TrashIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import type { Order } from '@/modules/order/createorder/models/order.model'

const router = useRouter()
const orderStore = useOrderStore()
const orders = computed<Order[]>(() => orderStore.orders)

onMounted(() => {
  orderStore.fetchOrders()
})

const editOrder = (id: string) => {
  router.push(`/edit-order/${id}`)
}

const deleteOrder = (id: string) => {
  orderStore.deleteOrder(id)
}
</script>
<template>
  <div class="overflow-x-auto">
    <table class="table">
      <thead class="bg-gray-200">
        <tr>
          <th class="table-header">Order Number</th>
          <th class="table-header">Customer Name</th>
          <th class="table-header">Date</th>
          <th class="table-header">Waypoints</th>
          <th class="table-header">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id" class="table-row">
          <td class="table-cell">
            <span>{{ order.orderNumber }}</span>
          </td>
          <td class="table-cell">
            <span>{{ order.customerName }}</span>
          </td>
          <td class="table-cell">
            <span>{{ order.date }}</span>
          </td>
          <td class="table-cell">
            <span>{{ order.waypoints.length }}</span>
          </td>
          <td>
            <div class="table-cell-actions">
              <button
                type="button"
                class="text-blue-500 hover:text-blue-700 cursor-pointer mr-2"
                @click="editOrder(order.id)"
              >
                <PencilIcon class="w-6 h-6" />
              </button>
              <button
                type="button"
                class="text-red-500 hover:text-red-700 cursor-pointer"
                @click="deleteOrder(order.id)"
              >
                <TrashIcon class="w-6 h-6" />
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
