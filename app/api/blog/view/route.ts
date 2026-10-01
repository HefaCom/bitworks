// app/api/blog/view/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || '';

export async function POST(request: Request) {
  try {
    const { slug } = await request.json();
    if (!slug) {
      return NextResponse.json({ success: false, error: 'Slug is required' }, { status: 400 });
    }

    if (BACKEND_URL) {
      try {
        const res = await fetch(`${BACKEND_URL}/api/blog/view`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug }),
        });
        if (res.ok) {
          const data = await res.json();
          return NextResponse.json(data);
        }
      } catch (e) {
        // Fallback to local DB query
      }
    }

    // Increment in DB
    await runQuery('UPDATE posts SET views = COALESCE(views, 0) + 1 WHERE slug = ?', [slug]);
    const postRes = await runQuery<any>('SELECT views FROM posts WHERE slug = ?', [slug]);
    const views = postRes.results?.[0]?.views || 1;

    return NextResponse.json({ success: true, views });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
