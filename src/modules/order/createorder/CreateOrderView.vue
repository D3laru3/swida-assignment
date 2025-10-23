<script setup lang="ts">
import TextInput from '@/shared/components/TextInput.vue'
import PrimaryButton from '@/shared/components/PrimaryButton.vue'
import SecondaryButton from '@/shared/components/SecondaryButton.vue'
import { useRouter } from 'vue-router'
import type { Waypoint } from './models/order.model'
import { ref, reactive } from 'vue'
import WaypointModal from './components/WaypointModal.vue'
import { useOrderStore } from '@/shared/store/orderStore'
import { PlusIcon } from '@heroicons/vue/24/outline'
import type { CreateOrderRequest } from '@/shared/services/orders/request/order.request.models'

const router = useRouter()
const orderStore = useOrderStore()

const form = reactive<CreateOrderRequest>({
  orderNumber: '',
  customerName: '',
  waypoints: [],
})

const isWaypointModalOpen = ref<boolean>(false)

const openWaypointModal = () => {
  isWaypointModalOpen.value = true
}

const closeWaypointModal = () => {
  isWaypointModalOpen.value = false
}

const addWaypoint = (waypoint: Waypoint) => {
  form.waypoints.push(waypoint)
  isWaypointModalOpen.value = false
}

const closeModal = () => {
  router.back()
}

const createOrder = () => {
  orderStore.addOrder(form)
  router.back()
}
</script>
<template>
  <WaypointModal
    v-if="isWaypointModalOpen"
    @close="closeWaypointModal"
    @addWaypoint="addWaypoint($event)"
  />
  <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Create Order</h1>
    <form id="createOrderForm" @submit.prevent="createOrder">
      <TextInput id="orderNumber" label="Order Number" type="text" v-model="form.orderNumber" />
      <TextInput id="customerName" label="Customer Name" type="text" v-model="form.customerName" />
      <label for="waypoints" class="block text-gray-700 font-bold mb-2">Waypoints</label>
      <table class="table w-full mb-4">
        <thead class="bg-gray-200">
          <tr>
            <th class="table-header">Address</th>
            <th class="table-header">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(waypoint, index) in form.waypoints" :key="index" class="table-row">
            <td class="table-cell">
              <span>{{ waypoint.address }}</span>
            </td>
            <td class="table-cell">
              <span>{{ waypoint.type }}</span>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="flex justify-start">
        <button
          type="button"
          class="text-white bg-blue-500 border border-blue-500 w-full h-6 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-600"
          @click="openWaypointModal"
        >
          <PlusIcon class="w-4 h-4 text-white" />
        </button>
      </div>
    </form>
    <div class="flex justify-end gap-2 mt-4">
      <SecondaryButton label="Cancel" @click="closeModal" />
      <PrimaryButton label="Create Order" type="submit" form="createOrderForm" />
    </div>
  </div>
</template>
