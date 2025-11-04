'use client';

import { Order, OrderStatus } from '@/types';
import { mockRestaurants } from '@/lib/mock-data';
import { Clock, MapPin, Package, CheckCircle, Truck } from 'lucide-react';
import Link from 'next/link';
import clsx from 'clsx';

interface OrderCardProps {
  order: Order;
}

const statusConfig = {
  [OrderStatus.PENDING]: {
    label: 'Order Pending',
    icon: Clock,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  [OrderStatus.CONFIRMED]: {
    label: 'Order Confirmed',
    icon: CheckCircle,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  [OrderStatus.PREPARING]: {
    label: 'Preparing Your Order',
    icon: Package,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  [OrderStatus.OUT_FOR_DELIVERY]: {
    label: 'Out for Delivery',
    icon: Truck,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  [OrderStatus.DELIVERED]: {
    label: 'Delivered',
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  [OrderStatus.CANCELLED]: {
    label: 'Cancelled',
    icon: Clock,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
};

export function OrderCard({ order }: OrderCardProps) {
  const restaurant = mockRestaurants.find((r) => r.id === order.restaurantId);
  const config = statusConfig[order.status];
  const Icon = config.icon;

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <Link href={`/orders/${order.id}`}>
      <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              {restaurant?.name || 'Unknown Restaurant'}
            </h3>
            <p className="text-sm text-gray-600">Order #{order.id}</p>
          </div>
          <div className={clsx('flex items-center space-x-2 px-3 py-1 rounded-full', config.bgColor)}>
            <Icon className={clsx('w-4 h-4', config.color)} />
            <span className={clsx('text-sm font-medium', config.color)}>
              {config.label}
            </span>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span>{order.deliveryAddress}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>Ordered: {formatDate(order.createdAt)}</span>
          </div>
          {order.estimatedDelivery && (
            <div className="flex items-center space-x-2">
              <Truck className="w-4 h-4" />
              <span>Estimated: {formatDate(order.estimatedDelivery)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <span className="text-gray-600">Total Amount</span>
          <span className="text-lg font-bold text-gray-900">
            ${order.totalAmount.toFixed(2)}
          </span>
        </div>
      </div>
    </Link>
  );
}
