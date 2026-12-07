'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminCanonicalRedirect({
  to,
  label = 'canonical route',
}: {
  to: string;
  label?: string;
}) {
  const router = useRouter();

  useEffect(() => {
    router.replace(to);
  }, [router, to]);

  return (
    <div className="min-h-[45vh] flex flex-col items-center justify-center gap-3 text-center">
      <div className="w-7 h-7 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
      <p className="text-xs font-mono text-slate-500">Redirecting to {label}…</p>
    </div>
  );
}
