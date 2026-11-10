// app/api/admin/comments/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

const isCloudflareBinding = typeof process !== 'undefined' && process.env.DB !== undefined;
const BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || (!isCloudflareBinding ? 'https://bitworks-backend.haoswipe.workers.dev' : '')).replace(/\/$/, '');
const SECRET_KEY = process.env.PAYSTACK_SECRET_KEY || '';

// Forward/proxy helper to remote worker
async function forwardToWorker(request: Request, path: string, method: string) {
  const url = `${BACKEND_URL}${path}`;
  const headers = new Headers();
  
  if (SECRET_KEY) {
    headers.set('Authorization', `Bearer ${SECRET_KEY}`);
  }
  
  const options: RequestInit = {
    method,
    headers
  };
  
  if (method !== 'GET' && method !== 'HEAD') {
    const bodyText = await request.text();
    options.body = bodyText;
    headers.set('Content-Type', 'application/json');
  }

  try {
    const response = await fetch(url, options);
    const data = await response.json();
    if (!response.ok && method === 'GET') {
      throw new Error(`Worker returned ${response.status}`);
    }
    return NextResponse.json(data, { status: response.status });
  } catch (err: any) {
    return null; // Caller will fall back to local DB query
  }
}

// GET comments
export async function GET(request: Request) {
  const url = new URL(request.url);
  const searchParams = url.search;
  
  if (BACKEND_URL) {
    const forwarded = await forwardToWorker(request, `/api/comments${searchParams}`, 'GET');
    if (forwarded) return forwarded;
  }
  
  // Local SQLite / JSON Fallback
  try {
    const postId = url.searchParams.get('post_id');
    const slug = url.searchParams.get('slug');
    const status = url.searchParams.get('status');
    
    let query = 'SELECT c.*, p.title as post_title, p.slug as post_slug FROM comments c LEFT JOIN posts p ON (c.post_id = p.id OR c.post_id = p.slug)';
    const params: any[] = [];
    const conditions: string[] = [];
    
    if (postId && slug) {
      conditions.push('(c.post_id = ? OR c.post_id = ? OR p.slug = ?)');
      params.push(postId, slug, slug);
    } else if (postId) {
      conditions.push('(c.post_id = ? OR p.slug = ?)');
      params.push(postId, postId);
    } else if (slug) {
      conditions.push('(c.post_id = ? OR p.slug = ?)');
      params.push(slug, slug);
    }

    if (status) {
      conditions.push('c.status = ?');
      params.push(status);
    }
    
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    
    query += ' ORDER BY c.id DESC';
    
    const res = await runQuery(query, params);
    return NextResponse.json({ success: true, data: res.results });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create comment
export async function POST(request: Request) {
  let body: any = null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request body' }, { status: 400 });
  }

  if (BACKEND_URL) {
    try {
      const response = await fetch(`${BACKEND_URL}/api/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (response.ok || response.status < 500) {
        const data = await response.json();
        return NextResponse.json(data, { status: response.status });
      }
    } catch {
      // Fallback to local DB
    }
  }
  
  // Local SQLite / JSON Fallback
  try {
    const { post_id, author_name, author_email, content, parent_id } = body;
    if (!post_id || !author_name || !author_email || !content) {
      return NextResponse.json({ success: false, error: 'All fields are required' }, { status: 400 });
    }

    let finalPostId = post_id;
    if (isNaN(Number(post_id))) {
      const pRes = await runQuery<any>('SELECT id FROM posts WHERE slug = ?', [post_id]);
      if (pRes.results && pRes.results[0]) {
        finalPostId = pRes.results[0].id;
      }
    }
    
    const created_at = new Date().toISOString();
    const res = await runQuery(`
      INSERT INTO comments (post_id, author_name, author_email, content, status, parent_id, created_at)
      VALUES (?, ?, ?, ?, 'pending', ?, ?)
    `, [finalPostId, author_name, author_email, content, parent_id || null, created_at]);
    
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to submit comment' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, message: 'Comment submitted and awaiting approval.' }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT moderate comment
export async function PUT(request: Request) {
  if (BACKEND_URL && SECRET_KEY) {
    const forwarded = await forwardToWorker(request, '/api/comments', 'PUT');
    if (forwarded) return forwarded;
  }
  
  // Local SQLite Fallback
  try {
    const { id, status } = await request.json();
    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'ID and status are required' }, { status: 400 });
    }
    
    const res = await runQuery('UPDATE comments SET status = ? WHERE id = ?', [status, id]);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to moderate comment' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, message: 'Comment moderated successfully.' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE comment
export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const searchParams = url.search;
  
  if (BACKEND_URL && SECRET_KEY) {
    const forwarded = await forwardToWorker(request, `/api/comments${searchParams}`, 'DELETE');
    if (forwarded) return forwarded;
  }
  
  // Local SQLite Fallback
  try {
    const id = url.searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }
    
    const res = await runQuery('DELETE FROM comments WHERE id = ?', [id]);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to delete comment' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true, message: 'Comment deleted successfully.' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
