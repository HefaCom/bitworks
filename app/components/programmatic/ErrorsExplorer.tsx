'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  X,
  ArrowRight,
  RefreshCw,
  ShieldAlert,
  Terminal,
  SlidersHorizontal,
} from 'lucide-react';
import {
  type ErrorDirectoryEntry,
  getProviderMeta,
} from '@/lib/programmatic/error-format';

interface ErrorsExplorerProps {
  initialErrors: ErrorDirectoryEntry[];
}

const PAGE_SIZE = 18;

export default function ErrorsExplorer({ initialErrors }: ErrorsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<string>('ALL');
  const [retryFilter, setRetryFilter] = useState<'ALL' | 'RETRYABLE' | 'TERMINAL'>('ALL');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const providers = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of initialErrors) {
      counts.set(item.providerId, (counts.get(item.providerId) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([id, count]) => ({
      id,
      count,
      ...getProviderMeta(id),
    }));
  }, [initialErrors]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get('q');
    const providerParam = params.get('provider');

    if (qParam) {
      setSearchQuery(qParam);
    }
    if (providerParam) {
      const match = initialErrors.find(
        (e) => e.providerId.toLowerCase() === providerParam.toLowerCase()
      );
      if (match) {
        setSelectedProvider(match.providerId);
      }
    }
  }, [initialErrors]);

  const filteredErrors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialErrors.filter((e) => {
      if (selectedProvider !== 'ALL' && e.providerId !== selectedProvider) {
        return false;
      }
      if (retryFilter === 'RETRYABLE' && !e.retryable) {
        return false;
      }
      if (retryFilter === 'TERMINAL' && e.retryable) {
        return false;
      }
      if (!q) return true;

      const titleFull = `${e.titlePrefix} ${e.titleAccent}`.toLowerCase();
      const meaningLower = e.meaning.toLowerCase();
      return (
        e.errorCode.toLowerCase().includes(q) ||
        e.literalString.toLowerCase().includes(q) ||
        titleFull.includes(q) ||
        meaningLower.includes(q) ||
        e.providerId.toLowerCase().includes(q)
      );
    });
  }, [initialErrors, searchQuery, selectedProvider, retryFilter]);

  const displayedErrors = filteredErrors.slice(0, visibleCount);
  const hasMore = visibleCount < filteredErrors.length;

  const handleSelectProvider = (providerId: string) => {
    setSelectedProvider(providerId);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedProvider('ALL');
    setRetryFilter('ALL');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-8">
      {/* Unified Studio Control Panel */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search code (1054, 400.002.02), literal (ERR_PESAPAL_1054), or fault reason..."
              aria-label="Filter API error codes"
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#FAFBFD] border border-slate-300 text-sm text-[#071124] font-mono placeholder:font-sans placeholder:text-slate-400 focus:bg-white focus:border-[#0047AB] outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear error search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#071124] hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Retry Policy Segmented Toggle */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80 self-start lg:self-auto">
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 text-[11px] font-mono font-semibold text-slate-500">
              <SlidersHorizontal className="w-3 h-3" aria-hidden="true" />
              Policy:
            </span>
            {[
              { id: 'ALL' as const, label: 'All' },
              { id: 'RETRYABLE' as const, label: 'Auto-Retryable' },
              { id: 'TERMINAL' as const, label: 'Fix First' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setRetryFilter(opt.id);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  retryFilter === opt.id
                    ? 'bg-[#071124] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#071124]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Provider Filter Rail */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleSelectProvider('ALL')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
              selectedProvider === 'ALL'
                ? 'bg-[#071124] text-white border-[#071124] shadow-sm'
                : 'bg-[#FAFBFD] text-slate-700 border-slate-200 hover:border-[#0047AB]/50 hover:text-[#0047AB]'
            }`}
          >
            <span>All Providers</span>
            <span
              className={`font-mono text-[11px] ${
                selectedProvider === 'ALL' ? 'text-[#E5A83B]' : 'text-slate-400'
              }`}
            >
              {initialErrors.length}
            </span>
          </button>

          {providers.map((p) => {
            const active = selectedProvider === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectProvider(p.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#0047AB] text-white border-[#0047AB] shadow-sm'
                    : 'bg-[#FAFBFD] text-slate-700 border-slate-200 hover:border-[#0047AB]/50 hover:text-[#0047AB]'
                }`}
              >
                <span>{p.short}</span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? 'text-[#F3C969]' : 'text-slate-400'
                  }`}
                >
                  {p.count}
                </span>
              </button>
            );
          })}

          <div className="ml-auto text-xs font-mono text-slate-500">
            Showing <strong className="text-[#071124]">{displayedErrors.length}</strong> of{' '}
            <strong className="text-[#071124]">{filteredErrors.length}</strong> matching codes
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {displayedErrors.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200/90 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#050C1B] text-[#E5A83B] flex items-center justify-center mx-auto">
            <Terminal className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-lg font-extrabold text-[#071124]">
            No matching error codes found
          </h3>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try clearing your query or searching by numeric code fragment (for example `1054`, `1032`, or `400.002`).
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedErrors.map((err) => {
            const pMeta = getProviderMeta(err.providerId);
            const { titlePrefix, titleAccent, meaning: cleanedMeaning } = err;

            return (
              <Link
                key={err.slug}
                href={`/errors/${err.providerId}/${err.errorCode}`}
                className="group rounded-3xl bg-white border border-slate-200/90 hover:border-[#0047AB]/50 shadow-sm hover:shadow-[0_20px_50px_-20px_rgba(7,17,36,0.18)] transition-all p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0047AB]">
                      {pMeta.short} · {err.errorCode}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        err.retryable
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-amber-50 text-amber-900 border-amber-200'
                      }`}
                    >
                      {err.retryable ? (
                        <RefreshCw className="w-3 h-3 text-[#00C896]" aria-hidden="true" />
                      ) : (
                        <ShieldAlert className="w-3 h-3 text-[#E5A83B]" aria-hidden="true" />
                      )}
                      <span>{err.retryable ? 'Auto-Retryable' : 'Fix First'}</span>
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#071124] group-hover:text-[#0047AB] transition-colors tracking-tight leading-snug">
                      {titlePrefix} {titleAccent}
                    </h2>
                  </div>

                  <div className="rounded-xl bg-[#050C1B] border border-white/[0.1] px-3.5 py-2 flex items-center justify-between gap-2">
                    <code className="text-xs font-mono font-semibold text-[#00C896] truncate">
                      {err.literalString}
                    </code>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        err.retryable ? 'bg-[#00C896]' : 'bg-[#E5A83B]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {cleanedMeaning}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">
                    Verified {err.lastVerified}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#071124] group-hover:bg-[#0047AB] text-white text-xs font-bold transition-colors">
                    <span>Inspect Spec</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Load More Pagination */}
      {hasMore && (
        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>
              Load More Codes ({filteredErrors.length - displayedErrors.length} remaining)
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
