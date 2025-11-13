'use client';

import React from 'react';
import { Star, Clock, MapPin } from 'lucide-react';

interface MealCardProps {
  imageUrl: string;
  name: string;
  cookName: string;
  rating: number;
  deliveryTime: string;
  distance: string;
  price: number;
  isVeg?: boolean;
  onClick?: () => void;
}

export default function MealCard({
  imageUrl,
  name,
  cookName,
  rating,
  deliveryTime,
  distance,
  price,
  isVeg = true,
  onClick
}: MealCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-200"
    >
      <div className="relative h-40">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-white rounded-full px-2 py-1 flex items-center gap-1">
          <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-success-green' : 'bg-error-red'}`}></div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-h2 text-text-dark mb-1 line-clamp-1">{name}</h3>
        <p className="text-small text-gray-500 mb-2">by {cookName}</p>

        <div className="flex items-center gap-3 text-small text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-primary-orange fill-primary-orange" />
            <span>{rating}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{distance}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-h2 text-primary-orange">₹{price}</span>
          <button className="bg-primary-orange text-white px-4 py-1.5 rounded-full text-small font-medium hover:opacity-90 transition-opacity">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
