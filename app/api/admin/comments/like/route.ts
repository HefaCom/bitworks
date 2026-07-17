// app/api/admin/comments/like/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || '';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    if (BACKEND_URL) {
      const response = await fetch(`${BACKEND_URL}/api/comments/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    }

    // Local SQLite fallback
    await runQuery('UPDATE comments SET likes = likes + 1 WHERE id = ?', [id]);
    const res = await runQuery('SELECT likes FROM comments WHERE id = ?', [id]);
    const comment = res.results[0] as any;

    return NextResponse.json({ success: true, likes: comment?.likes || 0 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
