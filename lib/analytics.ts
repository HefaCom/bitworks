'use client';

export type SegmentType = 'ke_sme' | 'us_uk' | 'ngo_me' | 'developer';

export type BitWorksEventName =
  | 'generate_lead'
  | 'quote_estimator_step'
  | 'quote_estimator_complete'
  | 'book_call_click'
  | 'schedule_confirmed'
  | 'whatsapp_click'
  | 'tel_click'
  | 'email_click'
  | 'portfolio_engagement'
  | 'lead_magnet_submit'
  | 'tool_calculation'
  | 'capability_pack_download';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: BitWorksEventName,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window === 'undefined') return;
  try {
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== undefined)
    );
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, cleanParams);
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...cleanParams });
    }
  } catch {
    // Non-blocking telemetry
  }
}

export function captureAttributionParams(): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  source_page?: string;
} {
  if (typeof window === 'undefined') return {};
  try {
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get('utm_source') || undefined,
      utm_medium: params.get('utm_medium') || undefined,
      utm_campaign: params.get('utm_campaign') || undefined,
      source_page: window.location.pathname || undefined,
    };
  } catch {
    return {};
  }
}
