import { RestaurantList } from '@/components/RestaurantList';
import { Hero } from '@/components/Hero';

export default function Home() {
  return (
    <div>
      <Hero />

      <div className="container mx-auto px-4 pb-12">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Popular Restaurants
        </h2>
        <RestaurantList />
      </div>
    </div>
  );
}
