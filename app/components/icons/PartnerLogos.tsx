import React from 'react';

interface LogoProps {
  className?: string;
}

// ── AWS Partner Network Logo ──────────────────────────────────────
export function AwsPartnerLogo({ className = 'h-8 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 160 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 'aws' text in dark navy */}
      <path d="M22 28.5c-4.2 0-7.8-2.6-7.8-7.3 0-5.2 4.1-7.4 9.1-7.4 2.2 0 4.1.3 5.4.8v-1.2c0-2.4-1.8-3.8-4.5-3.8-2.5 0-4.6 1-5.7 1.8l-1.3-2.6c1.6-1.2 4.5-2.2 7.8-2.2 4.7 0 7.3 2.5 7.3 6.9v10.5c0 1.2.3 2.1.8 2.6v.9h-3.7c-.5-.6-.7-1.4-.7-2.3-1.3 1.6-3.8 2.8-6.6 2.8zm2-3c2.4 0 4.4-1.2 5.3-2.8v-3.2c-1.1-.5-2.6-.7-4.4-.7-3.1 0-5.3 1.3-5.3 4.2 0 2 1.5 2.5 4.4 2.5z" fill="#081836" />
      <path d="M37 7h3.6l4.2 13.9L49 7h3.3l4.2 13.9L60.8 7h3.6l-5.6 18h-3.6L50.7 11.2 46.2 25h-3.6L37 7z" fill="#081836" />
      <path d="M66.4 21.6l2.4-2.2c1.7 1.4 3.7 2.3 6 2.3 2.2 0 3.5-.8 3.5-2 0-1.2-.9-1.8-3.6-2.6-3.8-1.1-6.1-2.5-6.1-5.5 0-3.3 2.7-5.4 6.7-5.4 2.6 0 4.9.8 6.7 2.1l-2.1 2.3c-1.6-1.1-3.2-1.7-4.9-1.7-2.1 0-3.2.9-3.2 1.9 0 1.2 1 1.7 3.8 2.5 4.1 1.2 6 2.8 6 5.6 0 3.6-2.8 5.6-7.2 5.6-3 0-5.8-1-7.8-2.9z" fill="#081836" />
      {/* AWS Smile Arrow */}
      <path d="M15.5 35.5c11.5 6.5 26.5 7.5 38.5 2.5.8-.3 1.8.3 1.4 1.1-1.3 2.5-3.8 5.2-6.5 6.4-12.8 5.5-30.8 3.8-43.2-4.5-.7-.5-.2-1.4.6-1.1 2.8 1.4 5.9 2.5 9.2 3.1z" fill="#FF9900" />
      <path d="M57.5 36.5c-1.3-1.6-4.5-2.2-6.5-2.2-1.3 0-1.8.8-1.4 1.8 1.2 2.8 4.2 5.2 6.5 6.2.7.3 1.4-.2 1.4-.9v-4.9z" fill="#FF9900" />
      {/* Partner Network Badge */}
      <rect x="76" y="10" width="76" height="22" rx="4" fill="#007A3D" />
      <text x="114" y="24.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.5">PARTNER</text>
    </svg>
  );
}

// ── Google Cloud Partner Logo ──────────────────────────────────────
export function GoogleCloudPartnerLogo({ className = 'h-8 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 175 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* 4-Color Google Cloud Shape */}
      <path d="M26.5 16.5c-.8-4.2-4.5-7.5-9-7.5-3.8 0-7.1 2.3-8.5 5.7C4 15.3 0 19.4 0 24.5 0 30.3 4.7 35 10.5 35h17c4.7 0 8.5-3.8 8.5-8.5 0-4.3-3.2-7.9-7.5-8.4z" fill="#EA4335" />
      <path d="M26.5 16.5c-.8-4.2-4.5-7.5-9-7.5-2 0-3.8.6-5.3 1.7l6.3 6.3 8-1z" fill="#4285F4" />
      <path d="M9 14.7C7.6 18.1 8 22 10.5 24.5l8-8-9.5-1.8z" fill="#FBBC05" />
      <path d="M10.5 35h17c4.7 0 8.5-3.8 8.5-8.5 0-2.3-1-4.4-2.5-5.9l-11.5 11.5-11.5 2.9z" fill="#34A853" />
      {/* Google Cloud text */}
      <text x="44" y="21" fill="#081836" fontSize="11" fontWeight="700" fontFamily="sans-serif">Google Cloud</text>
      <rect x="44" y="26" width="62" height="15" rx="3" fill="#4285F4" />
      <text x="75" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.6">PARTNER</text>
    </svg>
  );
}

// ── Stripe Verified Partner Logo ──────────────────────────────────
export function StripePartnerLogo({ className = 'h-8 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 150 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Stripe Purple Badge */}
      <rect x="2" y="7" width="144" height="34" rx="8" fill="#635BFF" />
      <path d="M28 26.8c0-1.8 1.4-2.7 3.8-2.9l4.5-.4c.7-.1.9-.3.9-.7 0-.9-1.2-1.3-2.9-1.3-2.1 0-3.9.5-5.1 1.2l-1-3.2c1.4-.8 3.7-1.4 6.5-1.4 4.8 0 7.3 2.1 7.3 6v8.4h-4.3v-1.8c-1.3 1.3-3.2 2-5.1 2-3.1.2-4.6-1.5-4.6-4.1zm9.2-.9v-1.1l-3.8.4c-1.4.1-2 .7-2 1.6 0 .9.8 1.5 2.2 1.5 1.9.1 3.6-1 3.6-2.4z" fill="#FFFFFF" opacity="0" />
      {/* Bold Stripe Wordmark in white */}
      <text x="46" y="29" fill="#FFFFFF" fontSize="17" fontWeight="900" fontStyle="italic" fontFamily="sans-serif" letterSpacing="-0.5">stripe</text>
      <line x1="88" y1="14" x2="88" y2="34" stroke="#8F88FF" strokeWidth="1.5" />
      <text x="96" y="23" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">VERIFIED</text>
      <text x="96" y="32" fill="#D3D0FF" fontSize="7.5" fontWeight="700" fontFamily="sans-serif">PARTNER</text>
    </svg>
  );
}

// ── Microsoft Solutions Partner Logo ──────────────────────────────
export function MicrosoftPartnerLogo({ className = 'h-8 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 160 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Microsoft 4-Squares */}
      <rect x="4" y="11" width="11" height="11" fill="#F25022" />
      <rect x="17" y="11" width="11" height="11" fill="#7FBA00" />
      <rect x="4" y="24" width="11" height="11" fill="#00A4EF" />
      <rect x="17" y="24" width="11" height="11" fill="#FFB900" />
      {/* Text */}
      <text x="36" y="22" fill="#081836" fontSize="11" fontWeight="700" fontFamily="sans-serif">Microsoft</text>
      <text x="36" y="34" fill="#0078D4" fontSize="8.5" fontWeight="800" fontFamily="sans-serif" letterSpacing="0.4">SOLUTIONS PARTNER</text>
    </svg>
  );
}

// ── ISO 27001 Certification Badge ─────────────────────────────────
export function Iso27001Logo({ className = 'h-10 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 130 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Circular Gold Seal Icon */}
      <circle cx="24" cy="24" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <path d="M24 12 L28 19 L36 20 L30 26 L32 34 L24 30 L16 34 L18 26 L12 20 L20 19 Z" fill="#D97706" />
      <circle cx="24" cy="24" r="9" fill="#FFFFFF" />
      <path d="M20 24 L23 27 L28 21" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Typography */}
      <text x="48" y="21" fill="#081836" fontSize="11.5" fontWeight="900" fontFamily="sans-serif">ISO/IEC</text>
      <text x="48" y="33" fill="#D97706" fontSize="11" fontWeight="800" fontFamily="sans-serif">27001:2022</text>
      <text x="48" y="41" fill="#64748B" fontSize="6.5" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">INFOSEC CERTIFIED</text>
    </svg>
  );
}

// ── GDPR / DPA Audited Badge ──────────────────────────────────────
export function GdprAuditLogo({ className = 'h-10 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 130 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* EU Shield Icon */}
      <path d="M24 8 L37 13 C37 25 24 36 24 38 C24 36 11 25 11 13 Z" fill="#003399" stroke="#FFCC00" strokeWidth="1.5" />
      {/* EU Stars circle */}
      <circle cx="24" cy="21" r="1.5" fill="#FFCC00" />
      <circle cx="20" cy="18" r="1.5" fill="#FFCC00" />
      <circle cx="28" cy="18" r="1.5" fill="#FFCC00" />
      <circle cx="20" cy="24" r="1.5" fill="#FFCC00" />
      <circle cx="28" cy="24" r="1.5" fill="#FFCC00" />
      <circle cx="24" cy="26" r="1.5" fill="#FFCC00" />
      {/* Typography */}
      <text x="44" y="21" fill="#003399" fontSize="12" fontWeight="900" fontFamily="sans-serif">GDPR</text>
      <text x="44" y="33" fill="#081836" fontSize="9" fontWeight="800" fontFamily="sans-serif">COMPLIANT</text>
      <text x="44" y="41" fill="#64748B" fontSize="6.5" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">DPA & PRIVACY AUDITED</text>
    </svg>
  );
}

// ── SOC 2 Type II Badge ───────────────────────────────────────────
export function Soc2Type2Logo({ className = 'h-10 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 130 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Blue / Emerald Shield */}
      <path d="M24 8 L37 13 C37 26 24 37 24 38 C24 37 11 26 11 13 Z" fill="#059669" stroke="#10B981" strokeWidth="1.5" />
      <path d="M19 23 L22 26 L29 19" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Typography */}
      <text x="44" y="21" fill="#059669" fontSize="12" fontWeight="900" fontFamily="sans-serif">SOC 2</text>
      <text x="44" y="33" fill="#081836" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">TYPE II</text>
      <text x="44" y="41" fill="#64748B" fontSize="6.5" fontWeight="700" fontFamily="sans-serif" letterSpacing="0.5">AICPA ACCREDITED</text>
    </svg>
  );
}

// ── Marquee Brand Logos: HubSpot, Roomster, BlaBlaCar, Cloudflare ──
export function HubSpotLogo({ className = 'h-6 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 100 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="85" cy="11" r="4.5" fill="#FF7A59" />
      <circle cx="85" cy="11" r="2.5" fill="#FFFFFF" />
      <line x1="85" y1="15.5" x2="85" y2="22" stroke="#FF7A59" strokeWidth="2.5" strokeLinecap="round" />
      <text x="4" y="21" fill="#33475B" fontSize="15" fontWeight="800" fontFamily="sans-serif" letterSpacing="-0.3">HubSpot</text>
    </svg>
  );
}

export function BlaBlaCarLogo({ className = 'h-6 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 110 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="10" cy="15" r="7" fill="#00AFED" />
      <circle cx="21" cy="15" r="7" fill="#00D49C" />
      <text x="33" y="21" fill="#003852" fontSize="13" fontWeight="900" fontFamily="sans-serif" letterSpacing="-0.2">BlaBlaCar</text>
    </svg>
  );
}

export function RoomsterLogo({ className = 'h-6 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 100 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="6" width="18" height="18" rx="4" fill="#00B27A" />
      <path d="M7 17 L11 11 L15 17 Z" fill="#FFFFFF" />
      <text x="26" y="20" fill="#1C1C1C" fontSize="14" fontWeight="800" fontFamily="sans-serif">Roomster</text>
    </svg>
  );
}

export function CloudflareLogo({ className = 'h-6 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 110 30" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 19c1.6 0 3-1.3 3-3 0-1.5-1.1-2.7-2.6-2.9C19 10 16.3 8 13.1 8c-2.8 0-5.1 1.6-6.1 4C3 12.3 0 15.2 0 18.7c0 3.7 3 6.7 6.7 6.7h12c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.2-3.9-4.5.3-.6.5-1.2.5-1.9 0-.2 0-.3-.1-.5H19z" fill="#F38020" />
      <text x="28" y="20" fill="#404040" fontSize="13" fontWeight="800" fontFamily="sans-serif">CLOUDFLARE</text>
    </svg>
  );
}

// ── Clutch Official Badge ─────────────────────────────────────────
export function ClutchBadge({ className = 'h-12 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 140 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="136" height="40" rx="8" fill="#1A2D42" stroke="#2C4460" strokeWidth="1.5" />
      <circle cx="22" cy="24" r="12" fill="#E45138" />
      <text x="22" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="sans-serif">C</text>
      <text x="40" y="20" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">TOP DEVELOPER</text>
      <div className="flex">
        {/* Stars in gold */}
        <text x="40" y="32" fill="#FF5A36" fontSize="10">★★★★★</text>
        <text x="86" y="32" fill="#94A3B8" fontSize="8" fontWeight="700" fontFamily="sans-serif">4.9 RATING</text>
      </div>
    </svg>
  );
}

// ── GoodFirms Official Badge ──────────────────────────────────────
export function GoodFirmsBadge({ className = 'h-12 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 140 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="136" height="40" rx="8" fill="#132B45" stroke="#1D3E63" strokeWidth="1.5" />
      <rect x="10" y="12" width="24" height="24" rx="4" fill="#00B2A9" />
      <text x="22" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="sans-serif">GF</text>
      <text x="40" y="20" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">TOP SOFTWARE CO.</text>
      <text x="40" y="32" fill="#00B2A9" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">GOODFIRMS VERIFIED</text>
    </svg>
  );
}

// ── Upwork Top Rated Plus Badge ───────────────────────────────────
export function UpworkBadge({ className = 'h-12 w-auto' }: LogoProps) {
  return (
    <svg viewBox="0 0 140 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="136" height="40" rx="8" fill="#0F2E23" stroke="#1B4D3B" strokeWidth="1.5" />
      <circle cx="22" cy="24" r="12" fill="#14A800" />
      <text x="22" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900" fontFamily="sans-serif">Up</text>
      <text x="40" y="20" fill="#FFFFFF" fontSize="9.5" fontWeight="900" fontFamily="sans-serif">TOP RATED PLUS</text>
      <text x="40" y="32" fill="#14A800" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">100% JOB SUCCESS</text>
    </svg>
  );
}
