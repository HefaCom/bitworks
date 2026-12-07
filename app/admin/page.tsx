// app/admin/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import AdminAuthShell from './components/AdminAuthShell';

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
    if (isDev && typeof window !== 'undefined') {
      localStorage.setItem('bitworks_admin_session', 'admin@bitworkske.com');
      router.replace(ADMIN_ROUTES.dashboard);
    }
  };

  return (
    <AdminAuthShell
      title="Studio Console"
      subtitle="Sign in to author articles, curate the visual gallery, manage portfolio case studies, and review CRM leads."
    >
      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@bitworkske.com"
              required
              className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB] transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
              Password
            </label>
            <Link
              href={ADMIN_ROUTES.forgotPassword}
              className="text-[11px] font-semibold text-[#0047AB] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB] transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-3 px-4 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span>Need administrator access?</span>
        <Link href={ADMIN_ROUTES.register} className="font-semibold text-[#0047AB] hover:underline">
          Register Admin
        </Link>
      </div>

      {isDev && (
        <div className="mt-6 pt-5 border-t border-dashed border-amber-300/70">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
              Local Dev Only
            </span>
            <span className="text-[11px] text-slate-400">Hidden in production</span>
          </div>
          <button
            type="button"
            onClick={handleDevBypass}
            className="w-full py-2.5 px-4 rounded-full bg-[#FAFBFD] hover:bg-slate-100 text-[#071124] font-semibold text-xs border border-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />
            <span>Quick Local Dev Sign-In</span>
          </button>
        </div>
      )}
    </AdminAuthShell>
  );
}
