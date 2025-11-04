import express from 'express'
import { menus } from '../data/menus.js'

const router = express.Router()

// GET all menus
router.get('/', (req, res) => {
  res.json(menus)
})

// GET menu by id
router.get('/:id', (req, res) => {
  const menu = menus.find(m => m.id === req.params.id)
  if (!menu) {
    return res.status(404).json({ error: 'Menu not found' })
  }
  res.json(menu)
})

// GET menu by restaurant id
router.get('/restaurant/:restaurantId', (req, res) => {
  const menu = menus.find(m => m.restaurantId === req.params.restaurantId)
  if (!menu) {
    return res.status(404).json({ error: 'Menu not found for this restaurant' })
  }
  res.json(menu)
})

// POST create new menu
router.post('/', (req, res) => {
  const { restaurantId, categories } = req.body
  
  if (!restaurantId || !categories) {
    return res.status(400).json({ error: 'Missing required fields: restaurantId, categories' })
  }

  const newMenu = {
    id: `menu-${Date.now()}`,
    restaurantId,
    categories
  }

  menus.push(newMenu)
  res.status(201).json(newMenu)
})

// PUT update menu
router.put('/:id', (req, res) => {
  const index = menus.findIndex(m => m.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Menu not found' })
  }

  const { restaurantId, categories } = req.body
  
  menus[index] = {
    ...menus[index],
    ...(restaurantId && { restaurantId }),
    ...(categories && { categories })
  }

  res.json(menus[index])
})

// DELETE menu
router.delete('/:id', (req, res) => {
  const index = menus.findIndex(m => m.id === req.params.id)
  if (index === -1) {
    return res.status(404).json({ error: 'Menu not found' })
  }

  const deleted = menus.splice(index, 1)
  res.json({ message: 'Menu deleted', menu: deleted[0] })
})

export default router
