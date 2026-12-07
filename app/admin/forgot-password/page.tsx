// app/admin/forgot-password/page.tsx
'use client';

import React, { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import { Mail, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import AdminAuthShell from '../components/AdminAuthShell';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setSuccess('Password reset link sent. Check your inbox for instructions.');
      setEmail('');
    } catch (err: any) {
      console.error('Password reset failure:', err);
      setError(
        err.message?.includes('user-not-found')
          ? 'No registered administrator found with this email address.'
          : 'Failed to send password reset email. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminAuthShell
      title="Reset Password"
      subtitle="Enter your administrator email address to receive a recovery link."
      badgeText="Account Recovery"
      backHref={ADMIN_ROUTES.login}
      backLabel="Back to Sign In"
    >
      {error && (
        <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleReset} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
            Administrator Email
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@bitworkske.com"
              required
              className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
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
              <span>Send Reset Link</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </AdminAuthShell>
  );
}
