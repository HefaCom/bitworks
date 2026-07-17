// app/api/admin/blog/view/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

export async function POST(request: Request) {
  try {
    const { slug } = await request.json();
    if (!slug) {
      return NextResponse.json({ success: false, error: 'Slug is required' }, { status: 400 });
    }
    
    // Increment local SQLite count
    await runQuery('UPDATE posts SET views = views + 1 WHERE slug = ?', [slug]);
    
    // Fetch updated count
    const res = await runQuery('SELECT views FROM posts WHERE slug = ?', [slug]);
    const updatedPost = res.results[0] as any;
    
    return NextResponse.json({ success: true, views: updatedPost?.views || 0 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
