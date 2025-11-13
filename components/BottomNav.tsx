'use client';

import React from 'react';
import { Home, Search, ShoppingBag, User } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: ShoppingBag, label: 'Orders', path: '/orders' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-light-grey shadow-lg z-50">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <a
              key={item.path}
              href={item.path}
              className={`
                flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors
                ${isActive ? 'text-primary-orange' : 'text-gray-500'}
              `}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-small">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
