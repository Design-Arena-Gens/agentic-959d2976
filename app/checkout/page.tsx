'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import AddressCard from '@/components/AddressCard';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';
import { CreditCard, Wallet } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('card');

  const addresses = [
    {
      id: 'home',
      type: 'home' as const,
      address: '123 MG Road, Koramangala, Bangalore 560034',
      landmark: 'Near Sony Signal'
    },
    {
      id: 'work',
      type: 'work' as const,
      address: '456 Tech Park, Whitefield, Bangalore 560066',
      landmark: 'Building B, 4th Floor'
    }
  ];

  const handlePlaceOrder = () => {
    router.push('/order-success');
  };

  return (
    <div className="min-h-screen pb-32 bg-warm-white">
      <Header
        title="Checkout"
        showBack={true}
        onBack={() => router.back()}
      />

      <div className="px-4 py-4">
        <h2 className="text-h2 text-text-dark mb-4">Delivery Address</h2>
        <div className="space-y-3 mb-6">
          {addresses.map(address => (
            <AddressCard
              key={address.id}
              {...address}
              selected={selectedAddress === address.id}
              onSelect={() => setSelectedAddress(address.id)}
            />
          ))}
          <button className="w-full bg-white border-2 border-dashed border-primary-orange text-primary-orange rounded-lg p-4 text-body font-medium hover:bg-orange-50 transition-colors">
            + Add New Address
          </button>
        </div>

        <h2 className="text-h2 text-text-dark mb-4">Payment Method</h2>
        <div className="space-y-3 mb-6">
          <button
            onClick={() => setPaymentMethod('card')}
            className={`w-full bg-white rounded-lg p-4 border-2 transition-all ${
              paymentMethod === 'card'
                ? 'border-primary-orange shadow-md'
                : 'border-light-grey'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${paymentMethod === 'card' ? 'bg-primary-orange text-white' : 'bg-light-grey text-gray-600'}`}>
                <CreditCard className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-body font-medium text-text-dark">Credit/Debit Card</p>
                <p className="text-small text-gray-500">Pay securely with your card</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setPaymentMethod('upi')}
            className={`w-full bg-white rounded-lg p-4 border-2 transition-all ${
              paymentMethod === 'upi'
                ? 'border-primary-orange shadow-md'
                : 'border-light-grey'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full ${paymentMethod === 'upi' ? 'bg-primary-orange text-white' : 'bg-light-grey text-gray-600'}`}>
                <Wallet className="w-5 h-5" />
              </div>
              <div className="flex-1 text-left">
                <p className="text-body font-medium text-text-dark">UPI Payment</p>
                <p className="text-small text-gray-500">GPay, PhonePe, Paytm & more</p>
              </div>
            </div>
          </button>
        </div>

        <div className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <h3 className="text-body font-semibold text-text-dark mb-3">Order Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-body">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-text-dark">₹597</span>
            </div>
            <div className="flex justify-between text-body">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="text-text-dark">₹30</span>
            </div>
            <div className="flex justify-between text-body">
              <span className="text-success-green">Discount</span>
              <span className="text-success-green">-₹50</span>
            </div>
            <div className="flex justify-between text-h2 pt-2 border-t border-light-grey">
              <span className="text-text-dark font-semibold">Total</span>
              <span className="text-primary-orange font-semibold">₹577</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-light-grey shadow-lg p-4">
        <div className="max-w-md mx-auto">
          <Button fullWidth onClick={handlePlaceOrder}>
            Place Order - ₹577
          </Button>
        </div>
      </div>
    </div>
  );
}
