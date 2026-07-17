// app/api/admin/blog/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

// GET all posts
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const slug = url.searchParams.get('slug');

    if (id) {
      const res = await runQuery('SELECT * FROM posts WHERE id = ?', [id]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    if (slug) {
      const res = await runQuery('SELECT * FROM posts WHERE slug = ?', [slug]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    const res = await runQuery('SELECT * FROM posts ORDER BY id DESC');
    return NextResponse.json({ success: true, data: res.results });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create new post
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, excerpt, content, author_name, date, read_time, category, image, featured } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ success: false, error: 'Title, slug, and content are required' }, { status: 400 });
    }

    const created_at = new Date().toISOString();
    const isFeatured = featured ? 1 : 0;

    const res = await runQuery(`
      INSERT INTO posts (title, slug, excerpt, content, author_name, date, read_time, category, image, featured, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [title, slug, excerpt || '', content, author_name || 'Admin', date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), read_time || '5 min read', category || 'Insights', image || 'https://placehold.co/400x250.png', isFeatured, created_at]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to create post' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Post created successfully' }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update existing post
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, title, slug, excerpt, content, author_name, date, read_time, category, image, featured } = body;

    if (!id || !title || !slug || !content) {
      return NextResponse.json({ success: false, error: 'ID, title, slug, and content are required' }, { status: 400 });
    }

    const isFeatured = featured ? 1 : 0;

    const res = await runQuery(`
      UPDATE posts 
      SET title = ?, slug = ?, excerpt = ?, content = ?, author_name = ?, date = ?, read_time = ?, category = ?, image = ?, featured = ?
      WHERE id = ?
    `, [title, slug, excerpt || '', content, author_name || 'Admin', date || '', read_time || '', category || '', image || '', isFeatured, id]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to update post' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Post updated successfully' }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE post
export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    const res = await runQuery('DELETE FROM posts WHERE id = ?', [id]);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to delete post' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Post deleted successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
