'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import OrderCard from '@/components/OrderCard';
import BottomNav from '@/components/BottomNav';

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');

  const activeOrders = [
    {
      orderId: '12345',
      items: [
        { name: 'Butter Chicken', quantity: 1 },
        { name: 'Naan', quantity: 2 }
      ],
      cookName: 'Priya\'s Kitchen',
      totalAmount: 299,
      status: 'preparing' as const,
      orderDate: 'Today, 12:30 PM'
    }
  ];

  const pastOrders = [
    {
      orderId: '12344',
      items: [
        { name: 'Masala Dosa', quantity: 2 }
      ],
      cookName: 'Lakshmi\'s Home',
      totalAmount: 298,
      status: 'delivered' as const,
      orderDate: 'Yesterday, 7:15 PM'
    },
    {
      orderId: '12343',
      items: [
        { name: 'Biryani Special', quantity: 1 }
      ],
      cookName: 'Noor\'s Kitchen',
      totalAmount: 349,
      status: 'delivered' as const,
      orderDate: '2 days ago'
    }
  ];

  const orders = activeTab === 'active' ? activeOrders : pastOrders;

  return (
    <div className="min-h-screen pb-20">
      <Header title="My Orders" />

      <div className="flex border-b border-light-grey">
        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 py-3 text-body font-medium border-b-2 transition-colors ${
            activeTab === 'active'
              ? 'border-primary-orange text-primary-orange'
              : 'border-transparent text-gray-500'
          }`}
        >
          Active Orders
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`flex-1 py-3 text-body font-medium border-b-2 transition-colors ${
            activeTab === 'past'
              ? 'border-primary-orange text-primary-orange'
              : 'border-transparent text-gray-500'
          }`}
        >
          Past Orders
        </button>
      </div>

      <div className="px-4 py-4">
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-body text-gray-500">No orders yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {orders.map((order) => (
              <OrderCard key={order.orderId} {...order} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
