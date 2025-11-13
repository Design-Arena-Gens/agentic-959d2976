'use client';

import React from 'react';
import { Home, Building2, MapPin, Edit2, Trash2 } from 'lucide-react';

interface AddressCardProps {
  type: 'home' | 'work' | 'other';
  label?: string;
  address: string;
  landmark?: string;
  selected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function AddressCard({
  type,
  label,
  address,
  landmark,
  selected = false,
  onSelect,
  onEdit,
  onDelete
}: AddressCardProps) {
  const icons = {
    home: <Home className="w-5 h-5" />,
    work: <Building2 className="w-5 h-5" />,
    other: <MapPin className="w-5 h-5" />
  };

  const labels = {
    home: 'Home',
    work: 'Work',
    other: label || 'Other'
  };

  return (
    <div
      onClick={onSelect}
      className={`
        bg-white rounded-lg p-4 border-2 cursor-pointer transition-all duration-200
        ${selected ? 'border-primary-orange shadow-md' : 'border-light-grey hover:border-primary-orange'}
      `}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-full ${selected ? 'bg-primary-orange text-white' : 'bg-light-grey text-gray-600'}`}>
          {icons[type]}
        </div>

        <div className="flex-1">
          <h3 className="text-body font-semibold text-text-dark mb-1">{labels[type]}</h3>
          <p className="text-small text-gray-600 mb-1">{address}</p>
          {landmark && (
            <p className="text-small text-gray-500">Landmark: {landmark}</p>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
            }}
            className="p-2 hover:bg-light-grey rounded-full transition-colors"
          >
            <Edit2 className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            className="p-2 hover:bg-light-grey rounded-full transition-colors"
          >
            <Trash2 className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}
