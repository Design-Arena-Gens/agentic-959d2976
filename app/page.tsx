'use client';

import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import TagButton from '@/components/TagButton';
import MealCard from '@/components/MealCard';
import CookCard from '@/components/CookCard';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const cuisineTags = ['North Indian', 'South Indian', 'Chinese', 'Italian', 'Desserts', 'Healthy'];

  const featuredMeals = [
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
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400',
      name: 'Biryani Special',
      cookName: 'Noor\'s Kitchen',
      rating: 4.7,
      deliveryTime: '40-50 min',
      distance: '3.2 km',
      price: 349,
      isVeg: false
    }
  ];

  const topCooks = [
    {
      imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      name: 'Priya Sharma',
      speciality: 'North Indian Cuisine',
      rating: 4.8,
      reviewCount: 234,
      distance: '2.5 km',
      verified: true
    },
    {
      imageUrl: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200',
      name: 'Lakshmi Iyer',
      speciality: 'South Indian Delights',
      rating: 4.9,
      reviewCount: 189,
      distance: '1.8 km',
      verified: true
    }
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-primary-orange text-white px-4 py-6">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5" />
          <div>
            <p className="text-small opacity-90">Delivering to</p>
            <p className="text-body font-semibold">Koramangala, Bangalore</p>
          </div>
        </div>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          showMic={true}
        />
      </div>

      {/* Cuisine Tags */}
      <div className="px-4 py-4 overflow-x-auto">
        <div className="flex gap-2 whitespace-nowrap">
          {cuisineTags.map(tag => (
            <TagButton
              key={tag}
              label={tag}
              selected={selectedTags.includes(tag)}
              onClick={() => toggleTag(tag)}
            />
          ))}
        </div>
      </div>

      {/* Featured Meals */}
      <div className="px-4 py-4">
        <h2 className="text-h1 text-text-dark mb-4">Popular Near You</h2>
        <div className="grid grid-cols-1 gap-4">
          {featuredMeals.map((meal, i) => (
            <MealCard key={i} {...meal} />
          ))}
        </div>
      </div>

      {/* Top Cooks */}
      <div className="px-4 py-4">
        <h2 className="text-h1 text-text-dark mb-4">Top Cooks</h2>
        <div className="grid grid-cols-1 gap-4">
          {topCooks.map((cook, i) => (
            <CookCard key={i} {...cook} />
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
