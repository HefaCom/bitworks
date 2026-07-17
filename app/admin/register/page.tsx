// app/admin/register/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Lock, Mail, ShieldAlert, Cpu, ArrowLeft, UserPlus } from 'lucide-react';
import Link from 'next/link';

export default function AdminRegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Access keys do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Access key must be at least 8 characters long.');
      return;
    }

    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      
      // Trigger welcome and alert emails
      try {
        await fetch('/api/admin/register-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email }),
        });
      } catch (mailErr) {
        console.error('Failed to trigger registration notification emails:', mailErr);
      }

      setSuccess('Administrator node successfully created. Redirecting...');
      setTimeout(() => {
        router.push('/admin/dashboard');
      }, 2000);
    } catch (err: any) {
      console.error('Registration failure:', err);
      setError(err.message.includes('email-already-in-use') 
        ? 'This administrator email is already registered.' 
        : 'Failed to create administrator node.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07080d] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Dynamic particles & cyber background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111520_1px,transparent_1px),linear-gradient(to_bottom,#111520_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-70"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(0,71,171,0.15),transparent_60%)] pointer-events-none"></div>

      {/* Decorative Blur Spheres */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Register Card */}
      <div className="w-full max-w-md bg-[#0d0f14]/80 backdrop-blur-xl border border-[#1f2833]/50 rounded-3xl p-8 relative z-10 shadow-2xl shadow-blue-500/5">
        
        {/* Glow Line on top of card */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

        {/* Back Link */}
        <Link href="/admin" className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors mb-6 group">
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Auth
        </Link>

        {/* Card Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-blue-400 p-[1.5px] mx-auto mb-4 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-[#0d0f14] rounded-2xl flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-emerald-400" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-wide">Register Admin Node</h2>
          <p className="text-xs text-gray-500 mt-2">Initialize a new secure administrator account</p>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-red-950/20 border border-red-500/30 text-red-400 text-xs flex items-center gap-3 animate-shake">
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-3">
            <Cpu className="w-5 h-5 flex-shrink-0 text-emerald-400 animate-spin" />
            <span>{success}</span>
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">Administrator Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@bitworkske.com"
                required
                className="w-full bg-[#151922] border border-[#1f2833]/80 rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">Access Key / Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-[#151922] border border-[#1f2833]/80 rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-widest block">Verify Access Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-[#151922] border border-[#1f2833]/80 rounded-2xl py-3 pl-12 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-blue-500 hover:from-emerald-500 hover:to-blue-400 text-white font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.99] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 rounded-full border-2 border-white/20 border-t-2 border-t-white animate-spin"></div>
                Creating Node...
              </>
            ) : (
              'Deploy Admin Node'
            )}
          </button>
        </form>

        {/* Card Footer */}
        <div className="text-center mt-6 border-t border-[#1f2833]/30 pt-6">
          <p className="text-xs text-gray-500">
            Already authenticated?{' '}
            <Link href="/admin" className="text-blue-400 hover:text-blue-300 font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
