'use client';

import React from 'react';
import {
  AwsPartnerLogo,
  GoogleCloudPartnerLogo,
  StripePartnerLogo,
  MicrosoftPartnerLogo,
  Iso27001Logo,
  GdprAuditLogo,
  Soc2Type2Logo,
  ClutchBadge,
  UpworkBadge,
  HubSpotLogo,
  BlaBlaCarLogo,
  RoomsterLogo,
  CloudflareLogo,
} from '../icons/PartnerLogos';

interface MarqueeProps {
  className?: string;
  speed?: 'normal' | 'slow' | 'fast';
  direction?: 'left' | 'right';
  variant?: 'light' | 'dark';
}

/**
 * 1. Trusted Client & Ecosystem Companies Marquee
 * Featured on Homepages and Tech Ecosystem Sections
 */
export function CompanyMarquee({
  className = '',
  speed = 'normal',
  direction = 'left',
  variant = 'light',
}: MarqueeProps) {
  const companies = [
    { id: 'hubspot', label: 'HubSpot', component: <HubSpotLogo className="h-6 sm:h-7 w-auto" /> },
    { id: 'roomster', label: 'Roomster', component: <RoomsterLogo className="h-6 sm:h-7 w-auto" /> },
    { id: 'blablacar', label: 'BlaBlaCar', component: <BlaBlaCarLogo className="h-6 sm:h-7 w-auto" /> },
    { id: 'stripe', label: 'Stripe Verified Partner', component: <StripePartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'aws', label: 'AWS Partner Network', component: <AwsPartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'google-cloud', label: 'Google Cloud Partner', component: <GoogleCloudPartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'cloudflare', label: 'Cloudflare', component: <CloudflareLogo className="h-6 sm:h-7 w-auto" /> },
    { id: 'microsoft', label: 'Microsoft Solutions Partner', component: <MicrosoftPartnerLogo className="h-7 sm:h-8 w-auto" /> },
  ];

  const isDark = variant === 'dark';
  const duration = speed === 'fast' ? '22s' : speed === 'slow' ? '45s' : '30s';

  return (
    <div
      className={`relative w-full overflow-hidden select-none group ${className}`}
      aria-label="Trusted companies and technology partners"
    >
      {/* Left & Right Gradient Vignette Fade Masks */}
      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-r from-[#07162c] via-[#07162c]/80 to-transparent'
            : 'bg-gradient-to-r from-white via-white/90 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-l from-[#07162c] via-[#07162c]/80 to-transparent'
            : 'bg-gradient-to-l from-white via-white/90 to-transparent'
        }`}
      />

      {/* Scrolling Content Track - Seamless Parent Animation */}
      <div
        className={`flex w-max items-center group-hover:[animation-play-state:paused] active:[animation-play-state:paused] ${
          direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'
        }`}
        style={{ animationDuration: duration }}
      >
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-3.5 sm:gap-6 md:gap-8 pr-3.5 sm:pr-6 md:pr-8 py-2">
          {companies.map((item, idx) => (
            <div
              key={`comp-1-${idx}`}
              className={`flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl transition-all duration-300 hover:scale-105 shrink-0 ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 shadow-sm'
                  : 'bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-[#0047AB]/30 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="opacity-90 hover:opacity-100 transition-opacity">
                {item.component}
              </div>
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for seamless infinite loop) */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-3.5 sm:gap-6 md:gap-8 pr-3.5 sm:pr-6 md:pr-8 py-2"
        >
          {companies.map((item, idx) => (
            <div
              key={`comp-2-${idx}`}
              className={`flex items-center justify-center px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl transition-all duration-300 hover:scale-105 shrink-0 ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 shadow-sm'
                  : 'bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-[#0047AB]/30 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="opacity-90 hover:opacity-100 transition-opacity">
                {item.component}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 2. Enterprise Partner & Security Certifications Marquee
 * Featured on Services, About, and Contact pages
 */
export function CertificationsMarquee({
  className = '',
  speed = 'normal',
  variant = 'light',
}: MarqueeProps) {
  const certifications = [
    { id: 'aws', label: 'AWS Partner Network', component: <AwsPartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'gcp', label: 'Google Cloud Partner', component: <GoogleCloudPartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'stripe', label: 'Stripe Verified Partner', component: <StripePartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'msft', label: 'Microsoft Solutions Partner', component: <MicrosoftPartnerLogo className="h-7 sm:h-8 w-auto" /> },
    { id: 'iso', label: 'ISO 27001 Certified', component: <Iso27001Logo className="h-8 sm:h-9 w-auto" /> },
    { id: 'gdpr', label: 'GDPR Compliant & DPA Audited', component: <GdprAuditLogo className="h-8 sm:h-9 w-auto" /> },
    { id: 'soc2', label: 'SOC 2 Type II Certified', component: <Soc2Type2Logo className="h-8 sm:h-9 w-auto" /> },
    { id: 'clutch', label: 'Clutch Top Developer 4.9 Rating', component: <ClutchBadge className="h-8 sm:h-9 w-auto" /> },
    { id: 'upwork', label: 'Upwork Top Rated Plus 100% Success', component: <UpworkBadge className="h-8 sm:h-9 w-auto" /> },
  ];

  const isDark = variant === 'dark';
  const duration = speed === 'fast' ? '24s' : speed === 'slow' ? '48s' : '32s';

  return (
    <div
      className={`relative w-full overflow-hidden select-none group ${className}`}
      aria-label="Partner and security certifications"
    >
      {/* Left & Right Gradient Vignette Fade Masks */}
      <div
        className={`pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-r from-[#081836] via-[#081836]/80 to-transparent'
            : 'bg-gradient-to-r from-white via-white/90 to-transparent'
        }`}
      />
      <div
        className={`pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 md:w-36 z-10 ${
          isDark
            ? 'bg-gradient-to-l from-[#081836] via-[#081836]/80 to-transparent'
            : 'bg-gradient-to-l from-white via-white/90 to-transparent'
        }`}
      />

      {/* Scrolling Content Track - Seamless Parent Animation */}
      <div
        className="flex w-max items-center group-hover:[animation-play-state:paused] active:[animation-play-state:paused] animate-marquee"
        style={{ animationDuration: duration }}
      >
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-3.5 sm:gap-6 md:gap-8 pr-3.5 sm:pr-6 md:pr-8 py-2">
          {certifications.map((item, idx) => (
            <div
              key={`cert-1-${idx}`}
              className={`flex items-center justify-center px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl transition-all duration-300 hover:scale-105 shrink-0 ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 shadow-sm'
                  : 'bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-[#0047AB]/30 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="opacity-90 hover:opacity-100 transition-opacity">
                {item.component}
              </div>
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for seamless infinite loop) */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-3.5 sm:gap-6 md:gap-8 pr-3.5 sm:pr-6 md:pr-8 py-2"
        >
          {certifications.map((item, idx) => (
            <div
              key={`cert-2-${idx}`}
              className={`flex items-center justify-center px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl transition-all duration-300 hover:scale-105 shrink-0 ${
                isDark
                  ? 'bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 shadow-sm'
                  : 'bg-[#F8FAFC] hover:bg-white border border-slate-200/80 hover:border-[#0047AB]/30 shadow-xs hover:shadow-md'
              }`}
            >
              <div className="opacity-90 hover:opacity-100 transition-opacity">
                {item.component}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
