'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import CartItem from '@/components/CartItem';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import { Tag } from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400',
      name: 'Butter Chicken with Naan',
      cookName: 'Priya\'s Kitchen',
      price: 299,
      quantity: 1,
      isVeg: false
    },
    {
      id: 2,
      imageUrl: 'https://images.unsplash.com/photo-1567337710282-00832b415979?w=400',
      name: 'Masala Dosa',
      cookName: 'Lakshmi\'s Home',
      price: 149,
      quantity: 2,
      isVeg: true
    }
  ]);

  const handleIncrement = (id: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrement = (id: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleRemove = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 30;
  const discount = 50;
  const total = subtotal + deliveryFee - discount;

  return (
    <div className="min-h-screen pb-32">
      <Header
        title="Cart"
        showBack={true}
        onBack={() => router.back()}
      />

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <p className="text-h2 text-text-dark mb-2">Your cart is empty</p>
          <p className="text-body text-gray-600 mb-6">Add some delicious meals to get started</p>
          <Button onClick={() => router.push('/')}>Browse Meals</Button>
        </div>
      ) : (
        <>
          <div className="px-4 py-4 space-y-4">
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                {...item}
                onIncrement={() => handleIncrement(item.id)}
                onDecrement={() => handleDecrement(item.id)}
                onRemove={() => handleRemove(item.id)}
              />
            ))}
          </div>

          <div className="px-4 py-4">
            <div className="bg-primary-orange/10 rounded-lg p-4 flex items-center gap-3">
              <Tag className="w-5 h-5 text-primary-orange" />
              <input
                type="text"
                placeholder="Enter promo code"
                className="flex-1 bg-transparent outline-none text-body"
              />
              <button className="text-primary-orange font-medium text-body">Apply</button>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-light-grey shadow-lg p-4">
            <div className="max-w-md mx-auto space-y-2 mb-4">
              <div className="flex justify-between text-body">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-text-dark">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-body">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="text-text-dark">₹{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-body">
                <span className="text-success-green">Discount</span>
                <span className="text-success-green">-₹{discount}</span>
              </div>
              <div className="flex justify-between text-h2 pt-2 border-t border-light-grey">
                <span className="text-text-dark font-semibold">Total</span>
                <span className="text-primary-orange font-semibold">₹{total}</span>
              </div>
            </div>
            <Button
              fullWidth
              onClick={() => router.push('/checkout')}
            >
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
