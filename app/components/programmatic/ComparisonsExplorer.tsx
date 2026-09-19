'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, Scale, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import { Comparison, Vendor } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface ComparisonsExplorerProps {
  initialComparisons: Comparison[];
  vendors: Vendor[];
}

const PAGE_SIZE = 12;

export default function ComparisonsExplorer({
  initialComparisons,
  vendors,
}: ComparisonsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const categories = useMemo(() => {
    const set = new Set<string>();
    initialComparisons.forEach((c) => set.add(c.category));
    return Array.from(set);
  }, [initialComparisons]);

  const filteredComparisons = useMemo(() => {
    return initialComparisons.filter((c) => {
      const vendorA = vendors.find((v) => v.id === c.vendorAId);
      const vendorB = vendors.find((v) => v.id === c.vendorBId);

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesH1 = c.h1.toLowerCase().includes(q);
        const matchesSummary = c.summary.toLowerCase().includes(q);
        const matchesA = vendorA?.name.toLowerCase().includes(q) || c.vendorAId.toLowerCase().includes(q);
        const matchesB = vendorB?.name.toLowerCase().includes(q) || c.vendorBId.toLowerCase().includes(q);
        if (!matchesH1 && !matchesSummary && !matchesA && !matchesB) return false;
      }

      if (selectedCategory !== 'all') {
        if (c.category !== selectedCategory) return false;
      }

      return true;
    });
  }, [initialComparisons, vendors, searchQuery, selectedCategory]);

  const visibleComparisons = useMemo(() => {
    return filteredComparisons.slice(0, visibleCount);
  }, [filteredComparisons, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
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
              placeholder="Search comparisons by vendor, platform, or gateway (e.g. Pesapal vs Paystack, AWS, Flutterwave)..."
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
            <span>Consult an Architecture Specialist</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </span>

          <button
            onClick={() => {
              setSelectedCategory('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0047AB] text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Categories ({initialComparisons.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0047AB] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.replace('-', ' ')}
            </button>
          ))}

          {(searchQuery || selectedCategory !== 'all') && (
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
          Showing <span className="font-bold text-gray-900">{visibleComparisons.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredComparisons.length}</span> verified comparisons
        </div>
        <div>Audited Multi-Dimensional Evaluation (diffScore &ge; 4)</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleComparisons.map((c) => {
          const vendorA = vendors.find((v) => v.id === c.vendorAId);
          const vendorB = vendors.find((v) => v.id === c.vendorBId);

          return (
            <div
              key={c.slug}
              className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center space-x-1 text-xs font-bold text-[#0047AB] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    <Scale className="w-3.5 h-3.5" />
                    <span>{c.category.replace('-', ' ')}</span>
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">
                    {c.dimensions.length} Dimensions
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                  {c.h1}
                </h2>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                  {c.summary}
                </p>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 mb-6 text-xs text-gray-700 space-y-1.5">
                  <div className="flex justify-between">
                    <strong className="text-gray-900">{vendorA?.name || c.vendorAId}:</strong>
                    <span className="text-gray-600">{vendorA?.transactionFeeKes || 'Custom'}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200/60 pt-1.5">
                    <strong className="text-gray-900">{vendorB?.name || c.vendorBId}:</strong>
                    <span className="text-gray-600">{vendorB?.transactionFeeKes || 'Custom'}</span>
                  </div>
                </div>
              </div>

              <Link
                href={`/compare/${c.category}/${c.slug}`}
                className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
              >
                <span>View Full Comparison</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Load More */}
      {visibleCount < filteredComparisons.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Comparisons (+{Math.min(PAGE_SIZE, filteredComparisons.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Fintech & Cloud Architecture Selection Consultation',
          category: 'Payment Gateways & Cloud Architecture',
          defaultService: 'Web & Mobile Development',
          suggestedScope: 'Independent architectural evaluation and custom integration strategy for payment gateways or cloud infrastructure in Kenya.',
        }}
      />
    </div>
  );
}
