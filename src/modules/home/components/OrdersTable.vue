<script setup lang="ts">
import { useOrderStore } from '@/shared/store/orderStore'
import { computed, onMounted } from 'vue'
import { PencilIcon, TrashIcon } from '@heroicons/vue/24/outline'
import { useRouter } from 'vue-router'
import type { Order } from '@/modules/order/createorder/models/order.model'
import PaginationButtons from '@/shared/components/PaginationButtons.vue'
import { formatDate } from '@/shared/utils/date.utils'

const router = useRouter()
const orderStore = useOrderStore()
const orders = computed<Order[]>(() => orderStore.orders)
const totalItems = computed(() => orderStore.totalItems)
const itemsPerPage = computed(() => orderStore.itemsPerPage)
const currentPage = computed(() => orderStore.currentPage)

onMounted(() => {
  orderStore.fetchOrders().catch(() => {
    // TODO: Handle error.
  })
})

const editOrder = (id: string) => {
  router.push(`/edit-order/${id}`)
}

const deleteOrder = (id: string) => {
  orderStore.deleteOrder(id).catch(() => {
    // TODO: Handle error.
  })
}

const setCurrentPage = (page: number) => {
  orderStore.fetchOrders(page, itemsPerPage.value).catch(() => {
    // TODO: Handle error.
  })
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
        <tr v-for="order in orders" :key="order.orderNumber" class="table-row">
          <td class="table-cell cursor-default" :title="order.orderNumber">
            <span>{{ order.orderNumber }}</span>
          </td>
          <td class="table-cell cursor-default" :title="order.customerName">
            <span>{{ order.customerName }}</span>
          </td>
          <td class="table-cell cursor-default" :title="formatDate(order.date)">
            <span>{{ formatDate(order.date) }}</span>
          </td>
          <td class="table-cell cursor-default" :title="order.waypoints.length.toString()">
            <span>{{ order.waypoints.length }}</span>
          </td>
          <td>
            <div class="table-cell-actions">
              <button
                type="button"
                class="text-blue-500 hover:text-blue-700 cursor-pointer mr-2"
                @click="editOrder(order.orderNumber)"
              >
                <PencilIcon class="w-6 h-6" />
              </button>
              <button
                type="button"
                class="text-red-500 hover:text-red-700 cursor-pointer"
                @click="deleteOrder(order.orderNumber)"
              >
                <TrashIcon class="w-6 h-6" />
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <PaginationButtons
      class="mt-6"
      :totalItems="totalItems"
      :itemsPerPage="itemsPerPage"
      :currentPage="currentPage"
      @update:currentPage="setCurrentPage($event)"
    />
  </div>
</template>
