// app/api/products/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { normalizeProductRecord } from '@/lib/products-catalog';

export const revalidate = 3600; // ISR cache for 1 hour

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const slug = url.searchParams.get('slug');

    if (id) {
      const res = await runQuery('SELECT * FROM products WHERE id = ?', [id]);
      const item = res.results[0] as any;
      if (item && item.status !== 'draft') {
        return NextResponse.json({ success: true, data: normalizeProductRecord(item) });
      }
      return NextResponse.json({ success: true, data: null });
    }

    if (slug) {
      const res = await runQuery('SELECT * FROM products WHERE slug = ?', [slug]);
      const item = res.results[0] as any;
      if (item && item.status !== 'draft') {
        return NextResponse.json({ success: true, data: normalizeProductRecord(item) });
      }
      return NextResponse.json({ success: true, data: null });
    }

    const res = await runQuery<any>('SELECT * FROM products ORDER BY id DESC');
    const filtered = (res.results || [])
      .filter((p: any) => p.status !== 'draft')
      .map((p: any) => normalizeProductRecord(p));
    return NextResponse.json({ success: true, data: filtered });
  } catch (err: any) {
    console.error('Public products GET error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
