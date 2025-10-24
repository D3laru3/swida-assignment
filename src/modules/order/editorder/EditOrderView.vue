<script setup lang="ts">
import { useOrderStore } from '@/shared/store/orderStore'
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import type {
  CreateWaypointRequest,
  UpdateOrderRequest,
} from '@/shared/services/orders/request/orders.request.models'
import TextInput from '@/shared/components/TextInput.vue'
import PrimaryButton from '@/shared/components/PrimaryButton.vue'
import SecondaryButton from '@/shared/components/SecondaryButton.vue'
import WaypointModal from '@/modules/order/createorder/components/WaypointModal.vue'
import { PlusIcon, TrashIcon } from '@heroicons/vue/24/outline'
import VueDatePicker from '@vuepic/vue-datepicker'
import '@vuepic/vue-datepicker/dist/main.css'

const router = useRouter()
const orderStore = useOrderStore()

const isWaypointModalOpen = ref<boolean>(false)
const errorMessage = ref<string>('')
const updateOrderForm = reactive<UpdateOrderRequest>({
  orderNumber: '',
  date: new Date(),
  customerName: '',
  waypoints: [],
})

const isOrderNumberValid = computed(() => {
  return updateOrderForm.orderNumber.trim().length > 0
})

onMounted(() => {
  orderStore
    .getOrder(router.currentRoute.value.params.id as string)
    .then((order) => {
      if (order) {
        updateOrderForm.orderNumber = order.orderNumber
        updateOrderForm.customerName = order.customerName
        updateOrderForm.date = new Date(order.date)
        updateOrderForm.waypoints = [...order.waypoints]
      }
    })
    .catch(() => {
      // TODO: Handle error {{error.message}} when order not found.
    })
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
  updateOrderForm.waypoints.push(waypoint)
  isWaypointModalOpen.value = false
}

const deleteWaypoint = (index: number) => {
  updateOrderForm.waypoints.splice(index, 1)
}

const updateOrder = () => {
  if (!isOrderNumberValid.value) {
    errorMessage.value = 'Order number is required'
    return
  }
  orderStore
    .updateOrder(updateOrderForm)
    .then(() => {
      router.back()
    })
    .catch((error) => {
      errorMessage.value = error.message
    })
}

const closeEditOrder = () => {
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
    <h1 class="text-3xl font-bold text-gray-800 mb-6">Edit Order</h1>

    <form id="updateOrderForm" @submit.prevent="updateOrder">
      <TextInput
        id="orderNumber"
        label="Order Number"
        type="number"
        v-model="updateOrderForm.orderNumber"
        :error="errorMessage"
        @input="clearErrorMessage"
        required
        disabled
      />
      <TextInput
        id="customerName"
        label="Customer Name"
        type="text"
        v-model="updateOrderForm.customerName"
      />
      <VueDatePicker
        id="date"
        label="Date"
        auto-apply
        v-model="updateOrderForm.date"
        :month-change-on-scroll="false"
        class="w-full mb-4"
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
          <tr v-for="(waypoint, index) in updateOrderForm.waypoints" :key="index" class="table-row">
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
      <SecondaryButton label="Cancel" @click="closeEditOrder" />
      <PrimaryButton label="Update Order" type="submit" form="updateOrderForm" />
    </div>
  </div>
</template>
