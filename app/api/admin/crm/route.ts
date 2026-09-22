// app/api/admin/crm/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

// GET CRM details: leads, sales, and aggregate system counts
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const type = url.searchParams.get('type') || 'all';

    let leads: any[] = [];
    let orders: any[] = [];
    let counts = {
      leads: 0,
      orders: 0,
      posts: 0,
      case_studies: 0,
      products: 0,
      comments: 0,
      totalRevenue: 0
    };

    if (type === 'all' || type === 'leads') {
      const leadsRes = await runQuery<any>('SELECT * FROM leads ORDER BY id DESC');
      leads = leadsRes.results || [];
    }

    if (type === 'all' || type === 'orders') {
      const ordersRes = await runQuery<any>('SELECT * FROM orders ORDER BY id DESC');
      orders = ordersRes.results || [];
    }

    if (type === 'all') {
      const [pRes, csRes, prRes, cRes] = await Promise.all([
        runQuery<any>('SELECT COUNT(*) as count FROM posts'),
        runQuery<any>('SELECT COUNT(*) as count FROM case_studies'),
        runQuery<any>('SELECT COUNT(*) as count FROM products'),
        runQuery<any>('SELECT COUNT(*) as count FROM comments')
      ]);

      const totalRevenue = orders.reduce((sum: number, o: any) => sum + (Number(o.amount) || 0), 0);

      counts = {
        leads: leads.length,
        orders: orders.length,
        posts: Number(pRes.results[0]?.count || 0),
        case_studies: Number(csRes.results[0]?.count || 0),
        products: Number(prRes.results[0]?.count || 0),
        comments: Number(cRes.results[0]?.count || 0),
        totalRevenue
      };
    }

    return NextResponse.json({
      success: true,
      data: {
        leads,
        orders,
        counts
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST new lead (contact form)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message, service } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400 });
    }

    const created_at = new Date().toISOString();

    const res = await runQuery(`
      INSERT INTO leads (name, email, phone, message, status, service, created_at)
      VALUES (?, ?, ?, ?, 'new', ?, ?)
    `, [name, email, phone || '', message, service || 'General Inquiry', created_at]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to submit lead' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Inquiry submitted successfully' }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update lead status (CRM pipeline flow)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'ID and status are required' }, { status: 400 });
    }

    const res = await runQuery(`
      UPDATE leads
      SET status = ?
      WHERE id = ?
    `, [status, id]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to update lead status' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Lead status updated successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE lead
export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID is required' }, { status: 400 });
    }

    const res = await runQuery('DELETE FROM leads WHERE id = ?', [id]);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to delete lead' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Lead deleted successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
