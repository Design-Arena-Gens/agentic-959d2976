'use client';

import React from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';

interface CartItemProps {
  imageUrl: string;
  name: string;
  cookName: string;
  price: number;
  quantity: number;
  isVeg?: boolean;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
}

export default function CartItem({
  imageUrl,
  name,
  cookName,
  price,
  quantity,
  isVeg = true,
  onIncrement,
  onDecrement,
  onRemove
}: CartItemProps) {
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm flex gap-3">
      <img
        src={imageUrl}
        alt={name}
        className="w-20 h-20 rounded-lg object-cover"
      />

      <div className="flex-1">
        <div className="flex items-start justify-between mb-1">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-success-green' : 'bg-error-red'}`}></div>
              <h3 className="text-body font-medium text-text-dark">{name}</h3>
            </div>
            <p className="text-small text-gray-500">{cookName}</p>
          </div>
          <button
            onClick={onRemove}
            className="text-gray-400 hover:text-error-red transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-body font-semibold text-text-dark">₹{price * quantity}</span>

          <div className="flex items-center gap-2">
            <button
              onClick={onDecrement}
              className="w-7 h-7 flex items-center justify-center rounded-full border-2 border-primary-orange text-primary-orange hover:bg-primary-orange hover:text-white transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-body font-medium w-6 text-center">{quantity}</span>
            <button
              onClick={onIncrement}
              className="w-7 h-7 flex items-center justify-center rounded-full bg-primary-orange text-white hover:opacity-90 transition-opacity"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
