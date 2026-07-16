import { D1Database, R2Bucket } from '@cloudflare/workers-types';

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    ASSETS_BUCKET: R2Bucket;
  }
}

// Extend Next.js request definitions if needed
declare module 'next/server' {
  interface NextRequest {
    env: CloudflareEnv;
  }
}
