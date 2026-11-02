// app/admin/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck, Shield } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const isDev = process.env.NODE_ENV === 'development';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Auth observer in layout.tsx will redirect to /admin/dashboard
    } catch (err: any) {
      console.error('Authentication failure:', err);
      setError(
        err.message?.includes('auth/invalid-credential') || err.message?.includes('auth/user-not-found')
          ? 'Invalid email or password. Please verify your administrator credentials.'
          : 'Authentication error: Unable to verify credentials with server.'
      );
      setLoading(false);
    }
  };

  const handleDevBypass = () => {
    // Strictly prohibited outside of local development mode
    if (isDev && typeof window !== 'undefined') {
      localStorage.setItem('bitworks_admin_session', 'admin@bitworkske.com');
      router.push('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-900">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 shadow-sm relative">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-[#0047AB] text-white font-black text-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
            BW
          </div>
          <h1 className="text-2xl font-black text-[#0B1B3D] tracking-tight">BitWorks Administration</h1>
          <p className="text-xs text-slate-500 mt-1.5">
            Sign in to manage case studies, publications, products, and CRM leads.
          </p>
          <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold border border-slate-200">
            <Shield className="w-3 h-3 text-[#0047AB]" />
            <span>Encrypted Admin Portal</span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@bitworkske.com"
                required
                className="w-full bg-white border border-slate-200 rounded-lg py-2.5 pl-10 pr-3.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB] transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                Password
              </label>
              <Link
                href="/admin/forgot-password"
                className="text-[11px] font-semibold text-[#0047AB] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full bg-white border border-slate-200 rounded-lg py-2.5 pl-10 pr-3.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0047AB] focus:ring-1 focus:ring-[#0047AB] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg bg-[#0047AB] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* Development Quick-Access Bypass - Stripped completely in production builds */}
        {isDev && (
          <div className="mt-8 pt-6 border-t border-dashed border-amber-200 text-center bg-amber-50/50 -mx-8 -mb-8 p-6 rounded-b-2xl">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold uppercase tracking-wider mb-2 border border-amber-300">
              <span>Local Dev Only (Hidden in Production)</span>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              Testing on localhost? Bypass Firebase authentication:
            </p>
            <button
              type="button"
              onClick={handleDevBypass}
              className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer border border-slate-300 shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-[#0047AB]" />
              <span>Quick Local Dev Sign-In</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
