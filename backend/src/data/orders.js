export let orders = [
  {
    id: 'order-1',
    restaurantId: 'rest-1',
    riderId: 'rider-1',
    customerName: 'John Doe',
    customerPhone: '+1-202-555-0123',
    deliveryAddress: '456 Oak Street, Apt 3B',
    items: [
      { id: 'item-1', name: 'Bruschetta', quantity: 2, price: 7.5 },
      { id: 'item-3', name: 'Spaghetti Carbonara', quantity: 1, price: 14 }
    ],
    subtotal: 29,
    deliveryFee: 2.5,
    total: 31.5,
    status: 'delivered',
    createdAt: '2025-11-04T10:30:00Z',
    updatedAt: '2025-11-04T11:15:00Z'
  },
  {
    id: 'order-2',
    restaurantId: 'rest-2',
    riderId: 'rider-3',
    customerName: 'Jane Smith',
    customerPhone: '+1-202-555-0156',
    deliveryAddress: '789 Pine Avenue',
    items: [
      { id: 'item-7', name: 'Kung Pao Chicken', quantity: 1, price: 13 },
      { id: 'item-5', name: 'Spring Rolls', quantity: 2, price: 6 }
    ],
    subtotal: 25,
    deliveryFee: 1.5,
    total: 26.5,
    status: 'in_transit',
    createdAt: '2025-11-04T12:00:00Z',
    updatedAt: '2025-11-04T12:30:00Z'
  }
]
