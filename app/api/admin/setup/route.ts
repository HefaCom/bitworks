// app/api/admin/setup/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

export async function GET() {
  try {
    // 1. Create posts table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE,
        title TEXT,
        excerpt TEXT,
        content TEXT,
        author_name TEXT,
        date TEXT,
        read_time TEXT,
        category TEXT,
        image TEXT,
        featured INTEGER DEFAULT 0,
        created_at TEXT
      )
    `);

    // 2. Create leads table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        message TEXT,
        status TEXT DEFAULT 'new',
        created_at TEXT
      )
    `);

    // 3. Create orders table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT,
        amount REAL,
        product_id TEXT,
        reference TEXT,
        status TEXT,
        created_at TEXT
      )
    `);

    // Insert mock data if posts is empty
    const checkPosts = await runQuery<{ count: number }>('SELECT count(*) as count FROM posts');
    const postsCount = checkPosts.results[0]?.count || 0;

    if (postsCount === 0) {
      await runQuery(`
        INSERT INTO posts (slug, title, excerpt, content, author_name, date, read_time, category, image, featured, created_at)
        VALUES (
          'future-ecommerce-kenya-trends-opportunities',
          'The Future of E-commerce: Emerging Trends to Watch',
          'Technological advancements, data analytics, and industry disruptions navigating the evolving landscape...',
          '<h2>Tracking Emerging Digital Trends</h2><p>The pace of technological advancement is accelerating rapidly. For businesses to thrive in the modern era, understanding these shifts is no longer optional—it''s imperative.</p>',
          'John Mwangi',
          'October 18, 2026',
          '7 min read',
          'Insights',
          '/api/placeholder/400/250',
          1,
          '2026-07-16T10:00:00Z'
        )
      `);
      
      await runQuery(`
        INSERT INTO leads (name, email, phone, message, status, created_at)
        VALUES (
          'Karanja Njoroge',
          'karanja@njorogeholdings.co.ke',
          '+254712345678',
          'I would like a custom e-commerce website with Lipa na M-Pesa integrated.',
          'new',
          '2026-07-16T12:00:00Z'
        )
      `);
    }

    return NextResponse.json({ success: true, message: 'Database setup completed successfully.' }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
