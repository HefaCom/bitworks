// lib/site-url.ts
import { BUSINESS_INFO } from './business-info';

export const PRODUCTION_SITE_URL = BUSINESS_INFO.website; // 'https://www.bitworkske.com'

const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '::1', '[::1]', '0.0.0.0']);

export function isLocalHostname(hostname: string): boolean {
  const clean = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  return LOCAL_HOSTNAMES.has(clean) || clean.endsWith('.local');
}

function getEnvConfiguredHosts(): string[] {
  const candidates = [
    process.env.SITE_URL,
    process.env.APP_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
  ];

  const hosts: string[] = [];
  for (const raw of candidates) {
    if (!raw) continue;
    try {
      const url = new URL(raw.includes('://') ? raw : `https://${raw}`);
      if (!isLocalHostname(url.hostname)) {
        hosts.push(url.hostname.toLowerCase());
      }
    } catch {
      // Ignore malformed env values
    }
  }
  return hosts;
}

export function isAllowedHostname(hostname: string, allowLocal: boolean): boolean {
  const h = hostname.trim().toLowerCase();
  if (!h) return false;

  if (isLocalHostname(h)) {
    return allowLocal;
  }

  if (
    h === 'bitworkske.com' ||
    h.endsWith('.bitworkske.com') ||
    h.endsWith('.vercel.app') ||
    h.endsWith('.pages.dev') ||
    h.endsWith('.workers.dev')
  ) {
    return true;
  }

  return getEnvConfiguredHosts().includes(h);
}

function normalizeCandidateOrigin(raw: string | null | undefined, allowLocal: boolean): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = trimmed.includes('://')
      ? trimmed
      : `${isLocalHostname(trimmed.split(':')[0]) ? 'http' : 'https'}://${trimmed}`;
    const parsed = new URL(withProtocol);

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }

    if (!isAllowedHostname(parsed.hostname, allowLocal)) {
      return null;
    }

    if (!isLocalHostname(parsed.hostname)) {
      return `https://${parsed.host}`;
    }

    return parsed.origin;
  } catch {
    return null;
  }
}

function extractCandidatesFromHeaders(
  headerList?: Headers | null,
  clientOriginHint?: string,
  requestUrl?: string
): string[] {
  const candidates: string[] = [];

  if (requestUrl) {
    try {
      candidates.push(new URL(requestUrl).origin);
    } catch {
      // Ignore invalid request URL
    }
  }

  if (headerList) {
    const origin = headerList.get('origin');
    if (origin) candidates.push(origin);

    const forwardedHost = headerList.get('x-forwarded-host')?.split(',')[0]?.trim();
    const forwardedProto = headerList.get('x-forwarded-proto')?.split(',')[0]?.trim();
    if (forwardedHost) {
      const proto = forwardedProto || (isLocalHostname(forwardedHost.split(':')[0]) ? 'http' : 'https');
      candidates.push(`${proto}://${forwardedHost}`);
    }

    const referer = headerList.get('referer');
    if (referer) {
      try {
        candidates.push(new URL(referer).origin);
      } catch {
        // Ignore invalid referer
      }
    }

    const host = headerList.get('host')?.split(',')[0]?.trim();
    if (host) {
      const proto = forwardedProto || (isLocalHostname(host.split(':')[0]) ? 'http' : 'https');
      candidates.push(`${proto}://${host}`);
    }
  }

  if (clientOriginHint) {
    candidates.push(clientOriginHint);
  }

  return candidates;
}

/**
 * Returns the configured production site URL from environment variables,
 * explicitly rejecting any localhost/loopback value so production emails
 * and callbacks never default to localhost.
 */
export function getConfiguredSiteUrl(): string {
  const envCandidates = [
    process.env.SITE_URL,
    process.env.APP_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
  ];

  for (const candidate of envCandidates) {
    const normalized = normalizeCandidateOrigin(candidate, false);
    if (normalized) return normalized;
  }

  return PRODUCTION_SITE_URL;
}

/**
 * Resolves the canonical origin for the current request, guaranteeing that
 * production requests never fall back to localhost even if NEXT_PUBLIC_SITE_URL
 * is misconfigured to localhost.
 */
export function resolveSiteUrlFromHeaders(
  headerList?: Headers | null,
  clientOriginHint?: string,
  requestUrl?: string
): string {
  const isHostedRuntime =
    process.env.NODE_ENV === 'production' ||
    Boolean(process.env.VERCEL) ||
    Boolean(process.env.CF_PAGES);
  const allowLocal = !isHostedRuntime;
  const headerCandidates = extractCandidatesFromHeaders(headerList, clientOriginHint, requestUrl);

  // 1. Prefer any valid non-local allowed origin from the incoming request
  for (const candidate of headerCandidates) {
    const normalized = normalizeCandidateOrigin(candidate, false);
    if (normalized) return normalized;
  }

  // 2. Allow localhost only when running in local development (non-production)
  if (allowLocal) {
    for (const candidate of headerCandidates) {
      const normalized = normalizeCandidateOrigin(candidate, true);
      if (normalized) return normalized;
    }
  }

  // 3. Fall back to non-local env var or canonical production domain
  return getConfiguredSiteUrl();
}

/**
 * Resolves a product resource path or URL into a clean absolute URL suitable
 * for emails and browser downloads.
 */
export function resolveAbsoluteUrl(pathOrUrl: string, baseUrl?: string): string {
  const trimmed = (pathOrUrl || '').trim();
  if (!trimmed || trimmed === '#') return '';

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  const resolvedBase = baseUrl || getConfiguredSiteUrl();
  try {
    return new URL(trimmed.startsWith('/') ? trimmed : `/${trimmed}`, resolvedBase).toString();
  } catch {
    return '';
  }
}

