// app/api/admin/blog/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

// GET all or single post
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const slug = url.searchParams.get('slug');
    const status = url.searchParams.get('status');

    if (id) {
      const res = await runQuery('SELECT * FROM posts WHERE id = ? OR slug = ?', [id, id]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    if (slug) {
      const res = await runQuery('SELECT * FROM posts WHERE slug = ? OR id = ?', [slug, slug]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    let query = 'SELECT * FROM posts';
    const params: any[] = [];

    if (status && status !== 'all') {
      query += ' WHERE status = ?';
      params.push(status);
    }
    query += ' ORDER BY id DESC';

    const res = await runQuery(query, params);
    return NextResponse.json({ success: true, data: res.results });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create new post
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      slug: customSlug,
      excerpt,
      content,
      author_name,
      date,
      read_time,
      category,
      image,
      featured,
      status,
      tags,
      meta_title,
      meta_description
    } = body;

    if (!title || !content) {
      return NextResponse.json({ success: false, error: 'Title and content are required' }, { status: 400 });
    }

    const slug = customSlug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const created_at = new Date().toISOString();
    const isFeatured = featured ? 1 : 0;
    const postStatus = status || 'published';
    const formattedTags = Array.isArray(tags) ? tags.join(', ') : (tags || '');

    const res = await runQuery(`
      INSERT INTO posts (
        title, slug, excerpt, content, author_name, date, read_time,
        category, image, featured, status, tags, meta_title, meta_description, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      title,
      slug,
      excerpt || '',
      content,
      author_name || 'Hezron Okoko',
      date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      read_time || '5 min read',
      category || 'Engineering',
      image || 'https://placehold.co/800x450.png',
      isFeatured,
      postStatus,
      formattedTags,
      meta_title || title,
      meta_description || excerpt || '',
      created_at
    ]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to create post' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Post created successfully', slug }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update existing post
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      title,
      slug,
      excerpt,
      content,
      author_name,
      date,
      read_time,
      category,
      image,
      featured,
      status,
      tags,
      meta_title,
      meta_description
    } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    // Quick status toggle support
    if (status && Object.keys(body).length <= 3) {
      const res = await runQuery('UPDATE posts SET status = ? WHERE id = ?', [status, id]);
      return NextResponse.json({ success: res.success, message: 'Status updated' });
    }

    if (!title || !content) {
      return NextResponse.json({ success: false, error: 'Title and content are required' }, { status: 400 });
    }

    const isFeatured = featured ? 1 : 0;
    const formattedTags = Array.isArray(tags) ? tags.join(', ') : (tags || '');

    const res = await runQuery(`
      UPDATE posts 
      SET title = ?, slug = ?, excerpt = ?, content = ?, author_name = ?, date = ?,
          read_time = ?, category = ?, image = ?, featured = ?, status = ?, tags = ?,
          meta_title = ?, meta_description = ?
      WHERE id = ?
    `, [
      title,
      slug,
      excerpt || '',
      content,
      author_name || 'Hezron Okoko',
      date || '',
      read_time || '',
      category || '',
      image || '',
      isFeatured,
      status || 'published',
      formattedTags,
      meta_title || title,
      meta_description || excerpt || '',
      id
    ]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to update post' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Post updated successfully' });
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
