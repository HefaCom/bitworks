// app/api/admin/setup/route.ts
import { NextResponse } from 'next/server';
import { runQuery } from '@/lib/cloudflare-db';
import { blogPosts } from '@/app/blog/data';
import { projects, parseProjectComparison } from '@/app/data/projects';
import { DEFAULT_PRODUCTS } from '@/lib/products-catalog';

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
        status TEXT DEFAULT 'published',
        tags TEXT,
        views INTEGER DEFAULT 0,
        meta_title TEXT,
        meta_description TEXT,
        created_at TEXT
      )
    `);

    // Alter posts table if columns missing
    try { await runQuery("ALTER TABLE posts ADD COLUMN status TEXT DEFAULT 'published'"); } catch (e) {}
    try { await runQuery("ALTER TABLE posts ADD COLUMN tags TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE posts ADD COLUMN views INTEGER DEFAULT 0"); } catch (e) {}
    try { await runQuery("ALTER TABLE posts ADD COLUMN meta_title TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE posts ADD COLUMN meta_description TEXT"); } catch (e) {}

    // 2. Create case_studies table for portfolio projects
    await runQuery(`
      CREATE TABLE IF NOT EXISTS case_studies (
        id TEXT PRIMARY KEY,
        title TEXT,
        category TEXT,
        description TEXT,
        long_description TEXT,
        client TEXT,
        duration TEXT,
        budget TEXT,
        live_url TEXT,
        github_url TEXT,
        color TEXT,
        icon_name TEXT,
        technologies TEXT,
        features TEXT,
        results TEXT,
        comparison TEXT,
        images TEXT,
        featured INTEGER DEFAULT 0,
        status TEXT DEFAULT 'published',
        created_at TEXT
      )
    `);
    try { await runQuery("ALTER TABLE case_studies ADD COLUMN comparison TEXT"); } catch (e) {}

    // 3. Create comments table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS comments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        post_id INTEGER,
        author_name TEXT,
        author_email TEXT,
        content TEXT,
        status TEXT DEFAULT 'approved',
        created_at TEXT,
        FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE
      )
    `);
    try { await runQuery("ALTER TABLE comments ADD COLUMN likes INTEGER DEFAULT 0"); } catch (e) {}

    // 4. Create leads table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        message TEXT,
        status TEXT DEFAULT 'new',
        service TEXT,
        created_at TEXT
      )
    `);

    // 5. Create orders table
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

    // 6. Create products table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        slug TEXT UNIQUE,
        price REAL,
        description TEXT,
        short_description TEXT,
        file_url TEXT,
        category TEXT,
        images TEXT,
        status TEXT DEFAULT 'published',
        featured INTEGER DEFAULT 0,
        meta_title TEXT,
        meta_description TEXT,
        deliverables TEXT,
        tech_stack TEXT,
        file_structure TEXT,
        faqs TEXT,
        created_at TEXT
      )
    `);
    try { await runQuery("ALTER TABLE products ADD COLUMN short_description TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN meta_title TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN meta_description TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN images TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN status TEXT DEFAULT 'published'"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN featured INTEGER DEFAULT 0"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN deliverables TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN tech_stack TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN file_structure TEXT"); } catch (e) {}
    try { await runQuery("ALTER TABLE products ADD COLUMN faqs TEXT"); } catch (e) {}

    // 7. Seed Posts from authoritative blog data
    for (const post of blogPosts) {
      const existing = await runQuery('SELECT id FROM posts WHERE slug = ?', [post.slug]);
      if (!existing.results || existing.results.length === 0) {
        await runQuery(`
          INSERT INTO posts (slug, title, excerpt, content, author_name, date, read_time, category, image, featured, status, tags, views, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          post.slug,
          post.title,
          post.excerpt,
          post.content,
          post.author?.name || 'Hezron Okoko',
          post.date,
          post.readTime || '5 min read',
          post.category,
          post.image,
          post.featured ? 1 : 0,
          'published',
          Array.isArray(post.tags) ? post.tags.join(', ') : post.tags,
          post.views || 1200,
          new Date().toISOString()
        ]);
      }
    }

    // 8. Seed Case Studies from portfolio projects
    for (const proj of projects) {
      const existing = await runQuery<{ id: string; comparison?: string }>(
        'SELECT id, comparison FROM case_studies WHERE id = ?',
        [proj.id]
      );
      const serializedComparison = proj.comparison ? JSON.stringify(proj.comparison) : '';
      if (!existing.results || existing.results.length === 0) {
        await runQuery(`
          INSERT INTO case_studies (id, title, category, description, long_description, client, duration, budget, live_url, github_url, color, icon_name, technologies, features, results, comparison, images, featured, status, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          proj.id,
          proj.title,
          proj.category,
          proj.description,
          proj.longDescription || proj.description,
          proj.client || 'Enterprise Client',
          proj.duration || '8 Weeks',
          proj.budget || 'Custom Engineering',
          proj.liveUrl || '',
          proj.githubUrl || '',
          proj.color || 'blue',
          'Globe',
          JSON.stringify(proj.technologies || []),
          JSON.stringify(proj.features || []),
          JSON.stringify(proj.results || []),
          serializedComparison,
          JSON.stringify(proj.images || []),
          1,
          'published',
          new Date().toISOString()
        ]);
      } else if (serializedComparison && !parseProjectComparison(existing.results[0]?.comparison)) {
        await runQuery('UPDATE case_studies SET comparison = ? WHERE id = ?', [
          serializedComparison,
          proj.id
        ]);
      }
    }

    // 9. Seed Shop Products & backfill missing extended metadata if unpopulated
    const isUnpopulated = (val: unknown) =>
      val === undefined ||
      val === null ||
      (typeof val === 'string' && (!val.trim() || val.trim() === '[]' || val.trim() === '{}'));

    for (const prod of DEFAULT_PRODUCTS) {
      const existing = await runQuery<any>(
        'SELECT id, deliverables, tech_stack, file_structure, faqs FROM products WHERE slug = ?',
        [prod.slug]
      );
      if (!existing.results || existing.results.length === 0) {
        await runQuery(`
          INSERT INTO products (
            name, slug, price, description, short_description, file_url, category, images,
            status, featured, deliverables, tech_stack, file_structure, faqs, created_at
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          prod.name,
          prod.slug,
          prod.price,
          prod.description,
          prod.short_description,
          prod.file_url,
          prod.category,
          prod.images,
          prod.status,
          prod.featured ?? 0,
          prod.deliverables || '[]',
          prod.tech_stack || '{}',
          prod.file_structure || '',
          prod.faqs || '[]',
          new Date().toISOString()
        ]);
      } else {
        const row = existing.results[0];
        const nextDeliverables = isUnpopulated(row.deliverables) ? prod.deliverables || '[]' : row.deliverables;
        const nextTechStack = isUnpopulated(row.tech_stack) ? prod.tech_stack || '{}' : row.tech_stack;
        const nextTree = isUnpopulated(row.file_structure) ? prod.file_structure || '' : row.file_structure;
        const nextFaqs = isUnpopulated(row.faqs) ? prod.faqs || '[]' : row.faqs;

        if (
          nextDeliverables !== row.deliverables ||
          nextTechStack !== row.tech_stack ||
          nextTree !== row.file_structure ||
          nextFaqs !== row.faqs
        ) {
          await runQuery(
            'UPDATE products SET deliverables = ?, tech_stack = ?, file_structure = ?, faqs = ? WHERE id = ?',
            [nextDeliverables, nextTechStack, nextTree, nextFaqs, row.id]
          );
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Database schema verified and initial assets seeded successfully.'
    }, { status: 200 });
  } catch (err: any) {
    console.error('Database setup failed:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
