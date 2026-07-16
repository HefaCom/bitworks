// lib/api-client.ts

// Base backend URL for Cloudflare Worker. Falls back to Next.js local API route for local testing.
const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || '';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  url?: string;
  [key: string]: any;
}

export async function fetchFromApi<T>(path: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  // If no external Worker URL is set, we point to the local Next.js API routes we created earlier.
  // This guarantees out-of-the-box local development compatibility!
  const prefix = API_BASE_URL ? API_BASE_URL : '';
  const url = `${prefix}${path}`;

  try {
    const headers = new Headers(options.headers || {});
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    const data = await response.json();
    return data as ApiResponse<T>;
  } catch (err: any) {
    console.error(`API Call failed to: ${url}`, err);
    return {
      success: false,
      error: err.message || 'Network communication error.'
    };
  }
}
