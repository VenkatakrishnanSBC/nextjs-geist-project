'use client';

import Image from 'next/image';
import { Restaurant } from '@/types';
import { Clock, DollarSign, MapPin, Star } from 'lucide-react';

interface RestaurantHeaderProps {
  restaurant: Restaurant;
}

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  return (
    <div className="bg-white shadow-md">
      <div className="relative h-64 w-full">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h1 className="text-4xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-lg mb-2">{restaurant.description}</p>
          <div className="flex items-center space-x-4 text-sm">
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
              <span>Delivery: ${restaurant.deliveryFee}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{restaurant.address}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {restaurant.cuisineType.map((cuisine) => (
              <span
                key={cuisine}
                className="text-xs bg-primary-100 text-primary-700 px-3 py-1 rounded-full"
              >
                {cuisine}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
