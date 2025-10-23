import type { BaseOrder } from '../models/order.model'

export interface OrdersResponse {
  orders: BaseOrder[]
  totalItems: number
  currentPage: number
  itemsPerPage: number
}
