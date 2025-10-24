import { BaseWaypointType, type BaseOrder } from '../../shared/services/orders/models/order.model'
import type { GetOrdersRequest } from '../../shared/services/orders/request/orders.request.models'
import type { MockMethod } from 'vite-plugin-mock'
import type { IncomingMessage, ServerResponse } from 'http'
const orders: Map<string, BaseOrder> = new Map<string, BaseOrder>([
  [
    '0',
    {
      orderNumber: '0',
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
  ],
  [
    '1',
    {
      orderNumber: '1',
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
  ],
  [
    '2',
    {
      orderNumber: '2',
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
  ],
])

export default [
  {
    url: '/orders/get',
    method: 'POST',
    response: ({ body }: { body: GetOrdersRequest }) => ({
      orders: Array.from(orders.values()).slice(
        (body.page - 1) * body.itemsPerPage,
        body.page * body.itemsPerPage,
      ),
      totalItems: orders.size,
      currentPage: body.page,
      itemsPerPage: body.itemsPerPage,
    }),
  },
  {
    url: '/order',
    method: 'GET',
    response: ({ query }: { query: { id: string } }) => {
      const { id } = query
      const order = orders.get(id)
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
          if (data.orderNumber && orders.has(data.orderNumber)) {
            res.statusCode = 409
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: false, message: 'Order number already exists' }))
            return
          }

          // Create the order
          orders.set(data.orderNumber, {
            orderNumber: data.orderNumber,
            customerName: data.customerName,
            date: data.date,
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
          const order = orders.get(data.orderNumber)
          if (!order) {
            res.statusCode = 404
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: false, message: 'Order not found' }))
            return
          }

          // Check if order number already exists (excluding current order)
          if (
            data.orderNumber &&
            orders.has(data.orderNumber) &&
            orders.get(data.orderNumber)?.orderNumber !== data.orderNumber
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
          orders.set(data.orderNumber, {
            orderNumber: data.orderNumber,
            customerName: data.customerName,
            date: data.date,
            waypoints: data.waypoints.map((waypoint: { address: string; type: string }) => ({
              id: crypto.randomUUID(),
              address: waypoint.address,
              type: waypoint.type,
            })),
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
      const order = orders.get(id)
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
      orders.delete(id)
      return {
        success: true,
        message: `Order with ID ${id} has been deleted`,
      }
    },
  },
] as unknown as MockMethod[]
