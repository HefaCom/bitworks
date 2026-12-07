// app/admin/register/page.tsx
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import { Lock, Mail, AlertCircle, CheckCircle2, KeyRound, ArrowRight } from 'lucide-react';
import AdminAuthShell from '../components/AdminAuthShell';

export default function AdminRegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityCode, setSecurityCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const expectedPasscode = process.env.NEXT_PUBLIC_ADMIN_INVITE_CODE || 'BITWORKS-SECURE-ADMIN-2026';
    if (securityCode.trim() !== expectedPasscode) {
      setError('Unauthorized access: Invalid Administrator Provisioning Passcode.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);

      try {
        await fetch('/api/admin/register-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
      } catch (mailErr) {
        console.error('Failed to trigger registration notification emails:', mailErr);
      }

      setSuccess('Administrator account provisioned. Opening console...');
      setTimeout(() => {
        router.replace(ADMIN_ROUTES.dashboard);
      }, 1200);
    } catch (err: any) {
      console.error('Registration failure:', err);
      setError(
        err.message?.includes('email-already-in-use')
          ? 'This administrator email is already registered.'
          : 'Failed to create administrator account. Please check Firebase credentials.'
      );
      setLoading(false);
    }
  };

  return (
    <AdminAuthShell
      title="Provision Administrator"
      subtitle="Register an authorized team member to manage content, visual media, and pipeline leads."
      badgeText="Invite Code Required"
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

      <form onSubmit={handleRegister} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
            Work Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="developer@bitworkske.com"
              required
              className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl py-2.5 pl-10 pr-3.5 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8+ chars"
                required
                className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
              Confirm
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat"
                required
                className="w-full bg-[#FAFBFD] border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-xs text-[#071124] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#0047AB]"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[11px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
            Admin Provisioning Passcode
          </label>
          <div className="relative">
            <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="password"
              value={securityCode}
              onChange={(e) => setSecurityCode(e.target.value)}
              placeholder="Authorized invite passcode"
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
              <span>Create Administrator</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </AdminAuthShell>
  );
}
