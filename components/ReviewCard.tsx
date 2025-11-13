'use client';

import React from 'react';
import { Star } from 'lucide-react';

interface ReviewCardProps {
  userName: string;
  userImage: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export default function ReviewCard({
  userName,
  userImage,
  rating,
  comment,
  date,
  images = []
}: ReviewCardProps) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm">
      <div className="flex items-start gap-3 mb-3">
        <img
          src={userImage}
          alt={userName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1">
          <h4 className="text-body font-medium text-text-dark">{userName}</h4>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < rating ? 'text-primary-orange fill-primary-orange' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-small text-gray-500">{date}</span>
          </div>
        </div>
      </div>

      <p className="text-body text-gray-700 mb-3">{comment}</p>

      {images.length > 0 && (
        <div className="flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Review ${i + 1}`}
              className="w-20 h-20 rounded-lg object-cover"
            />
          ))}
        </div>
      )}
    </div>
  );
}
