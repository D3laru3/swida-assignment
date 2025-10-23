import { defineStore } from 'pinia'
import type { Order, WaypointType } from '@/modules/order/createorder/models/order.model'
import { orderService } from '../services/orders/orderService'
import type {
  CreateOrderRequest,
  UpdateOrderRequest,
} from '../services/orders/request/orders.request.models'

export const useOrderStore = defineStore('order', {
  state: () => {
    return {
      orders: [] as Order[],
      currentPage: 1,
      totalItems: 0,
      itemsPerPage: 5,
    }
  },
  actions: {
    async addOrder(order: CreateOrderRequest) {
      await orderService.createOrder(order)
      await this.fetchOrders(this.currentPage, this.itemsPerPage)
    },
    async fetchOrders(page?: number, itemsPerPage?: number): Promise<void> {
      const response = await orderService.getOrders({
        page: page ?? this.currentPage,
        itemsPerPage: itemsPerPage ?? this.itemsPerPage,
      })
      this.orders = response.orders.map((order) => ({
        id: order.id,
        orderNumber: order.orderNumber,
        customerName: order.customerName,
        date: order.date,
        waypoints: order.waypoints.map((waypoint) => ({
          id: waypoint.id,
          address: waypoint.address,
          type: waypoint.type as unknown as WaypointType,
        })),
      }))
      if (this.orders.length === 0) {
        this.currentPage = this.currentPage - 1
        await this.fetchOrders(this.currentPage, this.itemsPerPage)
        return
      }
      this.totalItems = response.totalItems
      this.currentPage = this.orders.length === 0 ? this.currentPage - 1 : response.currentPage
      this.itemsPerPage = response.itemsPerPage
    },
    async getOrder(id: string): Promise<Order | undefined> {
      return await orderService.getOrder(id)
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
