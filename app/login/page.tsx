'use client';

import React, { useState } from 'react';
import PhoneNumberInput from '@/components/PhoneNumberInput';
import OTPInput from '@/components/OTPInput';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleSendOTP = () => {
    if (phone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setError('');
    setStep('otp');
  };

  const handleVerifyOTP = () => {
    if (otp.length < 6) {
      setError('Please enter complete OTP');
      return;
    }
    // Simulate verification
    router.push('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-warm-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-h1 text-primary-orange mb-2">Home Bite</h1>
          <p className="text-body text-gray-600">Delicious home-cooked meals delivered</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          {step === 'phone' ? (
            <>
              <h2 className="text-h2 text-text-dark mb-6">Login or Sign Up</h2>
              <PhoneNumberInput
                value={phone}
                onChange={setPhone}
                error={error}
              />
              <Button
                onClick={handleSendOTP}
                fullWidth
                variant="primary"
                disabled={phone.length !== 10}
              >
                Send OTP
              </Button>
            </>
          ) : (
            <>
              <h2 className="text-h2 text-text-dark mb-2">Verify OTP</h2>
              <p className="text-small text-gray-600 mb-6">
                Enter the 6-digit code sent to +91 {phone}
              </p>
              <div className="mb-6">
                <OTPInput value={otp} onChange={setOtp} length={6} />
              </div>
              {error && (
                <p className="text-small text-error-red text-center mb-4">{error}</p>
              )}
              <Button
                onClick={handleVerifyOTP}
                fullWidth
                variant="primary"
                disabled={otp.length < 6}
              >
                Verify & Continue
              </Button>
              <button
                onClick={() => setStep('phone')}
                className="w-full text-small text-primary-orange mt-4 hover:underline"
              >
                Change Phone Number
              </button>
            </>
          )}
        </div>

        <p className="text-small text-gray-500 text-center mt-6">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
