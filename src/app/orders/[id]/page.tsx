'use client';

import { Order, OrderStatus } from '@/types';
import { mockRestaurants } from '@/lib/mock-data';
import { ArrowLeft, CheckCircle, Clock, MapPin, Package, Truck } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';

// Mock order data
const mockOrder: Order = {
  id: 'ORD-1234567890',
  userId: 'user-1',
  restaurantId: '1',
  items: [
    {
      id: '1-1',
      restaurantId: '1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with tomato, mozzarella, and basil',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400',
      category: 'Pizza',
      isVegetarian: true,
      isAvailable: true,
      quantity: 2,
    },
    {
      id: '1-3',
      restaurantId: '1',
      name: 'Caesar Salad',
      description: 'Fresh romaine lettuce with Caesar dressing',
      price: 8.99,
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
      category: 'Salads',
      isVegetarian: true,
      isAvailable: true,
      quantity: 1,
    },
  ],
  totalAmount: 45.99,
  deliveryAddress: '123 Main St, New York, NY 10001',
  status: OrderStatus.OUT_FOR_DELIVERY,
  createdAt: new Date(Date.now() - 1000 * 60 * 30),
  estimatedDelivery: new Date(Date.now() + 1000 * 60 * 15),
};

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const order = mockOrder;
  const restaurant = mockRestaurants.find((r) => r.id === order.restaurantId);

  const orderSteps = [
    { status: OrderStatus.CONFIRMED, label: 'Order Confirmed', icon: CheckCircle },
    { status: OrderStatus.PREPARING, label: 'Preparing', icon: Package },
    { status: OrderStatus.OUT_FOR_DELIVERY, label: 'Out for Delivery', icon: Truck },
    { status: OrderStatus.DELIVERED, label: 'Delivered', icon: CheckCircle },
  ];

  const currentStepIndex = orderSteps.findIndex((step) => step.status === order.status);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/orders"
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Orders</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Order #{order.id}
        </h1>
        <p className="text-gray-600">Placed on {formatDate(order.createdAt)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Order Status */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Order Status
            </h2>

            <div className="relative">
              {orderSteps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;

                return (
                  <div key={step.status} className="flex items-start mb-8 last:mb-0">
                    {index < orderSteps.length - 1 && (
                      <div
                        className={clsx(
                          'absolute left-5 top-12 w-0.5 h-16',
                          isCompleted ? 'bg-primary-600' : 'bg-gray-300'
                        )}
                      />
                    )}

                    <div
                      className={clsx(
                        'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center z-10',
                        isCompleted
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-200 text-gray-400'
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="ml-4">
                      <h3
                        className={clsx(
                          'font-semibold',
                          isCurrent ? 'text-primary-600' : 'text-gray-900'
                        )}
                      >
                        {step.label}
                      </h3>
                      {isCurrent && order.estimatedDelivery && (
                        <p className="text-sm text-gray-600 mt-1">
                          Estimated delivery: {formatDate(order.estimatedDelivery)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Order Items
            </h2>

            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          {/* Restaurant Info */}
          {restaurant && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Restaurant
              </h2>
              <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
              <p className="text-gray-600 text-sm mt-1">{restaurant.address}</p>
            </div>
          )}

          {/* Delivery Address */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Delivery Address
            </h2>
            <div className="flex items-start space-x-2">
              <MapPin className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">{order.deliveryAddress}</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Order Summary
            </h2>
            <div className="space-y-2 mb-4 pb-4 border-b">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>$34.97</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>$2.99</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>$8.03</span>
              </div>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>${order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
