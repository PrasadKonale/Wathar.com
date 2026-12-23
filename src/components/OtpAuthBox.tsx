'use client';

import { useState, useEffect } from 'react';
import type { User } from '@supabase/supabase-js';
import {
  sendEmailOtp,
  verifyEmailOtp,
  getOtpSessionUser,
  signOutOtp,
} from '@/lib/otpAuth';

export default function OtpAuthBox() {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    getOtpSessionUser().then(({ user }) => setUser(user));
  }, []);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { error } = await sendEmailOtp(email);
    setLoading(false);
    if (error) return setMessage(error.message);
    setStep('otp');
    setMessage('6-digit OTP sent.');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { data, error } = await verifyEmailOtp(email, otp);
    setLoading(false);
    if (error) return setMessage(error.message);
    setUser(data.user);
  };

  const handleLogout = async () => {
    await signOutOtp();
    setUser(null);
    setStep('email');
    setOtp('');
    setMessage('');
  };

  if (user) {
    return (
      <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-center text-white">
        <p className="text-sm text-zinc-400">{user.email}</p>
        <button
          onClick={handleLogout}
          className="mt-4 w-full rounded-xl bg-red-600 py-3 font-medium hover:bg-red-500"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-white">
      {step === 'email' ? (
        <form onSubmit={handleSend} className="space-y-4">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-blue-600 py-3 font-medium hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerify} className="space-y-4">
          <input
            type="text"
            required
            maxLength={6}
            placeholder="6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-center tracking-widest outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-green-600 py-3 font-medium hover:bg-green-500 disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
      )}
      {message && <p className="mt-3 text-center text-sm text-amber-400">{message}</p>}
    </div>
  );
}
