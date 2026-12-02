'use client';

import { Star, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO } from '../../lib/business-info';

export interface Review {
  author: string;
  rating: number;
  date: string;
  comment: string;
  projectType?: string;
}

/**
 * Reviews Component
 * Structured to render authentic Google Business Profile and client reviews.
 * In accordance with ground rules, no fabricated reviews are rendered.
 */
export default function Reviews() {
  // Real reviews array — populated once external profile reviews are verified and linked.
  const gbpUrl = BUSINESS_INFO.socialProfiles.googleBusinessProfile;
  const reviews: Review[] = [];

  return (
    <section className="py-20 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0047AB]/5 border border-[#0047AB]/10 mb-4">
            <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
            <span className="text-sm font-bold text-[#0047AB] tracking-wide">Client Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] mb-4">
            Verified Client Reviews
          </h2>
          <p className="text-gray-600 text-base">
            We are committed to transparent client partnerships and measurable results across East Africa.
          </p>
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">&ldquo;{rev.comment}&rdquo;</p>
                </div>
                <div className="border-t border-gray-50 pt-4">
                  <div className="font-bold text-[#1C1C1C] text-sm">{rev.author}</div>
                  {rev.projectType && <div className="text-xs text-gray-500">{rev.projectType}</div>}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-10 border border-gray-200 text-center max-w-2xl mx-auto shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#0047AB]/10 text-[#0047AB] flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#1C1C1C] mb-2">
              Google Business Profile Reviews
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Our verified Google Business Profile review feed will appear here as reviews are submitted.
            </p>
            {gbpUrl && (
              <div className="mb-4">
                <a
                  href={gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#0047AB] hover:underline"
                >
                  View Verified Google Business Profile →
                </a>
              </div>
            )}
            <a
              href={`https://wa.me/254707615535?text=Hello%20BitWorks%2C%20I%20would%20like%20to%20request%20references`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0047AB] hover:underline"
            >
              <span>Speak directly with our team for verified project references</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
