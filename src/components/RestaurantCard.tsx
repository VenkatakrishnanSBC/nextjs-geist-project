'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Restaurant } from '@/types';
import { Clock, DollarSign, Star } from 'lucide-react';
import clsx from 'clsx';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div className={clsx(
        'bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer',
        !restaurant.isOpen && 'opacity-60'
      )}>
        <div className="relative h-48 w-full">
          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            className="object-cover"
          />
          {!restaurant.isOpen && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold text-lg">Closed</span>
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            {restaurant.name}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {restaurant.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-3">
            {restaurant.cuisineType.map((cuisine) => (
              <span
                key={cuisine}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {cuisine}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{restaurant.rating}</span>
            </div>

            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{restaurant.deliveryTime}</span>
            </div>

            <div className="flex items-center space-x-1">
              <DollarSign className="w-4 h-4" />
              <span>${restaurant.deliveryFee}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
