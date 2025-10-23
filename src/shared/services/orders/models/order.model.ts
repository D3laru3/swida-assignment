export interface BaseOrder {
  id: string
  orderNumber: string
  customerName: string
  date: string
  waypoints: BaseWaypoint[]
}

export interface BaseWaypoint {
  id: string
  address: string
  type: BaseWaypointType
}

export enum BaseWaypointType {
  PICKUP = 'pickup',
  DELIVERY = 'delivery',
}
