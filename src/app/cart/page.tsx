'use client';

import { useCartStore } from '@/store/cartStore';
import { CartItemComponent } from '@/components/CartItem';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { mockRestaurants } from '@/lib/mock-data';

export default function CartPage() {
  const { items, getTotalAmount, getTotalItems, restaurantId } = useCartStore();
  const totalAmount = getTotalAmount();
  const totalItems = getTotalItems();

  const restaurant = restaurantId
    ? mockRestaurants.find((r) => r.id === restaurantId)
    : null;

  const deliveryFee = restaurant?.deliveryFee || 0;
  const subtotal = totalAmount;
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + deliveryFee + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-600 mb-6">
            Add items from a restaurant to get started
          </p>
          <Link
            href="/"
            className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {restaurant && (
            <div className="bg-white rounded-lg shadow-md p-4 mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {restaurant.name}
              </h2>
              <p className="text-gray-600 text-sm">{restaurant.address}</p>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md divide-y">
            {items.map((item) => (
              <CartItemComponent key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Order Summary
            </h2>

            <div className="space-y-3 mb-4 pb-4 border-b">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({totalItems} items)</span>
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

            <div className="flex justify-between text-lg font-bold text-gray-900 mb-6">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <Link
              href="/checkout"
              className="w-full flex items-center justify-center space-x-2 bg-primary-600 text-white py-3 px-4 rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            {restaurant && restaurant.minOrder > subtotal && (
              <p className="text-sm text-red-600 mt-4 text-center">
                Minimum order: ${restaurant.minOrder.toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
