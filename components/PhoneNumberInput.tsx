'use client';

import React, { useState } from 'react';

interface PhoneNumberInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function PhoneNumberInput({ value, onChange, error }: PhoneNumberInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.replace(/\D/g, '');
    if (input.length <= 10) {
      onChange(input);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-body text-text-dark mb-2">
        Enter mobile number
      </label>
      <div className="flex items-center border-2 border-light-grey rounded-lg px-4 py-3 bg-white focus-within:border-primary-orange transition-colors">
        <span className="text-body text-text-dark mr-2">+91</span>
        <input
          type="tel"
          value={value}
          onChange={handleChange}
          placeholder="9876543210"
          maxLength={10}
          className="flex-1 outline-none text-body"
        />
      </div>
      {error && (
        <p className="text-small text-error-red mt-2">{error}</p>
      )}
    </div>
  );
}
