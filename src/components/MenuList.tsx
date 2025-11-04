'use client';

import { MenuItem } from '@/types';
import { MenuItemCard } from './MenuItemCard';
import { useMemo } from 'react';

interface MenuListProps {
  items: MenuItem[];
  restaurantName: string;
}

export function MenuList({ items, restaurantName }: MenuListProps) {
  const categories = useMemo(() => {
    const categoryMap = new Map<string, MenuItem[]>();
    items.forEach((item) => {
      const existing = categoryMap.get(item.category) || [];
      categoryMap.set(item.category, [...existing, item]);
    });
    return Array.from(categoryMap.entries());
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg">No menu items available</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {categories.map(([category, categoryItems]) => (
        <div key={category}>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
