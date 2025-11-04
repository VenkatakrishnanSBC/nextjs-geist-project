'use client';

import Image from 'next/image';
import { MenuItem } from '@/types';
import { Plus, Leaf } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import clsx from 'clsx';

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    if (item.isAvailable) {
      addItem(item);
    }
  };

  return (
    <div
      className={clsx(
        'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow',
        !item.isAvailable && 'opacity-60'
      )}
    >
      <div className="relative h-40 w-full">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
        {item.isVegetarian && (
          <div className="absolute top-2 left-2 bg-green-500 text-white p-1 rounded-full">
            <Leaf className="w-4 h-4" />
          </div>
        )}
        {!item.isAvailable && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Unavailable</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
          <span className="text-primary-600 font-bold text-lg">
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {item.description}
        </p>

        <button
          onClick={handleAddToCart}
          disabled={!item.isAvailable}
          className={clsx(
            'w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium transition-colors',
            item.isAvailable
              ? 'bg-primary-600 text-white hover:bg-primary-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          )}
        >
          <Plus className="w-5 h-5" />
          <span>Add to Cart</span>
        </button>
      </div>
    </div>
  );
}
