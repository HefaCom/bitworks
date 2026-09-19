'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, ShieldCheck, ArrowRight, FileText, AlertOctagon, Sparkles, RefreshCw } from 'lucide-react';
import { ComplianceGuide } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface ComplianceExplorerProps {
  initialComplianceGuides: ComplianceGuide[];
}

const PAGE_SIZE = 12;

export default function ComplianceExplorer({
  initialComplianceGuides,
}: ComplianceExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAuthority, setSelectedAuthority] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const authorities = useMemo(() => {
    const set = new Set<string>();
    initialComplianceGuides.forEach((g) => set.add(g.authority));
    return Array.from(set);
  }, [initialComplianceGuides]);

  const filteredGuides = useMemo(() => {
    return initialComplianceGuides.filter((g) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesH1 = g.h1.toLowerCase().includes(q);
        const matchesLegal = g.legalBasis.toLowerCase().includes(q);
        const matchesSummary = g.summary.toLowerCase().includes(q);
        const matchesPenalty = g.penaltyForNonCompliance.toLowerCase().includes(q);
        if (!matchesH1 && !matchesLegal && !matchesSummary && !matchesPenalty) {
          return false;
        }
      }

      if (selectedAuthority !== 'all') {
        if (g.authority !== selectedAuthority) return false;
      }

      return true;
    });
  }, [initialComplianceGuides, searchQuery, selectedAuthority]);

  const visibleGuides = useMemo(() => {
    return filteredGuides.slice(0, visibleCount);
  }, [filteredGuides, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedAuthority('all');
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
              placeholder="Search compliance guides by regulator, law, penalty, or topic (e.g. eTIMS, ODPC, CBK, county permits)..."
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
            <span>Book Compliance Engineering Audit</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100 items-center">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Regulator:</span>
          </span>

          <button
            onClick={() => {
              setSelectedAuthority('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              selectedAuthority === 'all'
                ? 'bg-purple-800 text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Regulators
          </button>

          {authorities.map((auth) => (
            <button
              key={auth}
              onClick={() => {
                setSelectedAuthority(auth);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedAuthority === auth
                  ? 'bg-purple-800 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {auth}
            </button>
          ))}

          {(searchQuery || selectedAuthority !== 'all') && (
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
          Showing <span className="font-bold text-gray-900">{visibleGuides.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredGuides.length}</span> statutory guides
        </div>
        <div>Audited against 2026 Kenyan Gazette Notices</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleGuides.map((c) => (
          <div
            key={c.slug}
            className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-purple-50 text-purple-800 border border-purple-100">
                  {c.authority}
                </span>
                <span className="text-xs text-gray-500">
                  Deadline: {c.deadlineOrFrequency}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0047AB] transition-colors line-clamp-2">
                {c.h1}
              </h2>

              <p className="text-xs font-semibold text-gray-500 mb-4 line-clamp-1 font-mono">
                Legal Basis: {c.legalBasis}
              </p>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {c.summary}
              </p>

              <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-xs text-red-900 mb-6 flex items-start space-x-2">
                <AlertOctagon className="w-4 h-4 text-red-700 flex-shrink-0 mt-0.5" />
                <span className="line-clamp-2">{c.penaltyForNonCompliance}</span>
              </div>
            </div>

            <Link
              href={`/compliance/${c.slug}`}
              className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
            >
              <span>Read Compliance Guide</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredGuides.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Compliance Guides (+{Math.min(PAGE_SIZE, filteredGuides.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Regulatory & Statutory Compliance Engineering Audit',
          category: 'KRA eTIMS, ODPC, CBK Compliance',
          defaultService: 'Automation & Integration',
          suggestedScope: 'Technical audit of system architecture for KRA eTIMS tax invoicing, ODPC data subject rights, or CBK fintech licensing.',
        }}
      />
    </div>
  );
}
