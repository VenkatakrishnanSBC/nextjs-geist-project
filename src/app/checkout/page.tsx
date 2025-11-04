'use client';

import { useCartStore } from '@/store/cartStore';
import { mockRestaurants } from '@/lib/mock-data';
import { CheckoutForm } from '@/components/CheckoutForm';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { useEffect } from 'react';

export default function CheckoutPage() {
  const { items, getTotalAmount, restaurantId } = useCartStore();

  useEffect(() => {
    if (items.length === 0) {
      redirect('/cart');
    }
  }, [items.length]);

  if (items.length === 0) {
    return null;
  }

  const restaurant = restaurantId
    ? mockRestaurants.find((r) => r.id === restaurantId)
    : null;

  const subtotal = getTotalAmount();
  const deliveryFee = restaurant?.deliveryFee || 0;
  const tax = subtotal * 0.1;
  const total = subtotal + deliveryFee + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CheckoutForm total={total} restaurant={restaurant} />
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Order Summary
            </h2>

            {restaurant && (
              <div className="mb-4 pb-4 border-b">
                <h3 className="font-semibold text-gray-900">{restaurant.name}</h3>
                <p className="text-gray-600 text-sm">{restaurant.address}</p>
              </div>
            )}

            <div className="space-y-2 mb-4">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="text-gray-900 font-medium">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-4 pb-4 border-b border-t pt-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
