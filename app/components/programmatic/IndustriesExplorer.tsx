'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  ArrowRight,
  Sparkles,
  RefreshCw,
  Landmark,
  Bus,
  Sprout,
  Stethoscope,
  Building,
  ShoppingBag,
  CreditCard,
  Hotel,
  GraduationCap,
  Truck,
  Scale,
  Sun,
  Factory,
  Shield,
  Activity,
  Tv,
  Recycle,
  Dumbbell,
  Church,
  Pill,
  Ticket,
  Car,
  Wrench,
  Utensils,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { IndustrySolution } from '@/lib/programmatic/types';
import { industryEnhancements } from '@/app/data/industryEnhancements';
import HireModal from './HireModal';

interface IndustriesExplorerProps {
  initialIndustries: IndustrySolution[];
  region?: 'ke' | 'us' | 'uk';
}

const PAGE_SIZE = 12;

type SectorCategory =
  | 'all'
  | 'fintech'
  | 'logistics'
  | 'healthcare'
  | 'proptech'
  | 'retail'
  | 'hospitality'
  | 'services'
  | 'greentech';

const CATEGORIES: { id: SectorCategory; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'All Sectors', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'fintech', label: 'FinTech & Banking', icon: <Landmark className="w-3.5 h-3.5" /> },
  { id: 'logistics', label: 'Logistics & Fleet', icon: <Truck className="w-3.5 h-3.5" /> },
  { id: 'healthcare', label: 'HealthTech & Clinical', icon: <Stethoscope className="w-3.5 h-3.5" /> },
  { id: 'proptech', label: 'PropTech & Real Estate', icon: <Building className="w-3.5 h-3.5" /> },
  { id: 'retail', label: 'Retail & Commerce', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
  { id: 'hospitality', label: 'Hospitality & Leisure', icon: <Hotel className="w-3.5 h-3.5" /> },
  { id: 'services', label: 'Enterprise & Services', icon: <Shield className="w-3.5 h-3.5" /> },
  { id: 'greentech', label: 'CleanTech & Agri', icon: <Sprout className="w-3.5 h-3.5" /> },
];

function getCategoryColor(category: SectorCategory) {
  switch (category) {
    case 'fintech':
      return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-500' };
    case 'logistics':
      return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', dot: 'bg-blue-500' };
    case 'healthcare':
      return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', dot: 'bg-rose-500' };
    case 'proptech':
      return { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', dot: 'bg-purple-500' };
    case 'retail':
      return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500' };
    case 'hospitality':
      return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' };
    case 'greentech':
      return { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200', dot: 'bg-teal-500' };
    default:
      return { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200', dot: 'bg-indigo-500' };
  }
}

function renderSectorIcon(iconName: string, className = 'w-5 h-5') {
  switch (iconName) {
    case 'Landmark':
      return <Landmark className={className} />;
    case 'Bus':
      return <Bus className={className} />;
    case 'Sprout':
      return <Sprout className={className} />;
    case 'Stethoscope':
      return <Stethoscope className={className} />;
    case 'Building':
      return <Building className={className} />;
    case 'ShoppingBag':
      return <ShoppingBag className={className} />;
    case 'CreditCard':
      return <CreditCard className={className} />;
    case 'Hotel':
      return <Hotel className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'Truck':
      return <Truck className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'Factory':
      return <Factory className={className} />;
    case 'Shield':
      return <Shield className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Tv':
      return <Tv className={className} />;
    case 'Recycle':
      return <Recycle className={className} />;
    case 'Dumbbell':
      return <Dumbbell className={className} />;
    case 'Church':
      return <Church className={className} />;
    case 'Pill':
      return <Pill className={className} />;
    case 'Ticket':
      return <Ticket className={className} />;
    case 'Car':
      return <Car className={className} />;
    case 'Wrench':
      return <Wrench className={className} />;
    case 'Utensils':
      return <Utensils className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    default:
      return <Building2 className={className} />;
  }
}

export default function IndustriesExplorer({
  initialIndustries,
  region = 'ke',
}: IndustriesExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<SectorCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [hireModalOpen, setHireModalOpen] = useState(false);

  // Filtered dataset
  const filteredIndustries = useMemo(() => {
    return initialIndustries.filter((ind) => {
      const enhancement = industryEnhancements[ind.slug];
      const categoryMatch =
        selectedCategory === 'all' || (enhancement && enhancement.category === selectedCategory);

      if (!categoryMatch) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const enhancedTitle = enhancement?.titles[region]?.toLowerCase() || '';
        const enhancedSummary = enhancement?.summaries[region]?.toLowerCase() || '';
        const rawName = ind.industryName.toLowerCase();
        const techMatch = (enhancement?.techStack || []).some((t) => t.toLowerCase().includes(q));

        if (
          !enhancedTitle.includes(q) &&
          !enhancedSummary.includes(q) &&
          !rawName.includes(q) &&
          !techMatch &&
          !ind.summary.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [initialIndustries, selectedCategory, searchQuery, region]);

  const visibleIndustries = useMemo(() => {
    return filteredIndustries.slice(0, visibleCount);
  }, [filteredIndustries, visibleCount]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  const getHrefForSlug = (slug: string) => {
    if (region === 'us') return `/us/industries/${slug}`;
    if (region === 'uk') return `/uk/industries/${slug}`;
    return `/industries/${slug}`;
  };

  const regionContextLabel =
    region === 'us'
      ? 'Engineered for US Enterprise Scale, SOC-2 & HIPAA Compliance'
      : region === 'uk'
      ? 'Engineered for UK Regulatory Rigor, FCA & Open Banking Standards'
      : 'Engineered for Kenya Regulatory Oversight, SASRA, KRA & Telco Rails';

  return (
    <div className="space-y-8">
      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setVisibleCount(PAGE_SIZE);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#081836] text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
              {cat.id === 'all' && (
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {initialIndustries.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={
                region === 'us'
                  ? 'Search by sector, stack, or compliance (e.g. Credit Union, Telematics, HIPAA, Go, Python)...'
                  : region === 'uk'
                  ? 'Search by sector, stack, or compliance (e.g. Building Society, Haulage, NHS, FCA, FastAPI)...'
                  : 'Search by sector, stack, or compliance (e.g. SACCO, Matatu, Agritech, M-Pesa, PostGIS)...'
              }
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-200/80 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            )}
          </div>

          <button
            onClick={() => setHireModalOpen(true)}
            className="px-5 py-3 bg-[#0047AB] hover:bg-[#081836] text-white rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm flex-shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#E5A83B]" />
            <span>Request Custom Architecture</span>
          </button>
        </div>

        {(searchQuery || selectedCategory !== 'all') && (
          <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-xs text-slate-500">
            <span>
              Filtered: {selectedCategory !== 'all' ? CATEGORIES.find((c) => c.id === selectedCategory)?.label : 'All'}
              {searchQuery ? ` matching "${searchQuery}"` : ''}
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[#0047AB] font-bold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Results Header Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1 text-xs text-slate-500 font-medium">
        <div>
          Showing <span className="font-bold text-slate-900">{visibleIndustries.length}</span> of{' '}
          <span className="font-bold text-slate-900">{filteredIndustries.length}</span> enterprise sector blueprints
        </div>
        <div className="flex items-center gap-1.5 text-slate-600">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{regionContextLabel}</span>
        </div>
      </div>

      {/* Grid of Specialized Blueprints */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleIndustries.map((ind) => {
          const enhancement = industryEnhancements[ind.slug];
          const colors = getCategoryColor(enhancement?.category || 'services');
          const title = enhancement?.titles[region] || ind.industryName;
          const summary = enhancement?.summaries[region] || ind.summary;
          const complianceBadge = enhancement?.compliance[region] || ind.complianceConstraints[0];
          const outcomeMetric = enhancement?.outcome[region] || '99.9% Uptime';
          const techChips = enhancement?.techStack || ind.typicalTechStack.slice(0, 4);
          const icon = renderSectorIcon(enhancement?.iconName || 'Building2', 'w-5 h-5 text-slate-700');

          return (
            <div
              key={ind.slug}
              className="bg-white rounded-2xl border border-slate-200 hover:border-[#0047AB]/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div className="p-6 sm:p-7">
                {/* Header: Category Badge + Icon */}
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${colors.bg} ${colors.text} ${colors.border}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                    <span className="uppercase tracking-wider">
                      {enhancement?.category ? enhancement.category.toUpperCase() : 'SECTOR'}
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 group-hover:bg-blue-50 group-hover:border-blue-100 group-hover:text-[#0047AB] transition-colors">
                    {icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#081836] mb-2.5 group-hover:text-[#0047AB] transition-colors line-clamp-2 leading-snug">
                  {title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5 line-clamp-3">
                  {summary}
                </p>

                {/* Tech Stack Chips */}
                <div className="mb-5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-[#0047AB]" />
                    <span>Production Architecture</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {techChips.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold border border-slate-200/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Metric & Compliance Strip */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1 text-emerald-700 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span className="truncate max-w-[150px]">{outcomeMetric}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-50 text-slate-500 font-medium text-[10px] border border-slate-200">
                    {complianceBadge}
                  </span>
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <Link
                  href={getHrefForSlug(ind.slug)}
                  className="w-full py-2.5 px-4 bg-white hover:bg-[#0047AB] text-[#0047AB] hover:text-white rounded-xl font-bold text-xs sm:text-sm border border-slate-200 hover:border-[#0047AB] transition-all flex items-center justify-center gap-2 group-hover:shadow-sm"
                >
                  <span>Explore Technical Architecture</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {visibleIndustries.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No matching blueprints found</h3>
          <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">
            We engineer bespoke software architectures across all sectors. Contact our solutions team to define a custom blueprint for your domain.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Load More Button */}
      {visibleCount < filteredIndustries.length && (
        <div className="text-center pt-4">
          <button
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 hover:border-[#0047AB] rounded-xl font-extrabold text-xs sm:text-sm shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Load More Blueprints (+{Math.min(PAGE_SIZE, filteredIndustries.length - visibleCount)})</span>
            <ArrowRight className="w-4 h-4 text-[#0047AB]" />
          </button>
        </div>
      )}

      {/* Hire Modal */}
      <HireModal
        isOpen={hireModalOpen}
        onClose={() => setHireModalOpen(false)}
        region={region === 'ke' ? undefined : region}
        context={{
          title: 'Custom Industry Digital Architecture Blueprint',
          category: 'Enterprise Digital Transformation',
          defaultService: 'Custom Enterprise Software Engineering',
          suggestedScope:
            region === 'us'
              ? 'Designing and building end-to-end custom digital infrastructure for US regulated sectors (FinTech, HealthTech, Logistics).'
              : region === 'uk'
              ? 'Designing and building end-to-end custom digital infrastructure for UK regulated sectors (Open Banking, NHS, Freight).'
              : 'Designing and building end-to-end custom digital infrastructure for Kenyan sector-specific workflows (M-Pesa, SASRA, KRA).',
        }}
      />
    </div>
  );
}
