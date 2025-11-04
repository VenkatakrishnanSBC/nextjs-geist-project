import express from 'express'
import { riders } from '../data/riders.js'

const router = express.Router()

// GET all riders
router.get('/', (req, res) => {
  res.json(riders)
})

// GET available riders only
router.get('/available', (req, res) => {
  const availableRiders = riders.filter(r => r.isAvailable)
  res.json(availableRiders)
})

// GET rider by id
router.get('/:id', (req, res) => {
  const rider = riders.find(r => r.id === req.params.id)
  if (!rider) {
    return res.status(404).json({ error: 'Rider not found' })
  }
  res.json(rider)
})

// POST create new rider
router.post('/', (req, res) => {
  const { name, phone, vehicle, rating, isAvailable } = req.body
  
  if (!name || !phone || !vehicle) {
    return res.status(400).json({ error: 'Missing required fields: name, phone, vehicle' })
  }

  const newRider = {
    id: `rider-${Date.now()}`,
    name,
    phone,
    vehicle,
    rating: rating || 0,
    isAvailable: isAvailable !== undefined ? isAvailable : true
  }

  riders.push(newRider)
  res.status(201).json(newRider)
})

// PUT update rider
router.put('/:id', (req, res) => {
  const index = riders.findIndex(r => r.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Rider not found' })
  }

  const { name, phone, vehicle, rating, isAvailable } = req.body
  
  riders[index] = {
    ...riders[index],
    ...(name && { name }),
    ...(phone && { phone }),
    ...(vehicle && { vehicle }),
    ...(rating !== undefined && { rating }),
    ...(isAvailable !== undefined && { isAvailable })
  }

  res.json(riders[index])
})

// DELETE rider
router.delete('/:id', (req, res) => {
  const index = riders.findIndex(r => r.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Rider not found' })
  }

  const deleted = riders.splice(index, 1)
  res.json({ message: 'Rider deleted', rider: deleted[0] })
})

export default router
