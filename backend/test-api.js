import express from 'express'
import cors from 'cors'
import restaurantRoutes from './src/routes/restaurants.js'
import menuRoutes from './src/routes/menus.js'
import orderRoutes from './src/routes/orders.js'
import riderRoutes from './src/routes/riders.js'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/restaurants', restaurantRoutes)
app.use('/menus', menuRoutes)
app.use('/orders', orderRoutes)
app.use('/riders', riderRoutes)

console.log('✓ All routes imported successfully')
console.log('✓ Express app configured')
console.log('\nAvailable endpoints:')
console.log('  GET    /restaurants')
console.log('  GET    /restaurants/:id')
console.log('  POST   /restaurants')
console.log('  PUT    /restaurants/:id')
console.log('  DELETE /restaurants/:id')
console.log('')
console.log('  GET    /menus')
console.log('  GET    /menus/:id')
console.log('  GET    /menus/restaurant/:restaurantId')
console.log('  POST   /menus')
console.log('  PUT    /menus/:id')
console.log('  DELETE /menus/:id')
console.log('')
console.log('  GET    /orders')
console.log('  GET    /orders/:id')
console.log('  GET    /orders/status/:status')
console.log('  POST   /orders')
console.log('  PUT    /orders/:id')
console.log('  DELETE /orders/:id')
console.log('')
console.log('  GET    /riders')
console.log('  GET    /riders/available')
console.log('  GET    /riders/:id')
console.log('  POST   /riders')
console.log('  PUT    /riders/:id')
console.log('  DELETE /riders/:id')
console.log('\n✓ Backend API is ready!')
