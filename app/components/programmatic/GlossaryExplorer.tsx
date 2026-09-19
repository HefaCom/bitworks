'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Filter, BookOpen, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';
import { GlossaryTerm } from '@/lib/programmatic/types';
import HireModal from './HireModal';

interface GlossaryExplorerProps {
  initialGlossaryTerms: GlossaryTerm[];
}

const PAGE_SIZE = 18;

export default function GlossaryExplorer({
  initialGlossaryTerms,
}: GlossaryExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    initialGlossaryTerms.forEach((g) => {
      const letter = g.term.charAt(0).toUpperCase();
      if (/[A-Z]/.test(letter)) set.add(letter);
    });
    return Array.from(set).sort();
  }, [initialGlossaryTerms]);

  const filteredTerms = useMemo(() => {
    return initialGlossaryTerms.filter((g) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTerm = g.term.toLowerCase().includes(q);
        const matchesDef = g.shortDefinition.toLowerCase().includes(q);
        const matchesH1 = g.h1.toLowerCase().includes(q);
        if (!matchesTerm && !matchesDef && !matchesH1) return false;
      }

      if (selectedLetter !== 'all') {
        if (!g.term.toUpperCase().startsWith(selectedLetter)) return false;
      }

      return true;
    });
  }, [initialGlossaryTerms, searchQuery, selectedLetter]);

  const visibleTerms = useMemo(() => {
    return filteredTerms.slice(0, visibleCount);
  }, [filteredTerms, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedLetter('all');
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
              placeholder="Search fintech terms, protocols, acronyms (e.g. STK Push, eTIMS OSCU, B2C, Webhooks)..."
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
            <span>Consult an Engineering Specialist</span>
          </button>
        </div>

        {/* Alphabet Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-100 items-center">
          <button
            onClick={() => {
              setSelectedLetter('all');
              setVisibleCount(PAGE_SIZE);
            }}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedLetter === 'all'
                ? 'bg-[#0047AB] text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All (A-Z)
          </button>

          {availableLetters.map((letter) => (
            <button
              key={letter}
              onClick={() => {
                setSelectedLetter(letter);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`w-7 h-7 rounded-full text-xs font-bold transition-all flex items-center justify-center cursor-pointer ${
                selectedLetter === letter
                  ? 'bg-[#0047AB] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {letter}
            </button>
          ))}

          {(searchQuery || selectedLetter !== 'all') && (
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
          Showing <span className="font-bold text-gray-900">{visibleTerms.length}</span> of{' '}
          <span className="font-bold text-gray-900">{filteredTerms.length}</span> developer definitions
        </div>
        <div>Audited Kenyan Fintech Terminology</div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visibleTerms.map((g) => (
          <div
            key={g.slug}
            className="bg-white p-7 sm:p-8 rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center space-x-2 text-xs font-bold text-[#0047AB] uppercase tracking-wider mb-4">
                <BookOpen className="w-4 h-4" />
                <span>Fintech & API Glossary</span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#0047AB] transition-colors line-clamp-1">
                {g.term}
              </h2>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
                {g.shortDefinition}
              </p>

              <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-100 text-xs text-blue-900 mb-6">
                <strong className="block text-[#0047AB] mb-1">Kenyan Production Context:</strong>
                <p className="line-clamp-2 text-gray-700">{g.kenyanContextExample}</p>
              </div>
            </div>

            <Link
              href={`/glossary/${g.slug}`}
              className="w-full py-3 px-5 bg-gray-50 hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-full font-bold text-sm border border-gray-200 hover:border-[#0047AB] transition-all flex items-center justify-center space-x-2"
            >
              <span>Read Full Deep-Dive</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        ))}
      </div>

      {/* Load More */}
      {visibleCount < filteredTerms.length && (
        <div className="text-center pt-6">
          <button
            onClick={handleLoadMore}
            className="px-8 py-4 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-[#0047AB] rounded-full font-extrabold text-sm shadow-sm hover:shadow-md transition-all inline-flex items-center space-x-2 group cursor-pointer"
          >
            <span>Load More Terms (+{Math.min(PAGE_SIZE, filteredTerms.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0047AB]" />
          </button>
        </div>
      )}

      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        context={{
          title: 'Custom Architecture & Engineering Consultation',
          category: 'Fintech Engineering & API Architecture',
          defaultService: 'Web & Mobile Development',
          suggestedScope: 'Technical implementation consulting on Kenyan payment architectures, tokenization, and API security.',
        }}
      />
    </div>
  );
}
