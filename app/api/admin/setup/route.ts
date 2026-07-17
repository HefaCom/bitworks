// app/api/admin/setup/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';

export async function GET() {
  try {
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

    // Alter posts table to add WordPress-like fields if they don't exist
    try {
      await runQuery("ALTER TABLE posts ADD COLUMN status TEXT DEFAULT 'draft'");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE posts ADD COLUMN tags TEXT");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE posts ADD COLUMN views INTEGER DEFAULT 0");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE posts ADD COLUMN meta_title TEXT");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE posts ADD COLUMN meta_description TEXT");
    } catch (e) {}

    // Create comments table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        post_id INTEGER,
        author_name TEXT,
        author_email TEXT,
        content TEXT,
        status TEXT DEFAULT 'pending',
        created_at TEXT,
        FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE
      )
    `);
    try {
      await runQuery("ALTER TABLE comments ADD COLUMN likes INTEGER DEFAULT 0");
    } catch (e) {}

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

    // 4. Create products table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        slug TEXT UNIQUE,
        price REAL,
        description TEXT,
        file_url TEXT,
        category TEXT,
        created_at TEXT
      )
    `);

    // Alter products table to add new premium fields if they don't exist
    try {
      await runQuery("ALTER TABLE products ADD COLUMN short_description TEXT");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE products ADD COLUMN meta_title TEXT");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE products ADD COLUMN meta_description TEXT");
    } catch (e) {}
    try {
      await runQuery("ALTER TABLE products ADD COLUMN images TEXT");
    } catch (e) {}

    // Create indices
    try {
      await runQuery("CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status)");
      await runQuery("CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category)");
      await runQuery("CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id)");
      await runQuery("CREATE INDEX IF NOT EXISTS idx_comments_status ON comments(status)");
      await runQuery("CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status)");
      await runQuery("CREATE INDEX IF NOT EXISTS idx_orders_reference ON orders(reference)");
    } catch (e) {}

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
          'https://placehold.co/400x250.png',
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

    // Seed products if products is empty
    const checkProducts = await runQuery<{ count: number }>('SELECT count(*) as count FROM products');
    const productsCount = checkProducts.results[0]?.count || 0;

    if (productsCount === 0) {
      await runQuery(`
        INSERT INTO products (name, slug, price, description, short_description, images, file_url, category, created_at)
        VALUES (
          'M-Pesa API Integration Boilerplate',
          'mpesa-boilerplate',
          6400,
          'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks.',
          'Clean, production-ready Next.js & React Native STK Push billing code.',
          '["https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80"]',
          'https://bitworkske.com/downloads/mpesa-boilerplate.zip',
          'Developer Kits',
          '2026-07-16T10:00:00Z'
        )
      `);
      
      await runQuery(`
        INSERT INTO products (name, slug, price, description, short_description, images, file_url, category, created_at)
        VALUES (
          'Kenyan SME Growth OS (Notion Template)',
          'sme-notion-os',
          2500,
          'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
          'All-in-one Notion workspace with Cashflow and KRA Tax Ledger.',
          '["https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&auto=format&fit=crop&q=80"]',
          'https://notion.so/templates/sme-growth-os',
          'Business Templates',
          '2026-07-16T10:00:00Z'
        )
      `);

      await runQuery(`
        INSERT INTO products (name, slug, price, description, short_description, images, file_url, category, created_at)
        VALUES (
          'Local SEO & Google Business Profile Blueprint',
          'local-seo-blueprint',
          1200,
          'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
          'PDF playbook showing how to optimize Google local search results.',
          '["https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&auto=format&fit=crop&q=80"]',
          'https://bitworkske.com/downloads/local-seo-blueprint.pdf',
          'E-Books',
          '2026-07-16T10:00:00Z'
        )
      `);
    }

    // Update existing products with short descriptions and images to override old placeholders
    try {
      await runQuery(`
        UPDATE products 
        SET images = '["https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=800&auto=format&fit=crop&q=80"]',
            short_description = 'Clean, production-ready Next.js & React Native STK Push billing code.'
        WHERE slug = 'mpesa-boilerplate'
      `);
      
      await runQuery(`
        UPDATE products 
        SET images = '["https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&auto=format&fit=crop&q=80"]',
            short_description = 'All-in-one Notion workspace with Cashflow and KRA Tax Ledger.'
        WHERE slug = 'sme-notion-os'
      `);
      
      await runQuery(`
        UPDATE products 
        SET images = '["https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&auto=format&fit=crop&q=80"]',
            short_description = 'PDF playbook showing how to optimize Google local search results.'
        WHERE slug = 'local-seo-blueprint'
      `);
    } catch (e) {}

    return NextResponse.json({ success: true, message: 'Database setup completed successfully.' }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
