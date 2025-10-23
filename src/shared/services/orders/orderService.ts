import type { Order } from '@/modules/order/createorder/models/order.model'
import { httpClient } from '../httpClient'
import type { CreateOrderRequest, UpdateOrderRequest } from './request/order.request.models'

export const orderService = {
  getOrders: async (): Promise<Order[]> => {
    const response = await httpClient.get<Order[]>('orders')
    return response
  },
  getOrder: async (id: string): Promise<Order> => {
    const response = await httpClient.get<Order>(`orders/${id}`)
    return response
  },
  createOrder: async (order: CreateOrderRequest): Promise<Order> => {
    const response = await httpClient.post<Order>('orders', order)
    return response
  },
  updateOrder: async (order: UpdateOrderRequest): Promise<Order> => {
    const response = await httpClient.put<Order>(`orders/${order.id}`, order)
    return response
  },
  deleteOrder: async (id: string): Promise<void> => {
    await httpClient.delete<void>(`/orders?id=${id}`)
  },
}
