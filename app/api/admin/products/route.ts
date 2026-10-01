// app/api/admin/products/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

// GET product(s)
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const slug = url.searchParams.get('slug');
    const status = url.searchParams.get('status');

    if (id) {
      const res = await runQuery('SELECT * FROM products WHERE id = ? OR slug = ?', [id, id]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    if (slug) {
      const res = await runQuery('SELECT * FROM products WHERE slug = ? OR id = ?', [slug, slug]);
      return NextResponse.json({ success: true, data: res.results[0] || null });
    }

    let query = 'SELECT * FROM products';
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

// POST create new product
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      slug: customSlug,
      price,
      description,
      short_description,
      meta_title,
      meta_description,
      images,
      file_url,
      category,
      status,
      featured
    } = body;

    if (!name || price === undefined) {
      return NextResponse.json({ success: false, error: 'Name and price are required' }, { status: 400 });
    }

    const slug = customSlug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const created_at = new Date().toISOString();
    const itemStatus = status || 'published';
    const isFeatured = featured ? 1 : 0;

    const res = await runQuery(`
      INSERT INTO products (
        name, slug, price, description, short_description, meta_title,
        meta_description, images, file_url, category, status, featured,
        deliverables, tech_stack, file_structure, faqs, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      name,
      slug,
      Number(price),
      description || '',
      short_description || '',
      meta_title || name,
      meta_description || short_description || '',
      typeof images === 'string' ? images : JSON.stringify(images || []),
      file_url || '',
      category || 'Developer Kits',
      itemStatus,
      isFeatured,
      typeof body.deliverables === 'string' ? body.deliverables : JSON.stringify(body.deliverables || []),
      typeof body.tech_stack === 'string' ? body.tech_stack : JSON.stringify(body.tech_stack || {}),
      body.file_structure || '',
      typeof body.faqs === 'string' ? body.faqs : JSON.stringify(body.faqs || []),
      created_at
    ]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to create product' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Product created successfully', slug }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update existing product
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      name,
      slug,
      price,
      description,
      short_description,
      meta_title,
      meta_description,
      images,
      file_url,
      category,
      status,
      featured,
      deliverables,
      tech_stack,
      file_structure,
      faqs
    } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    // Quick status toggle support
    if (status && Object.keys(body).length <= 3) {
      const res = await runQuery('UPDATE products SET status = ? WHERE id = ?', [status, id]);
      return NextResponse.json({ success: res.success, message: 'Status updated' });
    }

    if (!name || price === undefined) {
      return NextResponse.json({ success: false, error: 'Name and price are required' }, { status: 400 });
    }

    const isFeatured = featured ? 1 : 0;

    const res = await runQuery(`
      UPDATE products 
      SET name = ?, slug = ?, price = ?, description = ?, short_description = ?,
          meta_title = ?, meta_description = ?, images = ?, file_url = ?,
          category = ?, status = ?, featured = ?,
          deliverables = ?, tech_stack = ?, file_structure = ?, faqs = ?
      WHERE id = ?
    `, [
      name,
      slug,
      Number(price),
      description || '',
      short_description || '',
      meta_title || name,
      meta_description || short_description || '',
      typeof images === 'string' ? images : JSON.stringify(images || []),
      file_url || '',
      category || '',
      status || 'published',
      isFeatured,
      typeof deliverables === 'string' ? deliverables : JSON.stringify(deliverables || []),
      typeof tech_stack === 'string' ? tech_stack : JSON.stringify(tech_stack || {}),
      file_structure || '',
      typeof faqs === 'string' ? faqs : JSON.stringify(faqs || []),
      id
    ]);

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
