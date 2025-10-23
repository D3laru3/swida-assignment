export interface CreateOrderRequest {
  orderNumber: string
  customerName: string
  waypoints: CreateWaypointRequest[]
}

export interface CreateWaypointRequest {
  address: string
  type: 'pickup' | 'delivery'
}

export interface UpdateOrderRequest {
  id: string
  orderNumber: string
  customerName: string
  waypoints: UpdateWaypointRequest[]
}

export interface UpdateWaypointRequest {
  id: string
  address: string
  type: 'pickup' | 'delivery'
}

export interface GetOrdersRequest {
  page: number
  itemsPerPage: number
}
