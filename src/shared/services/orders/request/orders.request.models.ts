export interface CreateOrderRequest {
  orderNumber: string
  customerName: string
  waypoints: CreateWaypointRequest[]
}

export interface CreateWaypointRequest {
  address: string
  type: WaypointType
}

export enum WaypointType {
  PICKUP = 'pickup',
  DELIVERY = 'delivery',
}

export interface UpdateOrderRequest {
  id: string
  orderNumber: string
  customerName: string
  waypoints: CreateWaypointRequest[]
}
export interface GetOrdersRequest {
  page: number
  itemsPerPage: number
}
