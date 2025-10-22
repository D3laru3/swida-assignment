<script setup lang="ts">
import TextInput from '@/shared/components/TextInput.vue'
import PrimaryButton from '@/shared/components/PrimaryButton.vue'
import SecondaryButton from '@/shared/components/SecondaryButton.vue'
import { useRouter } from 'vue-router'
import type { Order, Waypoint } from './models/order.model'
import { ref } from 'vue'
import WaypointModal from './components/WaypointModal.vue'

const router = useRouter()

const form = ref<Order>({
  id: crypto.randomUUID(),
  orderNumber: '',
  customerName: '',
  date: new Date(),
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
  form.value.waypoints.push(waypoint)
  console.log(form.value.waypoints)
  isWaypointModalOpen.value = false
}

const closeModal = () => {
  router.back()
}

const createOrder = () => {
  console.log(form.value)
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
      <div class="flex flex-col gap-2">
        <div v-for="waypoint in form.waypoints" :key="waypoint.id">
          <span>{{ waypoint.address }}</span>
          <span>{{ waypoint.type }}</span>
        </div>
      </div>
      <div class="flex justify-start">
        <button
          class="bg-white text-blue-500 border border-blue-500 w-10 h-10 rounded-md flex items-center justify-center cursor-pointer hover:bg-blue-100"
          @click="openWaypointModal"
        >
          +
        </button>
      </div>
    </form>
    <div class="flex justify-end gap-2 mt-4">
      <SecondaryButton label="Cancel" @click="closeModal" />
      <PrimaryButton label="Create Order" type="submit" form="createOrderForm" />
    </div>
  </div>
</template>
