import { BaseWaypointType, type BaseOrder } from '../../shared/services/orders/models/order.model'
import type {
  CreateOrderRequest,
  UpdateOrderRequest,
} from '../../shared/services/orders/request/order.request.models'
import type { MockMethod } from 'vite-plugin-mock'

const orders: BaseOrder[] = [
  {
    id: '1',
    orderNumber: '1234567890',
    customerName: 'John Doe',
    date: new Date().toISOString(),
    waypoints: [
      {
        id: '1',
        address: '1234567890',
        type: BaseWaypointType.PICKUP,
      },
      {
        id: '2',
        address: '1234567890',
        type: BaseWaypointType.DELIVERY,
      },
    ],
  },
  {
    id: '2',
    orderNumber: '1234567890',
    customerName: 'Jane Doe',
    date: new Date().toISOString(),
    waypoints: [
      {
        id: '3',
        address: '1234567890',
        type: BaseWaypointType.PICKUP,
      },
      {
        id: '4',
        address: '1234567890',
        type: BaseWaypointType.DELIVERY,
      },
    ],
  },
  {
    id: '3',
    orderNumber: '1234567890',
    customerName: 'Jim Doe',
    date: new Date().toISOString(),
    waypoints: [
      {
        id: '5',
        address: '1234567890',
        type: BaseWaypointType.PICKUP,
      },
      {
        id: '6',
        address: '1234567890',
        type: BaseWaypointType.DELIVERY,
      },
    ],
  },
]

export default [
  {
    url: '/orders',
    method: 'GET',
    response: () => orders,
  },
  {
    url: '/order',
    method: 'GET',
    response: ({ query }: { query: { id: string } }) => {
      const { id } = query
      const order = orders.find((order) => order.id === id)
      if (!order) {
        return {
          code: 404,
          message: 'Order not found',
        }
      }
      return order
    },
  },
  {
    url: '/orders',
    method: 'POST',
    response: ({ body }: { body: CreateOrderRequest }) => {
      orders.push({
        id: crypto.randomUUID(),
        orderNumber: body.orderNumber,
        customerName: body.customerName,
        date: new Date().toISOString(),
        waypoints: body.waypoints.map((waypoint) => ({
          id: crypto.randomUUID(),
          address: waypoint.address,
          type: waypoint.type as BaseWaypointType,
        })),
      })
      return { success: true }
    },
  },
  {
    url: '/orders',
    method: 'PUT',
    response: ({ body }: { body: UpdateOrderRequest }) => {
      const index = orders.findIndex((order) => order.id === body.id)
      if (index !== -1) {
        orders[index] = {
          id: body.id,
          orderNumber: body.orderNumber,
          customerName: body.customerName,
          date: new Date().toISOString(),
          waypoints: body.waypoints.map((waypoint) => ({
            id: waypoint.id,
            address: waypoint.address,
            type: waypoint.type as BaseWaypointType,
          })),
        }
        return { success: true }
      }
      return { success: false }
    },
  },
  {
    url: '/orders',
    method: 'DELETE',
    response: ({ query }: { query: { id: string } }) => {
      const { id } = query
      if (!id) {
        return {
          code: 400,
          message: 'Missing order ID',
        }
      }
      const orderIndex = orders.findIndex((order) => order.id === id)
      if (orderIndex === -1) {
        return {
          code: 404,
          message: 'Order not found',
        }
      }
      orders.splice(orderIndex, 1)
      return {
        code: 200,
        message: `Order with ID ${id} has been deleted`,
      }
    },
  },
] as unknown as MockMethod[]
