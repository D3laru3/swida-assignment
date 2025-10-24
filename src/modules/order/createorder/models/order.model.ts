export interface Order {
  orderNumber: string
  customerName: string
  date: string
  waypoints: Waypoint[]
}

export interface Waypoint {
  id: string
  address: string
  type: WaypointType
}

export enum WaypointType {
  PICKUP = 'pickup',
  DELIVERY = 'delivery',
}
