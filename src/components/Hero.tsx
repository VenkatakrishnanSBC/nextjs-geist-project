'use client';

import { Search } from 'lucide-react';

export function Hero() {
  return (
    <div className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20 mb-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Hungry? Order Now!
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-50">
            Get your favorite food delivered to your doorstep in minutes
          </p>
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Search for restaurants or dishes..."
              className="w-full pl-14 pr-4 py-4 rounded-full text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-primary-300 shadow-lg"
            />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-primary-50">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🍕</span>
              <span>Pizza</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🍣</span>
              <span>Sushi</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🍔</span>
              <span>Burgers</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🌮</span>
              <span>Mexican</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-3xl">🍜</span>
              <span>Asian</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
