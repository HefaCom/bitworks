'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, AlertCircle, ArrowRight, ShieldCheck, Terminal, Sparkles, RefreshCw } from 'lucide-react';
import { ErrorCode } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface ErrorsExplorerProps {
  initialErrors: ErrorCode[];
}

const PAGE_SIZE = 18;

export default function ErrorsExplorer({ initialErrors }: ErrorsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const providers = useMemo(() => {
    const set = new Set<string>();
    initialErrors.forEach((e) => set.add(e.providerId));
    return Array.from(set);
  }, [initialErrors]);

  const filteredErrors = useMemo(() => {
    return initialErrors.filter((e) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesCode = e.errorCode.toLowerCase().includes(q);
        const matchesLiteral = e.literalString.toLowerCase().includes(q);
        const matchesH1 = e.h1.toLowerCase().includes(q);
        const matchesMeaning = e.meaning.toLowerCase().includes(q);
        const matchesProvider = e.providerId.toLowerCase().includes(q);
        if (!matchesCode && !matchesLiteral && !matchesH1 && !matchesMeaning && !matchesProvider) {
          return false;
        }
      }

      if (selectedProvider !== 'all') {
        if (e.providerId.toLowerCase() !== selectedProvider.toLowerCase()) return false;
      }

      return true;
    });
  }, [initialErrors, searchQuery, selectedProvider]);

  const visibleErrors = useMemo(() => {
    return filteredErrors.slice(0, visibleCount);
  }, [filteredErrors, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedProvider('all');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search error code, provider, or literal message (e.g. 1001, Insufficient Funds, 400.002.02, Daraja)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all font-mono text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400 hover:text-gray-600 bg-gray-200/60 rounded-full w-5 h-5 flex items-center justify-center"
              >
                ×
              </button>
            )}
          </div>

          <button
            onClick={() => setHireModalOpen(true)}
            className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center space-x-2 transition-all shadow-md flex-shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Need Emergency Developer Support?</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Provider:</span>
          </span>

          <button
            onClick={() => {
              setSelectedProvider('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedProvider === 'all'
                ? 'bg-red-700 text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Providers ({initialErrors.length})
          </button>

          {providers.map((p) => (
            <button
              key={p}
              onClick={() => {
                setSelectedProvider(p);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedProvider === p
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {p.toUpperCase()}
            </button>
          ))}

          {(searchQuery || selectedProvider !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-red-600 hover:text-red-800 font-bold ml-auto flex items-center gap-1 underline underline-offset-2"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-gray-500">
        <div>
          Showing <span className="font-bold text-gray-900">{visibleErrors.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredErrors.length}</span> diagnostic guides
        </div>
        <div>Verified Step-by-Step Code Fixes</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleErrors.map((e) => (
          <div
            key={e.slug}
            className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-100">
                  {e.providerId.toUpperCase()} {e.errorCode}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    e.retryable
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {e.retryable ? 'Auto-Retryable' : 'Do Not Loop'}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                {e.h1}
              </h2>

              <p className="text-xs text-gray-500 font-mono mb-4 line-clamp-1 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100">
                &ldquo;{e.literalString}&rdquo;
              </p>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {e.meaning}
              </p>
            </div>

            <Link
              href={`/errors/${e.providerId}/${e.errorCode}`}
              className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
            >
              <span>View Error Diagnostic</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredErrors.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Error Guides (+{Math.min(PAGE_SIZE, filteredErrors.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Emergency Developer Troubleshooting & API Fixes',
          category: 'Emergency API & Production Debugging',
          defaultService: 'Automation & Integration',
          suggestedScope: 'Urgent troubleshooting of failing API endpoints, payment callback drops, or webhook serialization errors.',
        }}
      />
    </div>
  );
}
