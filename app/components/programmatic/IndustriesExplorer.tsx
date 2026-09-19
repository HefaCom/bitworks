'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Building2, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import { IndustrySolution } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface IndustriesExplorerProps {
  initialIndustries: IndustrySolution[];
}

const PAGE_SIZE = 12;

export default function IndustriesExplorer({
  initialIndustries,
}: IndustriesExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const filteredIndustries = useMemo(() => {
    return initialIndustries.filter((ind) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = ind.industryName.toLowerCase().includes(q);
        const matchesH1 = ind.h1.toLowerCase().includes(q);
        const matchesSummary = ind.summary.toLowerCase().includes(q);
        const matchesWorkflow = ind.coreWorkflow.toLowerCase().includes(q);
        if (!matchesName && !matchesH1 && !matchesSummary && !matchesWorkflow) return false;
      }
      return true;
    });
  }, [initialIndustries, searchQuery]);

  const visibleIndustries = useMemo(() => {
    return filteredIndustries.slice(0, visibleCount);
  }, [filteredIndustries, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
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
              placeholder="Search industry blueprints by sector (e.g. SACCO, Matatu transport, Agritech, Healthcare, Real Estate)..."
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
            <span>Request Custom Enterprise Blueprint</span>
          </button>
        </div>

        {searchQuery && (
          <div className="flex justify-between items-center pt-2 border-t border-gray-100 text-xs text-gray-500">
            <span>Filtered results for &ldquo;{searchQuery}&rdquo;</span>
            <button
              onClick={handleResetFilters}
              className="text-red-600 font-bold hover:underline flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-2 text-xs font-semibold text-gray-500">
        <div>
          Showing <span className="font-bold text-gray-900">{visibleIndustries.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredIndustries.length}</span> sector blueprints
        </div>
        <div>Engineered for Kenyan Regulatory & Market Reality</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleIndustries.map((ind) => (
          <div
            key={ind.slug}
            className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-[#0047AB] uppercase tracking-wider mb-4 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 w-fit">
                <Building2 className="w-3.5 h-3.5" />
                <span>{ind.industryName}</span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                {ind.h1}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {ind.summary}
              </p>

              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 mb-6 text-xs text-gray-700">
                <strong className="text-gray-900 block mb-1">Case Study Highlight:</strong>
                <p className="font-semibold text-emerald-800 line-clamp-2">{ind.caseStudyHighlight.title}</p>
              </div>
            </div>

            <Link
              href={`/industries/${ind.slug}`}
              className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
            >
              <span>Explore Solution Architecture</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredIndustries.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Blueprints (+{Math.min(PAGE_SIZE, filteredIndustries.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Custom Industry Digital Transformation Blueprint',
          category: 'Enterprise Digital Transformation',
          defaultService: 'Web & Mobile Development',
          suggestedScope: 'Designing and building end-to-end custom digital infrastructure for Kenyan sector-specific workflows.',
        }}
      />
    </div>
  );
}
