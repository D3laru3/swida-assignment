import { BaseWaypointType, type BaseOrder } from '../../shared/services/orders/models/order.model'
import type { GetOrdersRequest } from '../../shared/services/orders/request/orders.request.models'
import type { MockMethod } from 'vite-plugin-mock'
import type { IncomingMessage, ServerResponse } from 'http'

const orders: BaseOrder[] = [
  {
    id: crypto.randomUUID(),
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
    id: crypto.randomUUID(),
    orderNumber: '1234567891',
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
    id: crypto.randomUUID(),
    orderNumber: '1234567892',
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
    url: '/orders/get',
    method: 'POST',
    response: ({ body }: { body: GetOrdersRequest }) => ({
      orders: orders.slice((body.page - 1) * body.itemsPerPage, body.page * body.itemsPerPage),
      totalItems: orders.length,
      currentPage: body.page,
      itemsPerPage: body.itemsPerPage,
    }),
  },
  {
    url: '/order',
    method: 'GET',
    response: ({ query }: { query: { id: string } }) => {
      const { id } = query
      const order = orders.find((order) => order.id === id)
      if (!order) {
        return {
          status: 404,
          statusText: 'Not Found',
          body: {
            success: false,
            message: 'Order not found',
          },
        }
      }
      return order
    },
  },
  {
    url: '/orders/create',
    method: 'POST',
    rawResponse: function (req: IncomingMessage, res: ServerResponse) {
      let body = ''
      req.on('data', (chunk: Buffer) => {
        body += chunk.toString()
      })
      req.on('end', () => {
        try {
          const data = JSON.parse(body)
          if (data.orderNumber && orders.some((order) => order.orderNumber === data.orderNumber)) {
            res.statusCode = 409
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                success: false,
                message: 'Order number already exists',
              }),
            )
            return
          }

          // Create the order
          orders.push({
            id: crypto.randomUUID(),
            orderNumber: data.orderNumber,
            customerName: data.customerName,
            date: new Date().toISOString(),
            waypoints:
              data.waypoints.map((waypoint: { address: string; type: string }) => ({
                id: crypto.randomUUID(),
                address: waypoint.address,
                type: waypoint.type,
              })) || [],
          })

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: true }))
        } catch {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Invalid JSON' }))
        }
      })
    },
  },
  {
    url: '/orders/update',
    method: 'PUT',
    rawResponse: function (req: IncomingMessage, res: ServerResponse) {
      let body = ''
      req.on('data', (chunk: Buffer) => {
        body += chunk.toString()
      })
      req.on('end', () => {
        try {
          const data = JSON.parse(body)
          const index = orders.findIndex((order) => order.id === data.id)

          if (index === -1) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                success: false,
                message: 'Order not found',
              }),
            )
            return
          }

          // Check if order number already exists (excluding current order)
          if (
            data.orderNumber &&
            orders.some((order) => order.id !== data.id && order.orderNumber === data.orderNumber)
          ) {
            res.statusCode = 409
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                success: false,
                message: 'Order number already exists',
              }),
            )
            return
          }

          // Update the order
          orders[index] = {
            id: data.id,
            orderNumber: data.orderNumber,
            customerName: data.customerName,
            date: new Date().toISOString(),
            waypoints: data.waypoints.map((waypoint: { address: string; type: string }) => ({
              id: crypto.randomUUID(),
              address: waypoint.address,
              type: waypoint.type,
            })),
          }

          res.statusCode = 200
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: true }))
        } catch {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ success: false, message: 'Invalid JSON' }))
        }
      })
    },
  },
  {
    url: '/orders',
    method: 'DELETE',
    response: ({ query }: { query: { id: string } }) => {
      const { id } = query
      if (!id) {
        return {
          status: 400,
          statusText: 'Bad Request',
          body: {
            success: false,
            message: 'Missing order ID',
          },
        }
      }
      const orderIndex = orders.findIndex((order) => order.id === id)
      if (orderIndex === -1) {
        return {
          status: 404,
          statusText: 'Not Found',
          body: {
            success: false,
            message: 'Order not found',
          },
        }
      }
      orders.splice(orderIndex, 1)
      return {
        success: true,
        message: `Order with ID ${id} has been deleted`,
      }
    },
  },
] as unknown as MockMethod[]
