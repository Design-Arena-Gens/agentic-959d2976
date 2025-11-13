'use client';

import React from 'react';
import { Star, MapPin, Award } from 'lucide-react';

interface CookCardProps {
  imageUrl: string;
  name: string;
  speciality: string;
  rating: number;
  reviewCount: number;
  distance: string;
  verified?: boolean;
  onClick?: () => void;
}

export default function CookCard({
  imageUrl,
  name,
  speciality,
  rating,
  reviewCount,
  distance,
  verified = false,
  onClick
}: CookCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow duration-200"
    >
      <div className="flex gap-4">
        <div className="relative">
          <img
            src={imageUrl}
            alt={name}
            className="w-20 h-20 rounded-full object-cover"
          />
          {verified && (
            <div className="absolute -bottom-1 -right-1 bg-success-green rounded-full p-1">
              <Award className="w-4 h-4 text-white" />
            </div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-h2 text-text-dark mb-1">{name}</h3>
          <p className="text-small text-gray-500 mb-2">{speciality}</p>

          <div className="flex items-center gap-3 text-small">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-primary-orange fill-primary-orange" />
              <span className="font-medium">{rating}</span>
              <span className="text-gray-500">({reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{distance}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
