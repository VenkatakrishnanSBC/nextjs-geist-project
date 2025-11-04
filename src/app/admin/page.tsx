'use client';

import { useState } from 'react';
import { mockRestaurants } from '@/lib/mock-data';
import { BarChart, Package, DollarSign, Users, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  const stats = [
    {
      label: 'Total Orders',
      value: '142',
      change: '+12.5%',
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      label: 'Revenue',
      value: '$4,328',
      change: '+8.2%',
      icon: DollarSign,
      color: 'bg-green-500',
    },
    {
      label: 'Active Users',
      value: '1,234',
      change: '+5.7%',
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      label: 'Average Order',
      value: '$30.48',
      change: '+3.1%',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-sm font-medium">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Restaurant Management */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-900">
            Restaurant Management
          </h2>
          <button className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
            Add Restaurant
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                  Restaurant
                </th>
                <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                  Rating
                </th>
                <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                  Orders
                </th>
                <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-gray-700 font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {mockRestaurants.map((restaurant) => (
                <tr key={restaurant.id} className="border-b hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-gray-900">
                        {restaurant.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {restaurant.cuisineType.join(', ')}
                      </p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-yellow-600 font-medium">
                      {restaurant.rating}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-900">
                      {Math.floor(Math.random() * 100)}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        restaurant.isOpen
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {restaurant.isOpen ? 'Open' : 'Closed'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="text-primary-600 hover:text-primary-700 font-medium mr-3">
                      Edit
                    </button>
                    <button className="text-red-600 hover:text-red-700 font-medium">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Recent Orders
        </h2>

        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
            >
              <div>
                <p className="font-medium text-gray-900">Order #ORD-123456{i}</p>
                <p className="text-sm text-gray-600">
                  {mockRestaurants[i % mockRestaurants.length].name}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  ${(Math.random() * 50 + 20).toFixed(2)}
                </p>
                <p className="text-sm text-gray-600">
                  {Math.floor(Math.random() * 60)} mins ago
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
