import type { Order } from '@/modules/order/createorder/models/order.model'
import { httpClient } from '../httpClient'
import type {
  CreateOrderRequest,
  GetOrdersRequest,
  UpdateOrderRequest,
} from './request/orders.request.models'
import type { OrdersResponse } from './response/orders.response.models'

export const orderService = {
  getOrders: async (request: GetOrdersRequest): Promise<OrdersResponse> => {
    const response = await httpClient.post<OrdersResponse>('/orders/get', request)
    return response
  },
  getOrder: async (id: string): Promise<Order> => {
    const response = await httpClient.get<Order>(`/order?id=${id}`)
    return response
  },
  createOrder: async (order: CreateOrderRequest): Promise<Order> => {
    const response = await httpClient.post<Order>('/orders/create', order)
    return response
  },
  updateOrder: async (order: UpdateOrderRequest): Promise<Order> => {
    const response = await httpClient.put<Order>('/orders/update', order)
    return response
  },
  deleteOrder: async (id: string): Promise<void> => {
    await httpClient.delete<void>(`/orders?id=${id}`)
  },
}
