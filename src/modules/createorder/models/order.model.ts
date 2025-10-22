export interface Order {
  id: string
  orderNumber: string
  customerName: string
  date: Date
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
