'use client';

import { Package, Clock } from 'lucide-react';
import { OrderCard } from '@/components/OrderCard';
import { Order, OrderStatus } from '@/types';
import Link from 'next/link';

// Mock orders data
const mockOrders: Order[] = [
  {
    id: 'ORD-1234567890',
    userId: 'user-1',
    restaurantId: '1',
    items: [],
    totalAmount: 45.99,
    deliveryAddress: '123 Main St, New York, NY 10001',
    status: OrderStatus.OUT_FOR_DELIVERY,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    estimatedDelivery: new Date(Date.now() + 1000 * 60 * 15), // 15 minutes from now
  },
  {
    id: 'ORD-1234567891',
    userId: 'user-1',
    restaurantId: '2',
    items: [],
    totalAmount: 62.50,
    deliveryAddress: '123 Main St, New York, NY 10001',
    status: OrderStatus.DELIVERED,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
  },
  {
    id: 'ORD-1234567892',
    userId: 'user-1',
    restaurantId: '3',
    items: [],
    totalAmount: 28.99,
    deliveryAddress: '123 Main St, New York, NY 10001',
    status: OrderStatus.PREPARING,
    createdAt: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    estimatedDelivery: new Date(Date.now() + 1000 * 60 * 35), // 35 minutes from now
  },
];

export default function OrdersPage() {
  const activeOrders = mockOrders.filter(
    (order) =>
      order.status !== OrderStatus.DELIVERED &&
      order.status !== OrderStatus.CANCELLED
  );

  const pastOrders = mockOrders.filter(
    (order) =>
      order.status === OrderStatus.DELIVERED ||
      order.status === OrderStatus.CANCELLED
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Orders</h1>

      {activeOrders.length > 0 && (
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-semibold text-gray-900">
              Active Orders
            </h2>
          </div>
          <div className="space-y-4">
            {activeOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </div>
      )}

      {pastOrders.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Package className="w-6 h-6 text-gray-600" />
            <h2 className="text-2xl font-semibold text-gray-900">
              Past Orders
            </h2>
          </div>
          <div className="space-y-4">
            {pastOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </div>
      )}

      {mockOrders.length === 0 && (
        <div className="text-center py-16">
          <Package className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            No orders yet
          </h2>
          <p className="text-gray-600 mb-6">
            Start ordering from your favorite restaurants
          </p>
          <Link
            href="/"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Browse Restaurants
          </Link>
        </div>
      )}
    </div>
  );
}
