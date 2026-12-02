export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  currency?: string;
  segment?: 'ke_sme' | 'us_uk' | 'ngo_me';
  timeline?: string;
  message: string;
  source_page?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  website_url?: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  error?: string;
}

export const DEFAULT_CONTACT_ERROR =
  'Something went wrong. Please email us directly at hello@bitworkske.com.';

/** Submits a lead inquiry to /api/contact and surfaces any server validation or rate-limit message. */
export async function submitContactInquiry(payload: ContactPayload): Promise<ContactSubmitResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.success !== false) {
      return { ok: true };
    }
    return {
      ok: false,
      error: data?.error || DEFAULT_CONTACT_ERROR,
    };
  } catch {
    return {
      ok: false,
      error: DEFAULT_CONTACT_ERROR,
    };
  }
}
