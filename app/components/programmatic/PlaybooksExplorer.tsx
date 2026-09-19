'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, Code2, ArrowRight, CheckCircle2, Terminal, Layers, Sparkles, RefreshCw } from 'lucide-react';
import { Playbook, Rail, Stack } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface PlaybooksExplorerProps {
  initialPlaybooks: Playbook[];
  rails: Rail[];
  stacks: Stack[];
}

const PAGE_SIZE = 12;

export default function PlaybooksExplorer({
  initialPlaybooks,
  rails,
  stacks,
}: PlaybooksExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRailCategory, setSelectedRailCategory] = useState<string>('all');
  const [selectedStackId, setSelectedStackId] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  // Filtered playbooks
  const filteredPlaybooks = useMemo(() => {
    return initialPlaybooks.filter((p) => {
      const rail = rails.find((r) => r.id === p.railId);
      const stack = stacks.find((s) => s.id === p.stackId);

      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesH1 = p.h1.toLowerCase().includes(q);
        const matchesSummary = p.summary.toLowerCase().includes(q);
        const matchesRail = rail?.name.toLowerCase().includes(q) || p.railId.toLowerCase().includes(q);
        const matchesStack = stack?.name.toLowerCase().includes(q) || stack?.language.toLowerCase().includes(q);
        if (!matchesH1 && !matchesSummary && !matchesRail && !matchesStack) {
          return false;
        }
      }

      // Rail Category filter
      if (selectedRailCategory !== 'all') {
        if (rail?.category !== selectedRailCategory) return false;
      }

      // Stack filter
      if (selectedStackId !== 'all') {
        if (p.stackId !== selectedStackId) return false;
      }

      return true;
    });
  }, [initialPlaybooks, rails, stacks, searchQuery, selectedRailCategory, selectedStackId]);

  const visiblePlaybooks = useMemo(() => {
    return filteredPlaybooks.slice(0, visibleCount);
  }, [filteredPlaybooks, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedRailCategory('all');
    setSelectedStackId('all');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="space-y-8">
      {/* Search & Filter Bar */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search playbooks by rail, stack, language, or keyword (e.g. M-Pesa Laravel, eTIMS, Next.js)..."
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

          {/* Quick Hire Trigger */}
          <button
            onClick={() => setHireModalOpen(true)}
            className="px-5 py-3 bg-[#0047AB] hover:bg-blue-800 text-white rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center space-x-2 transition-all shadow-md flex-shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span>Hire an Engineer for Your Stack</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Rail:</span>
          </span>

          {[
            { label: 'All Rails', value: 'all' },
            { label: 'Mobile Money (M-Pesa, Airtel)', value: 'mobile_money' },
            { label: 'Tax (KRA eTIMS)', value: 'tax' },
            { label: 'Card Gateways', value: 'card' },
            { label: 'Banks & Aggregators', value: 'aggregator' },
          ].map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setSelectedRailCategory(cat.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedRailCategory === cat.value
                  ? 'bg-[#0047AB] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Stack Dropdown / Filter */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            <span>Stack:</span>
          </span>

          <select
            value={selectedStackId}
            onChange={(e) => {
              setSelectedStackId(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="px-3.5 py-1.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
          >
            <option value="all">All Technology Stacks ({stacks.length})</option>
            {stacks.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.language})
              </option>
            ))}
          </select>

          {(searchQuery || selectedRailCategory !== 'all' || selectedStackId !== 'all') && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-red-600 hover:text-red-800 font-bold ml-auto flex items-center gap-1 underline underline-offset-2"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-gray-500">
        <div>
          Showing <span className="font-bold text-gray-900">{visiblePlaybooks.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredPlaybooks.length}</span> playbooks
          {filteredPlaybooks.length < initialPlaybooks.length && (
            <span className="text-blue-600 ml-1">(filtered from {initialPlaybooks.length} total)</span>
          )}
        </div>
        <div>100% Tested Production Code</div>
      </div>

      {/* Empty State */}
      {filteredPlaybooks.length === 0 && (
        <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-4">
          <Code2 className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-xl font-bold text-gray-900">No matching playbooks found</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            We couldn&apos;t find any integration guide matching your exact search parameters. Try adjusting your query or request a custom implementation.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full text-xs font-bold transition-all"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Playbook Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visiblePlaybooks.map((p) => {
          const rail = rails.find((r) => r.id === p.railId);
          const stack = stacks.find((s) => s.id === p.stackId);

          return (
            <div
              key={p.slug}
              className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-[#0047AB] border border-blue-100">
                    {rail?.name.split('(')[0].trim() || p.railId}
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                    {stack?.name.split('(')[0].trim() || p.stackId}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                  {p.h1}
                </h2>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                  {p.summary}
                </p>

                <div className="space-y-1.5 mb-6 text-xs text-gray-500">
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>Tested Sandbox & Production Endpoints</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>Webhook Callback & Lock Architecture</span>
                  </div>
                </div>
              </div>

              <Link
                href={`/build/${p.railId}/${p.stackId}`}
                className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
              >
                <span>Read Integration Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Sequential Load More Button */}
      {visibleCount < filteredPlaybooks.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Playbooks (+{Math.min(PAGE_SIZE, filteredPlaybooks.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
          <p className="text-xs text-gray-400 mt-2">
            Showing {visiblePlaybooks.length} of {filteredPlaybooks.length} total playbooks
          </p>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Custom Payment & API Integration',
          category: 'Payment Gateways & Custom Stack Development',
          defaultService: 'Web & Mobile Development',
          suggestedScope: 'Full production integration of payment rails (M-Pesa, KRA eTIMS, Card Gateways) with webhook handling and database synchronization.',
        }}
      />
    </div>
  );
}
