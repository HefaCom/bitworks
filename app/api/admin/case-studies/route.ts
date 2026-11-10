// app/api/admin/case-studies/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { parseProjectComparison, serializeProjectComparison } from '@/app/data/projects';

// Helper to stringify JSON array fields
function sanitizeJsonField(val: any): string {
  if (!val) return '[]';
  if (typeof val === 'string') {
    try {
      JSON.parse(val);
      return val;
    } catch {
      return JSON.stringify(val.split(',').map((s: string) => s.trim()).filter(Boolean));
    }
  }
  return JSON.stringify(val);
}

function safeParseArray(val: any): any[] {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

// GET all or single case study
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const status = url.searchParams.get('status');

    if (id) {
      const res = await runQuery('SELECT * FROM case_studies WHERE id = ?', [id]);
      const item: any = res.results[0] ? { ...res.results[0] } : null;
      if (item) {
        item.technologies = safeParseArray(item.technologies);
        item.features = safeParseArray(item.features);
        item.results = safeParseArray(item.results);
        item.comparison = parseProjectComparison(item.comparison) || null;
        item.images = safeParseArray(item.images);
      }
      return NextResponse.json({ success: true, data: item });
    }

    let query = 'SELECT * FROM case_studies';
    const params: any[] = [];

    if (status && status !== 'all') {
      query += ' WHERE status = ?';
      params.push(status);
    }
    query += ' ORDER BY created_at DESC';

    const res = await runQuery(query, params);
    const data = (res.results || []).map((rawItem: any) => {
      const item = { ...rawItem };
      item.technologies = safeParseArray(item.technologies);
      item.features = safeParseArray(item.features);
      item.results = safeParseArray(item.results);
      item.comparison = parseProjectComparison(item.comparison) || null;
      item.images = safeParseArray(item.images);
      return item;
    });

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error('Case studies GET error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST create case study
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      id: customId,
      title,
      category,
      description,
      long_description,
      client,
      duration,
      budget,
      live_url,
      github_url,
      color,
      icon_name,
      technologies,
      features,
      results,
      comparison,
      images,
      featured,
      status
    } = body;

    if (!title) {
      return NextResponse.json({ success: false, error: 'Title is required' }, { status: 400 });
    }

    const id = customId || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const isFeatured = featured ? 1 : 0;
    const itemStatus = status || 'published';
    const created_at = new Date().toISOString();

    const res = await runQuery(`
      INSERT INTO case_studies (
        id, title, category, description, long_description, client, duration, budget,
        live_url, github_url, color, icon_name, technologies, features, results, comparison, images,
        featured, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      id,
      title,
      category || 'Engineering',
      description || '',
      long_description || description || '',
      client || 'Confidential Client',
      duration || '6 Weeks',
      budget || 'Custom Scope',
      live_url || '',
      github_url || '',
      color || 'blue',
      icon_name || 'Globe',
      sanitizeJsonField(technologies),
      sanitizeJsonField(features),
      sanitizeJsonField(results),
      serializeProjectComparison(comparison),
      sanitizeJsonField(images),
      isFeatured,
      itemStatus,
      created_at
    ]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to insert case study' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Case study created successfully', id }, { status: 201 });
  } catch (err: any) {
    console.error('Case study creation error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update case study
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const {
      id,
      title,
      category,
      description,
      long_description,
      client,
      duration,
      budget,
      live_url,
      github_url,
      color,
      icon_name,
      technologies,
      features,
      results,
      comparison,
      images,
      featured,
      status
    } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Case study ID is required' }, { status: 400 });
    }

    // Quick status toggle support
    if (status && Object.keys(body).length <= 3) {
      const res = await runQuery('UPDATE case_studies SET status = ? WHERE id = ?', [status, id]);
      return NextResponse.json({ success: res.success, message: 'Status updated' });
    }

    const isFeatured = featured ? 1 : 0;
    const hasComparison = Object.prototype.hasOwnProperty.call(body, 'comparison');

    const baseParams = [
      title,
      category || 'Engineering',
      description || '',
      long_description || description || '',
      client || 'Confidential Client',
      duration || '6 Weeks',
      budget || 'Custom Scope',
      live_url || '',
      github_url || '',
      color || 'blue',
      icon_name || 'Globe',
      sanitizeJsonField(technologies),
      sanitizeJsonField(features),
      sanitizeJsonField(results),
    ];

    const res = hasComparison
      ? await runQuery(`
          UPDATE case_studies SET
            title = ?, category = ?, description = ?, long_description = ?, client = ?,
            duration = ?, budget = ?, live_url = ?, github_url = ?, color = ?,
            icon_name = ?, technologies = ?, features = ?, results = ?, comparison = ?, images = ?,
            featured = ?, status = ?
          WHERE id = ?
        `, [
          ...baseParams,
          serializeProjectComparison(comparison),
          sanitizeJsonField(images),
          isFeatured,
          status || 'published',
          id
        ])
      : await runQuery(`
          UPDATE case_studies SET
            title = ?, category = ?, description = ?, long_description = ?, client = ?,
            duration = ?, budget = ?, live_url = ?, github_url = ?, color = ?,
            icon_name = ?, technologies = ?, features = ?, results = ?, images = ?,
            featured = ?, status = ?
          WHERE id = ?
        `, [
          ...baseParams,
          sanitizeJsonField(images),
          isFeatured,
          status || 'published',
          id
        ]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to update case study' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Case study updated successfully' }, { status: 200 });
  } catch (err: any) {
    console.error('Case study update error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE case study
export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    const res = await runQuery('DELETE FROM case_studies WHERE id = ?', [id]);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to delete case study' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Case study deleted successfully' });
  } catch (err: any) {
    console.error('Case study deletion error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
