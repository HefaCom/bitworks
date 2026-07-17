// app/api/admin/crm/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

// GET CRM details: leads and sales
export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const type = url.searchParams.get('type') || 'all'; // 'leads', 'orders', or 'all'

    let leads: any[] = [];
    let orders: any[] = [];

    if (type === 'all') {
      const [leadsRes, ordersRes] = await Promise.all([
        runQuery<any>('SELECT * FROM leads ORDER BY id DESC'),
        runQuery<any>('SELECT * FROM orders ORDER BY id DESC')
      ]);
      leads = leadsRes.results;
      orders = ordersRes.results;
    } else if (type === 'leads') {
      const res = await runQuery('SELECT * FROM leads ORDER BY id DESC');
      leads = res.results;
    } else if (type === 'orders') {
      const res = await runQuery('SELECT * FROM orders ORDER BY id DESC');
      orders = res.results;
    }

    return NextResponse.json({
      success: true,
      data: {
        leads,
        orders
      }
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST new lead (e.g. from public contact form submissions)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: 'Name, email, and message are required' }, { status: 400 });
    }

    const created_at = new Date().toISOString();

    const res = await runQuery(`
      INSERT INTO leads (name, email, phone, message, status, created_at)
      VALUES (?, ?, ?, ?, 'new', ?)
    `, [name, email, phone || '', message, created_at]);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || 'Failed to submit lead' }, { status: 500 });
    }

    return NextResponse.json({ success: true, message: 'Inquiry submitted successfully' }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// PUT update lead status (CRM flow)
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body; // status: 'new', 'contacted', 'converted', 'lost'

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
