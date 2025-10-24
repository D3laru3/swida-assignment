<script setup lang="ts">
import TextInput from '@/shared/components/TextInput.vue'
import PrimaryButton from '@/shared/components/PrimaryButton.vue'
import SecondaryButton from '@/shared/components/SecondaryButton.vue'
import { useRouter } from 'vue-router'
import { ref, reactive, computed } from 'vue'
import WaypointModal from './components/WaypointModal.vue'
import { useOrderStore } from '@/shared/store/orderStore'
import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'
import type {
  CreateOrderRequest,
  CreateWaypointRequest,
} from '@/shared/services/orders/request/orders.request.models'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

const router = useRouter()
const orderStore = useOrderStore()

const isWaypointModalOpen = ref<boolean>(false)
const errorMessage = ref<string>('')
const createOrderForm = reactive<CreateOrderRequest>({
  orderNumber: '',
  customerName: '',
  date: new Date(),
  waypoints: [],
})

const isOrderNumberValid = computed(() => {
  return createOrderForm.orderNumber.trim().length > 0
})

const clearErrorMessage = () => {
  errorMessage.value = ''
}

const openWaypointModal = () => {
  isWaypointModalOpen.value = true
}

const closeWaypointModal = () => {
  isWaypointModalOpen.value = false
}

const addWaypoint = (waypoint: CreateWaypointRequest) => {
  createOrderForm.waypoints.push(waypoint)
  isWaypointModalOpen.value = false
}

const deleteWaypoint = (index: number) => {
  createOrderForm.waypoints.splice(index, 1)
}

const closeModal = () => {
  router.back()
}

const createOrder = () => {
  if (!isOrderNumberValid.value) {
    errorMessage.value = 'Order number is required'
    return
  }
  orderStore
    .addOrder(createOrderForm)
    .then(() => {
      router.back()
    })
    .catch((error) => {
      errorMessage.value = error.message
    })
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
      <TextInput
        id="orderNumber"
        label="Order Number"
        type="number"
        v-model="createOrderForm.orderNumber"
        :error="errorMessage"
        @input="clearErrorMessage"
        required
      />
      <TextInput
        id="customerName"
        label="Customer Name"
        type="text"
        v-model="createOrderForm.customerName"
      />
      <VueDatePicker
        id="date"
        class="w-full mb-4"
        label="Date"
        auto-apply
        v-model="createOrderForm.date"
        :month-change-on-scroll="false"
      />
      <label for="waypoints" class="block text-gray-700 font-bold mb-2">Waypoints</label>
      <table class="table w-full mb-4">
        <thead class="bg-gray-200">
          <tr>
            <th class="table-header">Address</th>
            <th class="table-header">Type</th>
            <th class="table-header max-w-6">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(waypoint, index) in createOrderForm.waypoints" :key="index" class="table-row">
            <td class="table-cell cursor-default" :title="waypoint.address">
              <span>{{ waypoint.address }}</span>
            </td>
            <td class="table-cell cursor-default" :title="waypoint.type">
              <span>{{ waypoint.type }}</span>
            </td>
            <td class="table-cell max-w-6">
              <button
                type="button"
                class="text-white bg-red-500 border border-red-500 w-6 h-6 rounded-md flex items-center justify-center cursor-pointer hover:bg-red-600"
                @click="deleteWaypoint(index)"
              >
                <TrashIcon class="w-4 h-4 text-white" />
              </button>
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
    <div class="flex justify-end gap-2 mt-8">
      <SecondaryButton label="Cancel" @click="closeModal" />
      <PrimaryButton label="Create Order" type="submit" form="createOrderForm" />
    </div>
  </div>
</template>
