'use client';

import React from 'react';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import { User, MapPin, Heart, CreditCard, HelpCircle, Settings, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const menuItems = [
    { icon: User, label: 'Edit Profile', path: '/profile/edit' },
    { icon: MapPin, label: 'Saved Addresses', path: '/profile/addresses' },
    { icon: Heart, label: 'Favorites', path: '/profile/favorites' },
    { icon: CreditCard, label: 'Payment Methods', path: '/profile/payments' },
    { icon: HelpCircle, label: 'Help & Support', path: '/profile/help' },
    { icon: Settings, label: 'Settings', path: '/profile/settings' }
  ];

  return (
    <div className="min-h-screen pb-20 bg-warm-white">
      <Header title="Profile" />

      <div className="px-4 py-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-4">
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div>
              <h2 className="text-h2 text-text-dark mb-1">Rahul Sharma</h2>
              <p className="text-body text-gray-600">+91 9876543210</p>
              <p className="text-small text-gray-500">rahul@example.com</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm divide-y divide-light-grey">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.path}
              className="flex items-center gap-4 p-4 hover:bg-light-grey transition-colors"
            >
              <item.icon className="w-6 h-6 text-gray-600" />
              <span className="flex-1 text-body text-text-dark">{item.label}</span>
              <span className="text-gray-400">›</span>
            </a>
          ))}
        </div>

        <button className="w-full mt-4 bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4 text-error-red hover:bg-red-50 transition-colors">
          <LogOut className="w-6 h-6" />
          <span className="text-body font-medium">Logout</span>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
