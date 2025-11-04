import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import { orders } from '../data/orders.js'

const router = express.Router()

// GET all orders
router.get('/', (req, res) => {
  res.json(orders)
})

// GET order by id
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id)
  if (!order) {
    return res.status(404).json({ error: 'Order not found' })
  }
  res.json(order)
})

// GET orders by status
router.get('/status/:status', (req, res) => {
  const filteredOrders = orders.filter(o => o.status === req.params.status)
  res.json(filteredOrders)
})

// POST create new order
router.post('/', (req, res) => {
  const { restaurantId, customerName, customerPhone, deliveryAddress, items, subtotal, deliveryFee } = req.body
  
  if (!restaurantId || !customerName || !customerPhone || !deliveryAddress || !items || !items.length) {
    return res.status(400).json({ error: 'Missing required fields: restaurantId, customerName, customerPhone, deliveryAddress, items' })
  }

  const newOrder = {
    id: `order-${uuidv4()}`,
    restaurantId,
    riderId: null,
    customerName,
    customerPhone,
    deliveryAddress,
    items,
    subtotal: subtotal || items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    deliveryFee: deliveryFee || 0,
    total: (subtotal || items.reduce((sum, item) => sum + (item.price * item.quantity), 0)) + (deliveryFee || 0),
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }

  orders.push(newOrder)
  res.status(201).json(newOrder)
})

// PUT update order (status, assign rider, etc.)
router.put('/:id', (req, res) => {
  const index = orders.findIndex(o => o.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Order not found' })
  }

  const { status, riderId } = req.body
  
  orders[index] = {
    ...orders[index],
    ...(status && { status }),
    ...(riderId !== undefined && { riderId }),
    updatedAt: new Date().toISOString()
  }

  res.json(orders[index])
})

// DELETE order
router.delete('/:id', (req, res) => {
  const index = orders.findIndex(o => o.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Order not found' })
  }

  const deleted = orders.splice(index, 1)
  res.json({ message: 'Order deleted', order: deleted[0] })
})

export default router
