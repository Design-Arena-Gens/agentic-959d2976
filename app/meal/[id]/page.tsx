'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Button from '@/components/Button';
import ReviewCard from '@/components/ReviewCard';
import { Star, Clock, MapPin, ChefHat, Info } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function MealDetailPage() {
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  const meal = {
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800',
    name: 'Butter Chicken with Naan',
    cookName: 'Priya\'s Kitchen',
    rating: 4.8,
    reviewCount: 234,
    deliveryTime: '30-40 min',
    distance: '2.5 km',
    price: 299,
    isVeg: false,
    description: 'Authentic butter chicken prepared with fresh ingredients and aromatic spices. Served with soft butter naan bread. A classic North Indian delicacy that melts in your mouth.',
    ingredients: ['Chicken', 'Butter', 'Cream', 'Tomatoes', 'Spices', 'Naan'],
    allergens: ['Dairy', 'Gluten']
  };

  const reviews = [
    {
      userName: 'Arun Kumar',
      userImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      rating: 5,
      comment: 'Best butter chicken I\'ve had in Bangalore! Perfectly cooked and so flavorful.',
      date: '2 days ago',
      images: ['https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=200']
    },
    {
      userName: 'Sneha Patel',
      userImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      rating: 4,
      comment: 'Very tasty! The naan was fresh and soft. Will order again.',
      date: '5 days ago'
    }
  ];

  return (
    <div className="min-h-screen pb-32">
      <Header
        showBack={true}
        showShare={true}
        showFavorite={true}
        onBack={() => router.back()}
      />

      <div className="relative h-64">
        <img
          src={meal.imageUrl}
          alt={meal.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-1.5">
          <div className={`w-2 h-2 rounded-full ${meal.isVeg ? 'bg-success-green' : 'bg-error-red'}`}></div>
          <span className="text-small font-medium">{meal.isVeg ? 'Veg' : 'Non-Veg'}</span>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-h1 text-text-dark flex-1">{meal.name}</h1>
          <span className="text-h1 text-primary-orange">₹{meal.price}</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <ChefHat className="w-5 h-5 text-gray-600" />
          <span className="text-body text-gray-600">by {meal.cookName}</span>
        </div>

        <div className="flex items-center gap-4 text-small text-gray-600 mb-4 pb-4 border-b border-light-grey">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-primary-orange fill-primary-orange" />
            <span className="font-medium">{meal.rating}</span>
            <span>({meal.reviewCount})</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{meal.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{meal.distance}</span>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-h2 text-text-dark mb-2">Description</h2>
          <p className="text-body text-gray-600">{meal.description}</p>
        </div>

        <div className="mb-6">
          <h2 className="text-h2 text-text-dark mb-2">Ingredients</h2>
          <div className="flex flex-wrap gap-2">
            {meal.ingredients.map((ingredient, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-light-grey rounded-full text-small text-text-dark"
              >
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6 p-4 bg-orange-50 rounded-lg flex items-start gap-3">
          <Info className="w-5 h-5 text-primary-orange mt-0.5" />
          <div>
            <p className="text-body font-medium text-text-dark mb-1">Allergen Information</p>
            <p className="text-small text-gray-600">Contains: {meal.allergens.join(', ')}</p>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-h2 text-text-dark mb-4">Customer Reviews ({meal.reviewCount})</h2>
          <div className="space-y-4">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </div>
          <button className="w-full mt-4 text-primary-orange font-medium text-body hover:underline">
            View All Reviews
          </button>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-light-grey shadow-lg p-4">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <div className="flex items-center gap-3 bg-light-grey rounded-lg px-4 py-2">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-h2 text-primary-orange font-semibold"
            >
              -
            </button>
            <span className="text-body font-medium text-text-dark w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-h2 text-primary-orange font-semibold"
            >
              +
            </button>
          </div>
          <Button
            fullWidth
            onClick={() => router.push('/cart')}
          >
            Add to Cart - ₹{meal.price * quantity}
          </Button>
        </div>
      </div>
    </div>
  );
}
