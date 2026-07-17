// app/api/admin/products/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

// GET product(s)
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const slug = url.searchParams.get('slug');

    if (id) {
      const res = await runQuery('SELECT * FROM products WHERE id = ?', [id]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    if (slug) {
      const res = await runQuery('SELECT * FROM products WHERE slug = ?', [slug]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    const res = await runQuery('SELECT * FROM products ORDER BY id DESC');
    return NextResponse.json({ success: true, data: res.results });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create new product
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, price, description, short_description, meta_title, meta_description, images, file_url, category } = body;

    if (!name || !slug || price === undefined) {
      return NextResponse.json({ success: false, error: 'Name, slug, and price are required' }, { status: 400 });
    }

    const created_at = new Date().toISOString();

    const res = await runQuery(`
      INSERT INTO products (name, slug, price, description, short_description, meta_title, meta_description, images, file_url, category, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [name, slug, Number(price), description || '', short_description || '', meta_title || '', meta_description || '', images || '', file_url || '', category || 'Other', created_at]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to create product' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Product created successfully' }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update existing product
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, slug, price, description, short_description, meta_title, meta_description, images, file_url, category } = body;

    if (!id || !name || !slug || price === undefined) {
      return NextResponse.json({ success: false, error: 'ID, name, slug, and price are required' }, { status: 400 });
    }

    const res = await runQuery(`
      UPDATE products 
      SET name = ?, slug = ?, price = ?, description = ?, short_description = ?, meta_title = ?, meta_description = ?, images = ?, file_url = ?, category = ?
      WHERE id = ?
    `, [name, slug, Number(price), description || '', short_description || '', meta_title || '', meta_description || '', images || '', file_url || '', category || '', id]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to update product' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Product updated successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE product
export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    const res = await runQuery('DELETE FROM products WHERE id = ?', [id]);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to delete product' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
