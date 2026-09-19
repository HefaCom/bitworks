'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, Coins, ArrowRight, BarChart3, ShieldCheck, Sparkles, RefreshCw } from 'lucide-react';
import { CostData } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface CostExplorerProps {
  initialCostPages: CostData[];
}

const PAGE_SIZE = 12;

export default function CostExplorer({ initialCostPages }: CostExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [priceTier, setPriceTier] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const filteredCostPages = useMemo(() => {
    return initialCostPages.filter((c) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesH1 = c.h1.toLowerCase().includes(q);
        const matchesSummary = c.summary.toLowerCase().includes(q);
        const matchesBody = c.body.toLowerCase().includes(q);
        if (!matchesH1 && !matchesSummary && !matchesBody) return false;
      }

      if (priceTier === 'under100k') {
        if (c.priceRangeHigh > 100000) return false;
      } else if (priceTier === '100k-300k') {
        if (c.priceRangeHigh < 100000 || c.priceRangeLow > 300000) return false;
      } else if (priceTier === '300k-1m') {
        if (c.priceRangeHigh < 300000 || c.priceRangeLow > 1000000) return false;
      } else if (priceTier === '1m+') {
        if (c.priceRangeHigh < 1000000) return false;
      }

      return true;
    });
  }, [initialCostPages, searchQuery, priceTier]);

  const visibleCostPages = useMemo(() => {
    return filteredCostPages.slice(0, visibleCount);
  }, [filteredCostPages, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setPriceTier('all');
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
              placeholder="Search pricing benchmarks by project type, API, feature (e.g. e-commerce, M-Pesa, Mobile App)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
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
            className="px-5 py-3 bg-[#0047AB] hover:bg-blue-800 text-white rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center space-x-2 transition-all shadow-md flex-shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Request a Custom Fixed Quote</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Price Range:</span>
          </span>

          {[
            { label: 'All Budgets', value: 'all' },
            { label: 'Under KES 100k', value: 'under100k' },
            { label: 'KES 100k - 300k', value: '100k-300k' },
            { label: 'KES 300k - 1M', value: '300k-1m' },
            { label: 'KES 1M+ (Enterprise)', value: '1m+' },
          ].map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setPriceTier(cat.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                priceTier === cat.value
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}

          {(searchQuery || priceTier !== 'all') && (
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
          Showing <span className="font-bold text-gray-900">{visibleCostPages.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredCostPages.length}</span> pricing guides
        </div>
        <div>Audited Kenyan Tech Market Rates (2026)</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleCostPages.map((c) => (
          <div
            key={c.slug}
            className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
                  Survey {c.surveyYear} (n={c.sampleSize})
                </span>
                <span className="text-xs font-bold text-gray-500 font-mono">
                  {c.currency}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                {c.h1}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {c.summary}
              </p>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 mb-6">
                <span className="text-[11px] text-gray-500 font-bold uppercase tracking-wider">
                  Typical Market Benchmark
                </span>
                <div className="text-xl font-extrabold text-[#0047AB] mt-0.5">
                  {c.currency} {c.priceRangeLow.toLocaleString()} – {c.priceRangeHigh.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                  <span>Median target:</span>
                  <strong className="text-gray-900">{c.currency} {c.priceRangeTypical.toLocaleString()}</strong>
                </div>
              </div>
            </div>

            <Link
              href={`/cost/${c.slug}`}
              className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
            >
              <span>View Itemized Cost Breakdown</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredCostPages.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Cost Guides (+{Math.min(PAGE_SIZE, filteredCostPages.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Custom Software & Digital Development Quote',
          category: 'Software Engineering & Pricing Estimation',
          defaultService: 'Web & Mobile Development',
          suggestedScope: 'Requesting a formal, fixed-price milestone estimate with detailed itemized deliverables.',
        }}
      />
    </div>
  );
}
