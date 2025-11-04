import express from 'express'
import cors from 'cors'
import morgan from 'morgan'

import restaurantRoutes from './routes/restaurants.js'
import menuRoutes from './routes/menus.js'
import orderRoutes from './routes/orders.js'
import riderRoutes from './routes/riders.js'

const PORT = process.env.PORT || 4000

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Restaurant Delivery API' })
})

app.use('/restaurants', restaurantRoutes)
app.use('/menus', menuRoutes)
app.use('/orders', orderRoutes)
app.use('/riders', riderRoutes)

app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal Server Error' })
})

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})
