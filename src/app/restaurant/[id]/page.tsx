import { mockRestaurants, mockMenuItems } from '@/lib/mock-data';
import { RestaurantHeader } from '@/components/RestaurantHeader';
import { MenuList } from '@/components/MenuList';
import { notFound } from 'next/navigation';

export default function RestaurantPage({ params }: { params: { id: string } }) {
  const restaurant = mockRestaurants.find((r) => r.id === params.id);
  const menuItems = mockMenuItems[params.id] || [];

  if (!restaurant) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <RestaurantHeader restaurant={restaurant} />

      <div className="container mx-auto px-4 py-8">
        <MenuList items={menuItems} restaurantName={restaurant.name} />
      </div>
    </div>
  );
}
