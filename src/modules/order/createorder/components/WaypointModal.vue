<script setup lang="ts">
import PrimaryButton from '@/shared/components/PrimaryButton.vue'
import TextInput from '@/shared/components/TextInput.vue'
import SecondaryButton from '@/shared/components/SecondaryButton.vue'
import { computed, reactive, ref } from 'vue'
import {
  WaypointType,
  type CreateWaypointRequest,
} from '@/shared/services/orders/request/orders.request.models'

const errorMessage = ref<string>('')
const waypointForm = reactive<CreateWaypointRequest>({
  address: '',
  type: WaypointType.PICKUP,
})

const isAddressValid = computed(() => {
  return waypointForm.address.trim().length > 0
})

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'addWaypoint', waypoint: CreateWaypointRequest): void
}>()

const closeModal = () => {
  emit('close')
}

const clearErrorMessage = () => {
  errorMessage.value = ''
}

const addWaypoint = () => {
  if (!isAddressValid.value) {
    errorMessage.value = 'Address is required'
    return
  }
  emit('addWaypoint', {
    address: waypointForm.address,
    type: waypointForm.type,
  })
}
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div class="bg-white p-8 rounded-lg shadow-lg w-full max-w-4xl">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Add Waypoint</h1>
        <form>
          <TextInput
            id="address"
            label="Waypoint Address"
            type="text"
            v-model="waypointForm.address"
            required
            :error="errorMessage"
            @input="clearErrorMessage"
          />
          <label for="type" class="block text-gray-700 font-bold mb-2">Waypoint Type</label>
          <select
            class="w-full mb-4 px-3 py-2 border border-gray-300 rounded-md"
            id="type"
            label="Waypoint Type"
            v-model="waypointForm.type"
          >
            <option value="pickup">Pickup</option>
            <option value="delivery">Delivery</option>
          </select>
        </form>
        <div class="flex justify-end gap-2">
          <SecondaryButton label="Cancel" @click="closeModal" />
          <PrimaryButton label="Add Waypoint" @click="addWaypoint" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
