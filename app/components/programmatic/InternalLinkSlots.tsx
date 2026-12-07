'use client';

import Link from 'next/link';
import { InternalLinkItem } from '@/lib/programmatic/internal-links';
import { ArrowRight, BookOpen, AlertCircle, Compass, CheckCircle2, ChevronRight } from 'lucide-react';

interface Props {
  links: InternalLinkItem[];
}

export default function InternalLinkSlots({ links }: Props) {
  if (!links || links.length === 0) return null;

  const getSlotIcon = (name: string) => {
    switch (name) {
      case 'Breadcrumb Up':
        return <Compass className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />;
      case 'Sibling Axis A':
      case 'Sibling Axis B':
        return <BookOpen className="w-4 h-4 text-[#00C896]" aria-hidden="true" />;
      case 'Cross-Cluster Problem':
        return <AlertCircle className="w-4 h-4 text-[#E5A83B]" aria-hidden="true" />;
      case 'Cross-Cluster Concept':
        return <Compass className="w-4 h-4 text-[#0047AB]" aria-hidden="true" />;
      case 'Commercial Conversion':
        return <CheckCircle2 className="w-4 h-4 text-[#E5A83B]" aria-hidden="true" />;
      default:
        return <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden="true" />;
    }
  };

  return (
    <section className="my-14 space-y-6">
      <div className="border-b border-slate-200/80 pb-5">
        <span className="inline-block text-xs font-mono font-semibold uppercase tracking-widest text-[#0047AB] mb-1.5">
          Related Architecture &amp; References
        </span>
        <h3 className="text-2xl font-extrabold text-[#071124] tracking-[-0.03em]">
          Recommended Next Steps &amp; Documentation
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {links.map((link) => {
          const isHighlight = link.slot === 6;
          return (
            <Link
              key={link.slot + link.href}
              href={link.href}
              className={`p-5 sm:p-6 rounded-2xl border transition-all duration-200 group flex flex-col justify-between ${
                isHighlight
                  ? 'bg-[#050C1B] text-white border-white/[0.12] shadow-[0_20px_50px_-20px_rgba(5,12,27,0.45)] md:col-span-2'
                  : 'bg-white hover:bg-[#F5F8FC] border-slate-200 text-[#071124] hover:border-[#0047AB]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2">
                    {getSlotIcon(link.slotName)}
                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                        isHighlight ? 'text-[#E5A83B]' : 'text-slate-500'
                      }`}
                    >
                      {link.slotName}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full ${
                      isHighlight
                        ? 'bg-white/[0.06] text-slate-300 border border-white/[0.1]'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {link.relationshipContext}
                  </span>
                </div>
                <h4
                  className={`text-sm sm:text-base font-extrabold transition-colors line-clamp-2 ${
                    isHighlight ? 'text-white' : 'text-[#071124] group-hover:text-[#0047AB]'
                  }`}
                >
                  {link.anchorText}
                </h4>
              </div>

              <div className="flex items-center text-xs font-mono font-bold mt-4 pt-3 border-t border-current/10">
                <span className={isHighlight ? 'text-[#E5A83B]' : 'text-[#0047AB]'}>
                  {isHighlight ? 'Schedule Project Consultation' : 'View Documentation'}
                </span>
                <ArrowRight
                  className={`w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5 ${
                    isHighlight ? 'text-[#E5A83B]' : 'text-[#0047AB]'
                  }`}
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
