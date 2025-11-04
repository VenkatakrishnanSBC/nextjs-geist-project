# Restaurant Delivery Backend API

A REST API for a restaurant and food delivery application built with Express.js.

## Features

- Restaurant management (CRUD operations)
- Menu management with categories and items
- Order processing and tracking
- Rider/delivery driver management
- In-memory data storage

## Installation

```bash
npm install --legacy-peer-deps
```

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

### Linting
```bash
npm run lint
```

## API Endpoints

### Restaurants
- `GET /restaurants` - Get all restaurants
- `GET /restaurants/:id` - Get restaurant by ID
- `POST /restaurants` - Create new restaurant
- `PUT /restaurants/:id` - Update restaurant
- `DELETE /restaurants/:id` - Delete restaurant

### Menus
- `GET /menus` - Get all menus
- `GET /menus/:id` - Get menu by ID
- `GET /menus/restaurant/:restaurantId` - Get menu by restaurant ID
- `POST /menus` - Create new menu
- `PUT /menus/:id` - Update menu
- `DELETE /menus/:id` - Delete menu

### Orders
- `GET /orders` - Get all orders
- `GET /orders/:id` - Get order by ID
- `GET /orders/status/:status` - Get orders by status
- `POST /orders` - Create new order
- `PUT /orders/:id` - Update order (status, assign rider)
- `DELETE /orders/:id` - Delete order

### Riders
- `GET /riders` - Get all riders
- `GET /riders/available` - Get available riders only
- `GET /riders/:id` - Get rider by ID
- `POST /riders` - Create new rider
- `PUT /riders/:id` - Update rider
- `DELETE /riders/:id` - Delete rider

## Data Models

### Restaurant
```json
{
  "id": "rest-1",
  "name": "La Piazza Italiana",
  "cuisine": "Italian",
  "rating": 4.7,
  "deliveryFee": 2.5,
  "estimatedDeliveryMinutes": 35,
  "address": "123 Olive Street"
}
```

### Menu
```json
{
  "id": "menu-1",
  "restaurantId": "rest-1",
  "categories": [
    {
      "id": "cat-1",
      "name": "Antipasti",
      "items": [
        {
          "id": "item-1",
          "name": "Bruschetta",
          "price": 7.5,
          "description": "Grilled bread topped with fresh tomato, garlic, and basil."
        }
      ]
    }
  ]
}
```

### Order
```json
{
  "id": "order-1",
  "restaurantId": "rest-1",
  "riderId": "rider-1",
  "customerName": "John Doe",
  "customerPhone": "+1-202-555-0123",
  "deliveryAddress": "456 Oak Street, Apt 3B",
  "items": [
    {
      "id": "item-1",
      "name": "Bruschetta",
      "quantity": 2,
      "price": 7.5
    }
  ],
  "subtotal": 29,
  "deliveryFee": 2.5,
  "total": 31.5,
  "status": "delivered",
  "createdAt": "2025-11-04T10:30:00Z",
  "updatedAt": "2025-11-04T11:15:00Z"
}
```

### Rider
```json
{
  "id": "rider-1",
  "name": "Alex Johnson",
  "phone": "+1-202-555-0148",
  "vehicle": "Scooter",
  "rating": 4.8,
  "isAvailable": true
}
```

## Technologies

- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger
- **UUID** - Unique ID generation
- **ESLint** - Code linting

## License

MIT
