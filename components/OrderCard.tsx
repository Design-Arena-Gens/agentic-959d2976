'use client';

import React from 'react';
import { Clock, CheckCircle, XCircle, Package } from 'lucide-react';

interface OrderCardProps {
  orderId: string;
  items: Array<{ name: string; quantity: number }>;
  cookName: string;
  totalAmount: number;
  status: 'pending' | 'preparing' | 'on-the-way' | 'delivered' | 'cancelled';
  orderDate: string;
  onClick?: () => void;
}

export default function OrderCard({
  orderId,
  items,
  cookName,
  totalAmount,
  status,
  orderDate,
  onClick
}: OrderCardProps) {
  const statusConfig = {
    pending: { label: 'Order Placed', color: 'text-gray-600', bg: 'bg-gray-100', icon: <Clock className="w-4 h-4" /> },
    preparing: { label: 'Preparing', color: 'text-primary-orange', bg: 'bg-orange-100', icon: <Package className="w-4 h-4" /> },
    'on-the-way': { label: 'On the Way', color: 'text-blue-600', bg: 'bg-blue-100', icon: <Package className="w-4 h-4" /> },
    delivered: { label: 'Delivered', color: 'text-success-green', bg: 'bg-green-100', icon: <CheckCircle className="w-4 h-4" /> },
    cancelled: { label: 'Cancelled', color: 'text-error-red', bg: 'bg-red-100', icon: <XCircle className="w-4 h-4" /> }
  };

  const config = statusConfig[status];

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-lg transition-shadow duration-200"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="text-body font-semibold text-text-dark">Order #{orderId}</h3>
          <p className="text-small text-gray-500">{orderDate}</p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${config.bg} ${config.color}`}>
          {config.icon}
          <span className="text-small font-medium">{config.label}</span>
        </div>
      </div>

      <div className="border-t border-light-grey pt-3">
        <p className="text-small text-gray-600 mb-2">
          {items.map((item, i) => `${item.name} (${item.quantity})`).join(', ')}
        </p>
        <p className="text-small text-gray-500 mb-2">from {cookName}</p>
        <p className="text-body font-semibold text-text-dark">₹{totalAmount}</p>
      </div>
    </div>
  );
}
