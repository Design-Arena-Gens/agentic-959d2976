'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import TagButton from '@/components/TagButton';
import MealCard from '@/components/MealCard';
import BottomNav from '@/components/BottomNav';
import { Filter } from 'lucide-react';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const filters = ['Veg Only', 'Non-Veg', 'Under ₹200', 'Fast Delivery', '4★ & above'];

  const searchResults = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
      name: 'Butter Chicken with Naan',
      cookName: 'Priya\'s Kitchen',
      rating: 4.8,
      deliveryTime: '30-40 min',
      distance: '2.5 km',
      price: 299,
      isVeg: false
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400',
      name: 'Masala Dosa',
      cookName: 'Lakshmi\'s Home',
      rating: 4.9,
      deliveryTime: '25-35 min',
      distance: '1.8 km',
      price: 149,
      isVeg: true
    }
  ];

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter) ? prev.filter(f => f !== filter) : [...prev, filter]
    );
  };

  return (
    <div className="min-h-screen pb-20">
      <Header title="Search" />

      <div className="px-4 py-4">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          showMic={true}
        />
      </div>

      <div className="px-4 pb-4 border-b border-light-grey">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-5 h-5 text-text-dark" />
          <span className="text-body font-medium">Filters</span>
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {filters.map(filter => (
            <TagButton
              key={filter}
              label={filter}
              selected={selectedFilters.includes(filter)}
              onClick={() => toggleFilter(filter)}
            />
          ))}
        </div>
      </div>

      <div className="px-4 py-4">
        <h2 className="text-h2 text-text-dark mb-4">
          {searchQuery ? `Results for "${searchQuery}"` : 'Popular Dishes'}
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {searchResults.map((meal, i) => (
            <MealCard key={i} {...meal} />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
