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
        return <Compass className="w-5 h-5 text-blue-600" />;
      case 'Sibling Axis A':
      case 'Sibling Axis B':
        return <BookOpen className="w-5 h-5 text-emerald-600" />;
      case 'Cross-Cluster Problem':
        return <AlertCircle className="w-5 h-5 text-amber-600" />;
      case 'Cross-Cluster Concept':
        return <Compass className="w-5 h-5 text-indigo-600" />;
      case 'Commercial Conversion':
        return <CheckCircle2 className="w-5 h-5 text-purple-600" />;
      default:
        return <ChevronRight className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <section className="my-16 p-8 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-3xl border border-gray-200/80 shadow-sm">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <span className="text-xs font-bold tracking-wider text-[#0047AB] uppercase bg-blue-100/70 px-3 py-1 rounded-full">
            Related Architecture & Knowledge Hub
          </span>
          <h3 className="text-2xl font-bold text-gray-900 mt-2">
            Recommended Next Steps & Technical References
          </h3>
          <p className="text-sm text-gray-600">
            Explore related API implementations, diagnostics, compliance standards, and custom engineering support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((link) => (
            <Link
              key={link.slot + link.href}
              href={link.href}
              className={`p-5 rounded-2xl border transition-all duration-200 group flex flex-col justify-between ${
                link.slot === 6
                  ? 'bg-gradient-to-br from-[#0047AB] to-[#003A8A] text-white border-transparent shadow-md hover:shadow-lg md:col-span-2'
                  : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-900 hover:border-[#0047AB]/40 hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {link.slot === 6 ? (
                      <CheckCircle2 className="w-5 h-5 text-[#FFD700]" />
                    ) : (
                      getSlotIcon(link.slotName)
                    )}
                    <span
                      className={`text-xs font-semibold ${
                        link.slot === 6 ? 'text-[#FFD700]' : 'text-gray-500'
                      }`}
                    >
                      {link.slotName}
                    </span>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      link.slot === 6
                        ? 'bg-white/10 text-white/90'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {link.relationshipContext}
                  </span>
                </div>
                <h4
                  className={`text-base font-bold transition-colors line-clamp-2 ${
                    link.slot === 6
                      ? 'text-white'
                      : 'text-gray-900 group-hover:text-[#0047AB]'
                  }`}
                >
                  {link.anchorText}
                </h4>
              </div>

              <div className="flex items-center text-xs font-semibold mt-4 pt-3 border-t border-gray-100/10">
                <span className={link.slot === 6 ? 'text-[#FFD700]' : 'text-[#0047AB]'}>
                  {link.slot === 6 ? 'Schedule Project Consultation' : 'View Documentation'}
                </span>
                <ArrowRight
                  className={`w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1 ${
                    link.slot === 6 ? 'text-[#FFD700]' : 'text-[#0047AB]'
                  }`}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
