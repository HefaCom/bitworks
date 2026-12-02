import React from 'react';

interface BadgeProps {
  className?: string;
}

/**
 * Clean, verifiable Engineering Stack & Security Practice badges.
 * All unverified vendor partner tiers, ISO/SOC2/GDPR certification seals,
 * and unbacked client logos have been removed per BW-001.
 */

export function StackBadge({
  label,
  sub,
  accentColor = '#0047AB',
  className = 'h-9 w-auto',
}: BadgeProps & { label: string; sub?: string; accentColor?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 ${className}`}
    >
      <span
        className="w-2 h-2 rounded-full shrink-0"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
      <span className="text-xs font-extrabold tracking-tight whitespace-nowrap">{label}</span>
      {sub && (
        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 whitespace-nowrap">
          {sub}
        </span>
      )}
    </div>
  );
}

export function NextJsStackLogo({ className = '' }: BadgeProps) {
  return <StackBadge label="Next.js & React" sub="TypeScript" accentColor="#081836" className={className} />;
}

export function DarajaStackLogo({ className = '' }: BadgeProps) {
  return <StackBadge label="Safaricom Daraja" sub="STK · C2B · B2C" accentColor="#008037" className={className} />;
}

export function KoboOdkStackLogo({ className = '' }: BadgeProps) {
  return <StackBadge label="Kobo & ODK" sub="NGO M&E Pipelines" accentColor="#0284C7" className={className} />;
}

export function PythonLaravelStackLogo({ className = '' }: BadgeProps) {
  return <StackBadge label="Python & Laravel" sub="API Backends" accentColor="#E5A83B" className={className} />;
}

export function SecurityTlsBadge({ className = '' }: BadgeProps) {
  return <StackBadge label="TLS 1.3 & AES-256" sub="Transport & Storage" accentColor="#059669" className={className} />;
}

export function ClientIpBadge({ className = '' }: BadgeProps) {
  return <StackBadge label="100% Client IP" sub="Direct Git Handover" accentColor="#0047AB" className={className} />;
}

export function OdpcAwareBadge({ className = '' }: BadgeProps) {
  return <StackBadge label="Kenya ODPC Aware" sub="Privacy By Design" accentColor="#0F766E" className={className} />;
}

export function MutualNdaBadge({ className = '' }: BadgeProps) {
  return <StackBadge label="Mutual NDA" sub="Confidential Scope" accentColor="#4338CA" className={className} />;
}
