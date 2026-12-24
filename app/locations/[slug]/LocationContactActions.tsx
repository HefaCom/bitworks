'use client';

import Link from 'next/link';
import { Phone, MessageCircle, Mail, Calendar, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/business-info';
import { trackEvent } from '@/lib/analytics';

interface LocationContactActionsProps {
  city: string;
  slug: string;
}

export default function LocationContactActions({ city, slug }: LocationContactActionsProps) {
  const whatsappHref = `${BUSINESS_INFO.socialProfiles.whatsapp}?text=${encodeURIComponent(
    `Hello BitWorks ${city}, I would like to schedule a technical consultation.`
  )}`;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <a
          href={`tel:${BUSINESS_INFO.telephoneRaw}`}
          onClick={() => trackEvent('tel_click', { location: `location_${slug}` })}
          className="rounded-xl bg-[#FAFBFD] border border-slate-200/90 hover:border-[#0047AB] p-4 transition-colors flex items-start gap-3"
        >
          <Phone className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Phone</div>
            <div className="text-sm font-bold text-[#071124] mt-0.5">{BUSINESS_INFO.telephone}</div>
          </div>
        </a>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: `location_${slug}`, city })}
          className="rounded-xl bg-[#FAFBFD] border border-slate-200/90 hover:border-[#00C896] p-4 transition-colors flex items-start gap-3"
        >
          <MessageCircle className="w-4 h-4 text-[#00C896] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">WhatsApp Desk</div>
            <div className="text-sm font-bold text-[#071124] mt-0.5">Direct Engineering Chat</div>
          </div>
        </a>

        <a
          href={`mailto:${BUSINESS_INFO.email}`}
          onClick={() => trackEvent('email_click', { location: `location_${slug}` })}
          className="rounded-xl bg-[#FAFBFD] border border-slate-200/90 hover:border-[#0047AB] p-4 transition-colors flex items-start gap-3"
        >
          <Mail className="w-4 h-4 text-[#0047AB] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Email</div>
            <div className="text-sm font-bold text-[#071124] mt-0.5">{BUSINESS_INFO.email}</div>
          </div>
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Link
          href="/book-a-call"
          className="inline-flex items-center gap-2 bg-[#0047AB] hover:bg-[#003685] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Book a {city} Technical Call (15 or 30 Min)</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <Link
          href={`/get-a-quote?city=${slug}`}
          className="inline-flex items-center gap-2 bg-[#071124] hover:bg-slate-800 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors"
        >
          <span>Request a Scoped Quote</span>
        </Link>
      </div>
    </div>
  );
}
