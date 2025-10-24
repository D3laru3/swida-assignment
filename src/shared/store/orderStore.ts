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
      return orderService.createOrder(order).catch((error) => {
        if (error.message.includes('409')) {
          throw new Error('Order number already exists. Please use a different order number.')
        }
        throw error
      })
    },
    async fetchOrders(page?: number, itemsPerPage?: number): Promise<void> {
      const targetPage = page ?? this.currentPage

      return orderService
        .getOrders({
          page: targetPage,
          itemsPerPage: itemsPerPage ?? this.itemsPerPage,
        })
        .then((response) => {
          this.orders = response.orders.map((order) => ({
            orderNumber: order.orderNumber,
            customerName: order.customerName,
            date: order.date,
            waypoints: order.waypoints.map((waypoint) => ({
              id: waypoint.id,
              address: waypoint.address,
              type: waypoint.type as unknown as WaypointType,
            })),
          }))

          this.totalItems = response.totalItems
          this.currentPage = response.currentPage
          this.itemsPerPage = response.itemsPerPage

          // If we're on a page with no orders and there are orders in total, go to the last page
          if (this.orders.length === 0 && this.totalItems > 0) {
            const lastPage = Math.ceil(this.totalItems / this.itemsPerPage)
            if (lastPage > 0 && targetPage !== lastPage) {
              return this.fetchOrders(lastPage, this.itemsPerPage)
            }
          }
        })
        .catch((error) => {
          throw error
        })
    },
    async getOrder(id: string): Promise<Order | undefined> {
      return orderService.getOrder(id).catch((error) => {
        throw error
      })
    },
    async updateOrder(order: UpdateOrderRequest) {
      return orderService
        .updateOrder(order)
        .then(() => this.fetchOrders())
        .catch((error) => {
          if (error.message.includes('409')) {
            throw new Error('Order number already exists. Please use a different order number.')
          }
          if (error.message.includes('404')) {
            throw new Error('Order not found')
          }
          throw error
        })
    },
    async deleteOrder(id: string) {
      return orderService
        .deleteOrder(id)
        .then(() => this.fetchOrders())
        .catch((error) => {
          throw error
        })
    },
  },
})
