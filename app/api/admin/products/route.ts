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

const EXTENDED_PRODUCT_COLUMNS = [
  'deliverables TEXT',
  'tech_stack TEXT',
  'file_structure TEXT',
  'faqs TEXT',
] as const;

let extendedColumnsEnsured = false;

async function ensureProductExtendedColumns(): Promise<void> {
  if (extendedColumnsEnsured) return;
  for (const colDef of EXTENDED_PRODUCT_COLUMNS) {
    try {
      await runQuery(`ALTER TABLE products ADD COLUMN ${colDef}`);
    } catch {
      // Column already exists or storage doesn't require DDL
    }
  }
  extendedColumnsEnsured = true;
}

function serializeJsonValue(val: unknown, fallback: string): string {
  if (val === undefined || val === null) return fallback;
  return typeof val === 'string' ? val : JSON.stringify(val);
}

function isMissingColumnError(error?: string): boolean {
  return Boolean(error && /no such column|has no column named/i.test(error));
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
      featured,
    } = body;

    if (!name || price === undefined || price === null || Number.isNaN(Number(price))) {
      return NextResponse.json({ success: false, error: 'Name and valid price are required' }, { status: 400 });
    }

    const slug = customSlug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const created_at = new Date().toISOString();
    const itemStatus = status || 'published';
    const isFeatured = featured ? 1 : 0;

    const coreColumns = [
      'name',
      'slug',
      'price',
      'description',
      'short_description',
      'meta_title',
      'meta_description',
      'images',
      'file_url',
      'category',
      'status',
      'featured',
      'created_at',
    ];
    const coreValues: any[] = [
      name,
      slug,
      Number(price),
      description || '',
      short_description || '',
      meta_title || name,
      meta_description || short_description || '',
      serializeJsonValue(images, '[]'),
      file_url || '',
      category || 'Developer Kits',
      itemStatus,
      isFeatured,
      created_at,
    ];

    const hasExtendedInput =
      body.deliverables !== undefined ||
      body.tech_stack !== undefined ||
      body.file_structure !== undefined ||
      body.faqs !== undefined;

    if (hasExtendedInput) {
      await ensureProductExtendedColumns();
    }

    const insertWithColumns = async (cols: string[], vals: any[]) => {
      const placeholders = cols.map(() => '?').join(', ');
      return runQuery(
        `INSERT INTO products (${cols.join(', ')}) VALUES (${placeholders})`,
        vals
      );
    };

    let res = hasExtendedInput
      ? await insertWithColumns(
          [...coreColumns, 'deliverables', 'tech_stack', 'file_structure', 'faqs'],
          [
            ...coreValues,
            serializeJsonValue(body.deliverables, '[]'),
            serializeJsonValue(body.tech_stack, '{}'),
            body.file_structure || '',
            serializeJsonValue(body.faqs, '[]'),
          ]
        )
      : await insertWithColumns(coreColumns, coreValues);

    if (!res.success && hasExtendedInput && isMissingColumnError(res.error)) {
      res = await insertWithColumns(coreColumns, coreValues);
    }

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
      faqs,
    } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    // Quick status toggle support
    if (status && Object.keys(body).length <= 3) {
      const res = await runQuery('UPDATE products SET status = ? WHERE id = ?', [status, id]);
      if (!res.success) {
        return NextResponse.json({ success: false, error: res.error || 'Failed to update product status' }, { status: 500 });
      }
      return NextResponse.json({ success: true, message: 'Status updated' });
    }

    if (!name || price === undefined || price === null || Number.isNaN(Number(price))) {
      return NextResponse.json({ success: false, error: 'Name and valid price are required' }, { status: 400 });
    }

    const coreFields: Array<[string, any]> = [
      ['name', name],
      ['slug', slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')],
      ['price', Number(price)],
      ['description', description || ''],
      ['short_description', short_description || ''],
      ['meta_title', meta_title ?? name],
      ['meta_description', meta_description ?? short_description ?? ''],
      ['images', serializeJsonValue(images, '[]')],
      ['file_url', file_url || ''],
      ['category', category || ''],
      ['status', status || 'published'],
    ];

    if (featured !== undefined) {
      coreFields.push(['featured', featured ? 1 : 0]);
    }

    const extendedFields: Array<[string, any]> = [];
    if (deliverables !== undefined) {
      extendedFields.push(['deliverables', serializeJsonValue(deliverables, '[]')]);
    }
    if (tech_stack !== undefined) {
      extendedFields.push(['tech_stack', serializeJsonValue(tech_stack, '{}')]);
    }
    if (file_structure !== undefined) {
      extendedFields.push(['file_structure', file_structure || '']);
    }
    if (faqs !== undefined) {
      extendedFields.push(['faqs', serializeJsonValue(faqs, '[]')]);
    }

    if (extendedFields.length > 0) {
      await ensureProductExtendedColumns();
    }

    const runUpdate = (fields: Array<[string, any]>) => {
      const setSql = fields.map(([col]) => `${col} = ?`).join(', ');
      const values = [...fields.map(([, val]) => val), id];
      return runQuery(`UPDATE products SET ${setSql} WHERE id = ?`, values);
    };

    let res = await runUpdate([...coreFields, ...extendedFields]);

    // If extended columns aren't migrated on remote D1 yet, retry cleanly with core fields so the save still succeeds
    if (!res.success && extendedFields.length > 0 && isMissingColumnError(res.error)) {
      res = await runUpdate(coreFields);
    }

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
