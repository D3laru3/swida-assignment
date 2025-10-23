import { defineStore } from 'pinia'
import type { Order } from '@/modules/order/createorder/models/order.model'
import { orderService } from '../services/orders/orderService'
import type {
  CreateOrderRequest,
  UpdateOrderRequest,
} from '../services/orders/request/order.request.models'

export const useOrderStore = defineStore('order', {
  state: () => {
    return {
      orders: [] as Order[],
    }
  },
  actions: {
    async addOrder(order: CreateOrderRequest) {
      await orderService.createOrder(order)
      await this.fetchOrders()
    },
    async fetchOrders(): Promise<void> {
      this.orders = await orderService.getOrders()
    },
    async getOrder(id: string): Promise<void> {
      await orderService.getOrder(id)
      await this.fetchOrders()
    },
    async updateOrder(order: UpdateOrderRequest) {
      await orderService.updateOrder(order)
      await this.fetchOrders()
    },
    async deleteOrder(id: string) {
      await orderService.deleteOrder(id)
      await this.fetchOrders()
    },
  },
})
