// lib/api-client.ts
import { auth } from '@/lib/firebase';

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
  const primaryUrl = `${prefix}${path}`;

  // Remap path from Hono style (/api/...) to Next.js route (/api/admin/...) for local fallback
  let fallbackUrl = path;
  if (path.startsWith('/api/') && !path.startsWith('/api/admin/')) {
    fallbackUrl = path.replace('/api/', '/api/admin/');
  }

  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  // Attach Firebase authentication token if signed in on client
  if (typeof window !== 'undefined' && auth?.currentUser && !headers.has('Authorization')) {
    try {
      const token = await auth.currentUser.getIdToken();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
    } catch {
      // Ignore token fetch failure for unauthenticated or public requests
    }
  }

  const targetUrl = API_BASE_URL ? primaryUrl : fallbackUrl;

  try {
    try {
      const response = await fetch(targetUrl, {
        ...options,
        headers
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      return data as ApiResponse<T>;
    } catch (err: any) {
      // If primary fetch failed (e.g. connection refused) and we had a remote base URL set,
      // fallback to the local Next.js API route
      if (API_BASE_URL) {
        console.warn(`Primary API call to ${targetUrl} failed. Falling back to local route: ${fallbackUrl}`, err);
        const response = await fetch(fallbackUrl, {
          ...options,
          headers
        });

        if (!response.ok) {
          throw new Error(`HTTP error on local fallback! Status: ${response.status}`);
        }

        const data = await response.json();
        return data as ApiResponse<T>;
      }
      throw err;
    }
  } catch (err: any) {
    console.error(`API Call failed completely for: ${path}`, err);
    return {
      success: false,
      error: err.message || 'Network communication error.'
    };
  }
}
