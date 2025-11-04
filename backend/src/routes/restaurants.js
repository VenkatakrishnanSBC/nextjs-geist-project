import express from 'express'
import { restaurants } from '../data/restaurants.js'

const router = express.Router()

// GET all restaurants
router.get('/', (req, res) => {
  res.json(restaurants)
})

// GET restaurant by id
router.get('/:id', (req, res) => {
  const restaurant = restaurants.find(r => r.id === req.params.id)
  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurant not found' })
  }
  res.json(restaurant)
})

// POST create new restaurant
router.post('/', (req, res) => {
  const { name, cuisine, rating, deliveryFee, estimatedDeliveryMinutes, address } = req.body
  
  if (!name || !cuisine || !address) {
    return res.status(400).json({ error: 'Missing required fields: name, cuisine, address' })
  }

  const newRestaurant = {
    id: `rest-${Date.now()}`,
    name,
    cuisine,
    rating: rating || 0,
    deliveryFee: deliveryFee || 0,
    estimatedDeliveryMinutes: estimatedDeliveryMinutes || 30,
    address
  }

  restaurants.push(newRestaurant)
  res.status(201).json(newRestaurant)
})

// PUT update restaurant
router.put('/:id', (req, res) => {
  const index = restaurants.findIndex(r => r.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Restaurant not found' })
  }

  const { name, cuisine, rating, deliveryFee, estimatedDeliveryMinutes, address } = req.body
  
  restaurants[index] = {
    ...restaurants[index],
    ...(name && { name }),
    ...(cuisine && { cuisine }),
    ...(rating !== undefined && { rating }),
    ...(deliveryFee !== undefined && { deliveryFee }),
    ...(estimatedDeliveryMinutes !== undefined && { estimatedDeliveryMinutes }),
    ...(address && { address })
  }

  res.json(restaurants[index])
})

// DELETE restaurant
router.delete('/:id', (req, res) => {
  const index = restaurants.findIndex(r => r.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Restaurant not found' })
  }

  const deleted = restaurants.splice(index, 1)
  res.json({ message: 'Restaurant deleted', restaurant: deleted[0] })
})

export default router
