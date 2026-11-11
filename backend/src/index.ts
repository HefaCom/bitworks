import { Hono } from 'hono';
import { cors } from 'hono/cors';

type Bindings = {
  DB: D1Database;
  ASSETS_BUCKET: R2Bucket;
  PAYSTACK_SECRET_KEY?: string;
  NEXT_PUBLIC_R2_PUBLIC_URL?: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// Enable CORS for frontend requests
app.use('*', cors({
  origin: '*', // Customize this to your Next.js site URL in production
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization', 'x-paystack-signature'],
}));

// Setup Route: Initialize Database Schema in D1 SQLite
app.get('/api/setup', async (c) => {
  try {
    // 1. Create base tables
    await c.env.DB.prepare("CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE, title TEXT, excerpt TEXT, content TEXT, author_name TEXT, date TEXT, read_time TEXT, category TEXT, image TEXT, featured INTEGER DEFAULT 0, created_at TEXT)").run();
    await c.env.DB.prepare("CREATE TABLE IF NOT EXISTS leads (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, phone TEXT, message TEXT, status TEXT DEFAULT 'new', created_at TEXT)").run();
    await c.env.DB.prepare("CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT, amount REAL, product_id TEXT, reference TEXT, status TEXT, created_at TEXT)").run();
    await c.env.DB.prepare("CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, slug TEXT UNIQUE, price REAL, description TEXT, file_url TEXT, category TEXT, created_at TEXT)").run();

    // D1 Table migrations for WordPress-like features
    try {
      await c.env.DB.prepare("ALTER TABLE posts ADD COLUMN status TEXT DEFAULT 'draft'").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE posts ADD COLUMN tags TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE posts ADD COLUMN views INTEGER DEFAULT 0").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE posts ADD COLUMN meta_title TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE posts ADD COLUMN meta_description TEXT").run();
    } catch (e) {}

    // D1 Table migrations for Products new premium fields
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN short_description TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN meta_title TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN meta_description TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN images TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN status TEXT DEFAULT 'published'").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN featured INTEGER DEFAULT 0").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN deliverables TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN tech_stack TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN file_structure TEXT").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE products ADD COLUMN faqs TEXT").run();
    } catch (e) {}

    // Create comments table
    await c.env.DB.prepare("CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, post_id INTEGER, author_name TEXT, author_email TEXT, content TEXT, status TEXT DEFAULT 'pending', created_at TEXT, FOREIGN KEY(post_id) REFERENCES posts(id) ON DELETE CASCADE)").run();
    try {
      await c.env.DB.prepare("ALTER TABLE comments ADD COLUMN likes INTEGER DEFAULT 0").run();
    } catch (e) {}
    try {
      await c.env.DB.prepare("ALTER TABLE comments ADD COLUMN parent_id INTEGER").run();
    } catch (e) {}

    // Create & migrate case_studies table
    await c.env.DB.prepare("CREATE TABLE IF NOT EXISTS case_studies (id TEXT PRIMARY KEY, title TEXT, category TEXT, description TEXT, long_description TEXT, client TEXT, duration TEXT, budget TEXT, live_url TEXT, github_url TEXT, color TEXT, icon_name TEXT, technologies TEXT, features TEXT, results TEXT, comparison TEXT, images TEXT, featured INTEGER DEFAULT 0, status TEXT DEFAULT 'published', created_at TEXT)").run();
    try {
      await c.env.DB.prepare("ALTER TABLE case_studies ADD COLUMN comparison TEXT").run();
    } catch (e) {}

    // Add seed data if posts is empty
    const checkPosts = await c.env.DB.prepare('SELECT count(*) as count FROM posts').first<{ count: number }>();
    const postsCount = checkPosts?.count || 0;

    if (postsCount === 0) {
      await c.env.DB.prepare(`
        INSERT INTO posts (slug, title, excerpt, content, author_name, date, read_time, category, image, featured, status, tags, views, meta_title, meta_description, created_at)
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
          'published',
          'E-commerce, Kenya, Business',
          142,
          'The Future of E-commerce in Kenya',
          'Read about emerging digital trends and strategies for local business growth.',
          '2026-07-16T10:00:00Z'
        )
      `).run();

      await c.env.DB.prepare(`
        INSERT INTO leads (name, email, phone, message, status, created_at)
        VALUES (
          'Karanja Njoroge',
          'karanja@njorogeholdings.co.ke',
          '+254712345678',
          'I would like a custom e-commerce website with Lipa na M-Pesa integrated.',
          'new',
          '2026-07-16T12:00:00Z'
        )
      `).run();
    }

    // Create indices
    try {
      await c.env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status)").run();
      await c.env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category)").run();
      await c.env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id)").run();
      await c.env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_comments_status ON comments(status)").run();
      await c.env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status)").run();
      await c.env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_orders_reference ON orders(reference)").run();
    } catch (e) {}

    // Seed products if empty
    const checkProducts = await c.env.DB.prepare('SELECT count(*) as count FROM products').first<{ count: number }>();
    const productsCount = checkProducts?.count || 0;

    if (productsCount === 0) {
      await c.env.DB.prepare(`
        INSERT INTO products (name, slug, price, description, file_url, category, created_at)
        VALUES 
        (
          'M-Pesa API Integration Boilerplate',
          'mpesa-boilerplate',
          6400,
          'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks.',
          'https://bitworkske.com/downloads/mpesa-boilerplate.zip',
          'Developer Kits',
          '2026-07-16T10:00:00Z'
        ),
        (
          'Kenyan SME Growth OS (Notion Template)',
          'sme-notion-os',
          2500,
          'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
          'https://notion.so/templates/sme-growth-os',
          'Business Templates',
          '2026-07-16T10:00:00Z'
        ),
        (
          'Local SEO & Google Business Profile Blueprint',
          'local-seo-blueprint',
          1200,
          'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
          'https://bitworkske.com/downloads/local-seo-blueprint.pdf',
          'E-Books',
          '2026-07-16T10:00:00Z'
        )
      `).run();
    }

    return c.json({ success: true, message: 'Database setup and seeding completed successfully.' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Blog CRUD endpoints
app.get('/api/blog', async (c) => {
  try {
    const id = c.req.query('id');
    const slug = c.req.query('slug');
    const status = c.req.query('status'); // 'published', 'draft', or undefined for all
    const isAdmin = !!c.req.header('Authorization');

    // Edge cache lookup for public reads
    const cache = caches.default;
    if (!isAdmin && !id) {
      const cachedResponse = await cache.match(c.req.raw);
      if (cachedResponse) {
        return cachedResponse;
      }
    }

    if (id) {
      const post = await c.env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
      return c.json({ success: true, data: post });
    }

    if (slug) {
      const post = await c.env.DB.prepare('SELECT * FROM posts WHERE slug = ?').bind(slug).first();
      const res = c.json({ success: true, data: post });
      if (!isAdmin) {
        res.headers.set('Cache-Control', 'public, max-age=30, s-maxage=30');
        c.executionCtx.waitUntil(cache.put(c.req.raw, res.clone()));
      }
      return res;
    }

    let query = 'SELECT * FROM posts';
    const params: any[] = [];
    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }
    query += ' ORDER BY id DESC';

    const { results } = await c.env.DB.prepare(query).bind(...params).all();
    const res = c.json({ success: true, data: results });
    if (!isAdmin && status === 'published') {
      res.headers.set('Cache-Control', 'public, max-age=30, s-maxage=30');
      c.executionCtx.waitUntil(cache.put(c.req.raw, res.clone()));
    }
    return res;
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.post('/api/blog', async (c) => {
  try {
    const body = await c.req.json();
    const { title, slug, excerpt, content, author_name, date, read_time, category, image, featured, status, tags, meta_title, meta_description } = body;

    if (!title || !slug || !content) {
      return c.json({ success: false, error: 'Title, slug, and content are required' }, 400);
    }

    const created_at = new Date().toISOString();
    const isFeatured = featured ? 1 : 0;
    const postStatus = status || 'draft';
    const postTags = tags || '';
    const mTitle = meta_title || title;
    const mDesc = meta_description || excerpt || '';

    await c.env.DB.prepare(`
      INSERT INTO posts (title, slug, excerpt, content, author_name, date, read_time, category, image, featured, status, tags, views, meta_title, meta_description, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?)
    `).bind(
      title, 
      slug, 
      excerpt || '', 
      content, 
      author_name || 'Admin', 
      date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), 
      read_time || '5 min read', 
      category || 'Insights', 
      image || 'https://placehold.co/400x250.png', 
      isFeatured, 
      postStatus,
      postTags,
      mTitle,
      mDesc,
      created_at
    ).run();

    return c.json({ success: true, message: 'Post created successfully' }, 201);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.put('/api/blog', async (c) => {
  try {
    const body = await c.req.json();
    const { id, title, slug, excerpt, content, author_name, date, read_time, category, image, featured, status, tags, meta_title, meta_description } = body;

    if (!id || !title || !slug || !content) {
      return c.json({ success: false, error: 'ID, title, slug, and content are required' }, 400);
    }

    const isFeatured = featured ? 1 : 0;
    const postStatus = status || 'draft';
    const postTags = tags || '';
    const mTitle = meta_title || title;
    const mDesc = meta_description || excerpt || '';

    await c.env.DB.prepare(`
      UPDATE posts 
      SET title = ?, slug = ?, excerpt = ?, content = ?, author_name = ?, date = ?, read_time = ?, category = ?, image = ?, featured = ?, status = ?, tags = ?, meta_title = ?, meta_description = ?
      WHERE id = ?
    `).bind(
      title, 
      slug, 
      excerpt || '', 
      content, 
      author_name || 'Admin', 
      date || '', 
      read_time || '', 
      category || '', 
      image || '', 
      isFeatured, 
      postStatus,
      postTags,
      mTitle,
      mDesc,
      id
    ).run();

    return c.json({ success: true, message: 'Post updated successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.delete('/api/blog', async (c) => {
  try {
    const id = c.req.query('id');
    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }

    await c.env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(id).run();
    return c.json({ success: true, message: 'Post deleted successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Products CRUD Endpoints (WooCommerce Style)
app.get('/api/products', async (c) => {
  try {
    const id = c.req.query('id');
    const slug = c.req.query('slug');
    const isAdmin = !!c.req.header('Authorization');

    // Edge cache lookup for public reads
    const cache = caches.default;
    if (!isAdmin) {
      const cachedResponse = await cache.match(c.req.raw);
      if (cachedResponse) {
        return cachedResponse;
      }
    }

    if (id) {
      const product = await c.env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(id).first();
      return c.json({ success: true, data: product });
    }

    if (slug) {
      const product = await c.env.DB.prepare('SELECT * FROM products WHERE slug = ?').bind(slug).first();
      const res = c.json({ success: true, data: product });
      if (!isAdmin) {
        res.headers.set('Cache-Control', 'public, max-age=30, s-maxage=30');
        c.executionCtx.waitUntil(cache.put(c.req.raw, res.clone()));
      }
      return res;
    }

    const { results } = await c.env.DB.prepare('SELECT * FROM products ORDER BY id DESC').all();
    const res = c.json({ success: true, data: results });
    if (!isAdmin) {
      res.headers.set('Cache-Control', 'public, max-age=30, s-maxage=30');
      c.executionCtx.waitUntil(cache.put(c.req.raw, res.clone()));
    }
    return res;
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

const serializeProductJsonField = (val: unknown): string => {
  if (val === undefined || val === null) return '';
  if (typeof val === 'string') return val;
  return JSON.stringify(val);
};

app.post('/api/products', async (c) => {
  try {
    const body = await c.req.json();
    const {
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
      deliverables,
      tech_stack,
      file_structure,
      faqs,
    } = body;

    if (!name || !slug || price === undefined || price === null || Number.isNaN(Number(price))) {
      return c.json({ success: false, error: 'Name, slug, and valid price are required' }, 400);
    }

    const created_at = new Date().toISOString();

    await c.env.DB.prepare(`
      INSERT INTO products (
        name, slug, price, description, short_description, meta_title, meta_description,
        images, file_url, category, status, deliverables, tech_stack, file_structure, faqs, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
      .bind(
        name,
        slug,
        Number(price),
        description || '',
        short_description || '',
        meta_title || '',
        meta_description || '',
        serializeProductJsonField(images),
        file_url || '',
        category || 'Other',
        status || 'published',
        serializeProductJsonField(deliverables),
        serializeProductJsonField(tech_stack),
        typeof file_structure === 'string' ? file_structure : '',
        serializeProductJsonField(faqs),
        created_at
      )
      .run();

    return c.json({ success: true, message: 'Product created successfully' }, 201);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.put('/api/products', async (c) => {
  try {
    const body = await c.req.json();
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
      deliverables,
      tech_stack,
      file_structure,
      faqs,
    } = body;

    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }

    if (status && Object.keys(body).length <= 3) {
      await c.env.DB.prepare('UPDATE products SET status = ? WHERE id = ?').bind(status, id).run();
      return c.json({ success: true, message: 'Status updated' });
    }

    if (!name || !slug || price === undefined || price === null || Number.isNaN(Number(price))) {
      return c.json({ success: false, error: 'ID, name, slug, and valid price are required' }, 400);
    }

    await c.env.DB.prepare(`
      UPDATE products 
      SET name = ?, slug = ?, price = ?, description = ?, short_description = ?, meta_title = ?, meta_description = ?,
          images = ?, file_url = ?, category = ?, status = ?, deliverables = ?, tech_stack = ?, file_structure = ?, faqs = ?
      WHERE id = ?
    `)
      .bind(
        name,
        slug,
        Number(price),
        description || '',
        short_description || '',
        meta_title || '',
        meta_description || '',
        serializeProductJsonField(images),
        file_url || '',
        category || '',
        status || 'published',
        serializeProductJsonField(deliverables),
        serializeProductJsonField(tech_stack),
        typeof file_structure === 'string' ? file_structure : '',
        serializeProductJsonField(faqs),
        id
      )
      .run();

    return c.json({ success: true, message: 'Product updated successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.delete('/api/products', async (c) => {
  try {
    const id = c.req.query('id');
    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }

    await c.env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
    return c.json({ success: true, message: 'Product deleted successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// CRM Endpoints
app.get('/api/crm', async (c) => {
  try {
    const type = c.req.query('type') || 'all';

    let leads: any[] = [];
    let orders: any[] = [];

    if (type === 'all' || type === 'leads') {
      const res = await c.env.DB.prepare('SELECT * FROM leads ORDER BY id DESC').all();
      leads = res.results || [];
    }

    if (type === 'all' || type === 'orders') {
      const res = await c.env.DB.prepare('SELECT * FROM orders ORDER BY id DESC').all();
      orders = res.results || [];
    }

    return c.json({
      success: true,
      data: { leads, orders }
    });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.post('/api/crm', async (c) => {
  try {
    const body = await c.req.json();
    const { name, email, phone, message } = body;

    if (!name || !email || !message) {
      return c.json({ success: false, error: 'Name, email, and message are required' }, 400);
    }

    const created_at = new Date().toISOString();

    await c.env.DB.prepare(`
      INSERT INTO leads (name, email, phone, message, status, created_at)
      VALUES (?, ?, ?, ?, 'new', ?)
    `).bind(name, email, phone || '', message, created_at).run();

    return c.json({ success: true, message: 'Inquiry logged successfully' }, 201);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.put('/api/crm', async (c) => {
  try {
    const body = await c.req.json();
    const { id, status } = body;

    if (!id || !status) {
      return c.json({ success: false, error: 'ID and status are required' }, 400);
    }

    await c.env.DB.prepare('UPDATE leads SET status = ? WHERE id = ?').bind(status, id).run();
    return c.json({ success: true, message: 'Lead status updated successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// List Files from Cloudflare R2
app.get('/api/media', async (c) => {
  try {
    const folder = c.req.query('folder') || '';
    const prefix = folder ? `${folder}/` : '';
    const listResult = await c.env.ASSETS_BUCKET.list(prefix ? { prefix } : {});
    const requestUrl = new URL(c.req.url);
    const publicUrlBase = `${requestUrl.origin}/api/media/file`;
    
    const objects = (listResult.objects || []).map(obj => {
      const parts = obj.key.split('/');
      const filename = parts.length > 1 ? parts.slice(1).join('/') : parts[0];
      const folderName = parts.length > 1 ? parts[0] : 'root';
      return {
        key: obj.key,
        name: filename,
        folder: folderName,
        url: `${publicUrlBase}/${obj.key}`,
        size: obj.size,
        uploaded: obj.uploaded
      };
    }).sort((a, b) => new Date(b.uploaded).getTime() - new Date(a.uploaded).getTime());

    return c.json({ success: true, media: objects });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Serve R2 Files directly from worker to bypass domain setup
app.get('/api/media/file/*', async (c) => {
  try {
    const rawPath = c.req.path.replace(/^\/api\/media\/file\//, '');
    if (!rawPath) {
      return c.text('File key required', 400);
    }
    
    // Try exact key first, then fallback to blog/key, then og/key
    let object = await c.env.ASSETS_BUCKET.get(rawPath);
    if (!object && !rawPath.includes('/')) {
      object = await c.env.ASSETS_BUCKET.get(`blog/${rawPath}`);
      if (!object) {
        object = await c.env.ASSETS_BUCKET.get(`og/${rawPath}`);
      }
    }
    
    if (!object) {
      return c.text('File not found', 404);
    }
    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set('etag', object.httpEtag);
    headers.set('Cache-Control', 'public, max-age=31536000');
    return new Response(object.body, { headers });
  } catch (err: any) {
    return c.text(err.message, 500);
  }
});

// File Upload to Cloudflare R2
app.post('/api/media', async (c) => {
  try {
    const formData = await c.req.parseBody();
    const file = formData.file as File | null;

    if (!file) {
      return c.json({ success: false, error: 'No file uploaded' }, 400);
    }

    const folder = (formData.folder as string) || (file.name && file.name.startsWith('og-') ? 'og' : 'blog');
    const customName = (formData.name as string) || (formData.filename as string);
    const sanitizedOriginal = file.name ? file.name.replace(/[^a-zA-Z0-9._-]/g, '_') : '';
    
    const filename = customName 
      ? customName.replace(/[^a-zA-Z0-9._-]/g, '_')
      : (sanitizedOriginal && sanitizedOriginal.startsWith('og-') 
          ? sanitizedOriginal 
          : `img-${Date.now()}.${file.name.split('.').pop() || 'png'}`);

    const key = `${folder}/${filename}`;
    const bytes = await file.arrayBuffer();

    await c.env.ASSETS_BUCKET.put(key, bytes, {
      httpMetadata: { contentType: file.type || 'image/jpeg' }
    });

    const requestUrl = new URL(c.req.url);
    const publicUrl = `${requestUrl.origin}/api/media/file/${key}`;
    return c.json({ success: true, url: publicUrl, key, name: filename, folder });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Delete media file from Cloudflare R2
app.delete('/api/media', async (c) => {
  try {
    const body = await c.req.json().catch(() => ({}));
    const queryKey = c.req.query('key') || c.req.query('filename');
    const key = body.key || body.filename || queryKey;
    
    if (!key) {
      return c.json({ success: false, error: 'File key or filename is required' }, 400);
    }

    // Try deleting the exact key, or prefix if needed
    await c.env.ASSETS_BUCKET.delete(key);
    if (!key.includes('/')) {
      await c.env.ASSETS_BUCKET.delete(`blog/${key}`);
      await c.env.ASSETS_BUCKET.delete(`og/${key}`);
    }

    return c.json({ success: true, message: `Deleted ${key}` });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Case Studies / Portfolio Endpoints
app.get('/api/case-studies', async (c) => {
  try {
    const id = c.req.query('id');
    const status = c.req.query('status');

    if (id) {
      const caseStudy = await c.env.DB.prepare('SELECT * FROM case_studies WHERE id = ?').bind(id).first();
      if (!caseStudy) {
        return c.json({ success: false, error: 'Case study not found' }, 404);
      }
      return c.json({ success: true, data: caseStudy });
    }

    let query = 'SELECT * FROM case_studies';
    const params: any[] = [];
    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }
    query += ' ORDER BY id ASC';

    const { results } = await c.env.DB.prepare(query).bind(...params).all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

function serializeComparisonJson(raw: unknown): string {
  if (!raw) return '';
  let candidate: unknown = raw;
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed || trimmed === 'null') return '';
    try {
      candidate = JSON.parse(trimmed);
    } catch {
      return '';
    }
  }
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return '';
  const obj = candidate as Record<string, unknown>;
  const challengeSummary = typeof obj.challengeSummary === 'string' ? obj.challengeSummary.trim() : '';
  const solutionSummary = typeof obj.solutionSummary === 'string' ? obj.solutionSummary.trim() : '';
  const challengePoints = Array.isArray(obj.challengePoints)
    ? obj.challengePoints.map((p) => String(p ?? '').trim()).filter(Boolean)
    : [];
  const solutionPoints = Array.isArray(obj.solutionPoints)
    ? obj.solutionPoints.map((p) => String(p ?? '').trim()).filter(Boolean)
    : [];
  if (!challengeSummary && !solutionSummary && challengePoints.length === 0 && solutionPoints.length === 0) {
    return '';
  }
  return JSON.stringify({ challengeSummary, challengePoints, solutionSummary, solutionPoints });
}

app.post('/api/case-studies', async (c) => {
  try {
    const body = await c.req.json();
    const { id, title, category, description, long_description, client, duration, budget, live_url, github_url, color, icon_name, technologies, features, results, comparison, images, featured, status } = body;

    if (!id || !title || !description) {
      return c.json({ success: false, error: 'ID, title, and description are required' }, 400);
    }

    const created_at = new Date().toISOString();
    const csStatus = status || 'published';
    const csFeatured = featured ? 1 : 0;

    await c.env.DB.prepare(`
      INSERT INTO case_studies (id, title, category, description, long_description, client, duration, budget, live_url, github_url, color, icon_name, technologies, features, results, comparison, images, featured, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      id,
      title,
      category || 'Engineering',
      description,
      long_description || description,
      client || 'Enterprise Client',
      duration || '8 Weeks',
      budget || 'Custom Scope',
      live_url || '',
      github_url || '',
      color || 'blue',
      icon_name || 'Code2',
      typeof technologies === 'string' ? technologies : JSON.stringify(technologies || []),
      typeof features === 'string' ? features : JSON.stringify(features || []),
      typeof results === 'string' ? results : JSON.stringify(results || []),
      serializeComparisonJson(comparison),
      typeof images === 'string' ? images : JSON.stringify(images || []),
      csFeatured,
      csStatus,
      created_at
    ).run();

    return c.json({ success: true, message: 'Case study created successfully' }, 201);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.put('/api/case-studies', async (c) => {
  try {
    const body = await c.req.json();
    const { id, title, category, description, long_description, client, duration, budget, live_url, github_url, color, icon_name, technologies, features, results, comparison, images, featured, status } = body;

    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }

    if (status && Object.keys(body).length <= 3 && !title) {
      await c.env.DB.prepare('UPDATE case_studies SET status = ? WHERE id = ?').bind(status, id).run();
      return c.json({ success: true, message: 'Case study status updated' });
    }

    const csStatus = status || 'published';
    const csFeatured = featured ? 1 : 0;
    const hasComparison = Object.prototype.hasOwnProperty.call(body, 'comparison');

    const baseParams = [
      title,
      category || 'Engineering',
      description || '',
      long_description || description || '',
      client || 'Enterprise Client',
      duration || '8 Weeks',
      budget || 'Custom Scope',
      live_url || '',
      github_url || '',
      color || 'blue',
      icon_name || 'Code2',
      typeof technologies === 'string' ? technologies : JSON.stringify(technologies || []),
      typeof features === 'string' ? features : JSON.stringify(features || []),
      typeof results === 'string' ? results : JSON.stringify(results || []),
    ];

    if (hasComparison) {
      await c.env.DB.prepare(`
        UPDATE case_studies 
        SET title = ?, category = ?, description = ?, long_description = ?, client = ?, duration = ?, budget = ?, live_url = ?, github_url = ?, color = ?, icon_name = ?, technologies = ?, features = ?, results = ?, comparison = ?, images = ?, featured = ?, status = ?
        WHERE id = ?
      `).bind(
        ...baseParams,
        serializeComparisonJson(comparison),
        typeof images === 'string' ? images : JSON.stringify(images || []),
        csFeatured,
        csStatus,
        id
      ).run();
    } else {
      await c.env.DB.prepare(`
        UPDATE case_studies 
        SET title = ?, category = ?, description = ?, long_description = ?, client = ?, duration = ?, budget = ?, live_url = ?, github_url = ?, color = ?, icon_name = ?, technologies = ?, features = ?, results = ?, images = ?, featured = ?, status = ?
        WHERE id = ?
      `).bind(
        ...baseParams,
        typeof images === 'string' ? images : JSON.stringify(images || []),
        csFeatured,
        csStatus,
        id
      ).run();
    }

    return c.json({ success: true, message: 'Case study updated successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.delete('/api/case-studies', async (c) => {
  try {
    const id = c.req.query('id');
    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }

    await c.env.DB.prepare('DELETE FROM case_studies WHERE id = ?').bind(id).run();
    return c.json({ success: true, message: 'Case study deleted successfully' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Paystack Webhook Handler
app.post('/api/paystack-webhook', async (c) => {
  try {
    const secretKey = (c.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();
    const payload = await c.req.text();
    const signature = c.req.header('x-paystack-signature');

    if (!signature) {
      return c.json({ success: false, error: 'No signature header' }, 401);
    }

    // Verify HMAC-SHA512 signature in Web Crypto
    const keyBuf = new TextEncoder().encode(secretKey);
    const key = await crypto.subtle.importKey(
      'raw',
      keyBuf,
      { name: 'HMAC', hash: 'SHA-512' },
      false,
      ['sign']
    );
    const signatureBuf = await crypto.subtle.sign(
      'HMAC',
      key,
      new TextEncoder().encode(payload)
    );
    const computedSignature = Array.from(new Uint8Array(signatureBuf))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');

    if (computedSignature !== signature) {
      return c.json({ success: false, error: 'Invalid HMAC signature' }, 401);
    }

    const event = JSON.parse(payload);

    if (event.event === 'charge.success') {
      const customerEmail = event.data.customer.email;
      const amountPaid = event.data.amount / 100;
      const productId = event.data.metadata.productId;
      const transactionReference = event.data.reference;
      const created_at = new Date().toISOString();

      // Log order to D1 database
      await c.env.DB.prepare(`
        INSERT INTO orders (email, amount, product_id, reference, status, created_at)
        VALUES (?, ?, ?, ?, 'completed', ?)
      `).bind(customerEmail, amountPaid, productId, transactionReference, created_at).run();
      
      console.log(`Verified purchase: ${productId} by ${customerEmail}`);
    }

    return c.json({ received: true });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Secure D1 Query Proxy for Next.js SSR and Local Development
app.post('/api/query', async (c) => {
  try {
    const { sql, params } = await c.req.json();

    if (!sql) {
      return c.json({ success: false, error: 'SQL query parameter is required' }, 400);
    }

    const isSelect = sql.trim().toLowerCase().startsWith('select');
    
    // For non-SELECT (mutation) queries, verify Authorization secret
    if (!isSelect) {
      const authHeader = c.req.header('Authorization');
      const secretKey = (c.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();

      if (secretKey && (!authHeader || authHeader !== `Bearer ${secretKey}`)) {
        return c.json({ success: false, error: 'Unauthorized D1 write access' }, 401);
      }
    }

    const stmt = c.env.DB.prepare(sql);
    let queryResult;

    if (isSelect) {
      queryResult = await stmt.bind(...(params || [])).all();
    } else {
      queryResult = await stmt.bind(...(params || [])).run();
    }

    return c.json({
      success: true,
      results: queryResult.results || []
    });
  } catch (err: any) {
    console.error('Remote D1 execute failure:', err);
    return c.json({ success: false, error: err.message }, 500);
  }
});

// View Increment Endpoint
app.post('/api/blog/view', async (c) => {
  try {
    const { slug } = await c.req.json();
    if (!slug) {
      return c.json({ success: false, error: 'Slug is required' }, 400);
    }
    await c.env.DB.prepare('UPDATE posts SET views = views + 1 WHERE slug = ?').bind(slug).run();
    const post = await c.env.DB.prepare('SELECT views FROM posts WHERE slug = ?').bind(slug).first<{ views: number }>();
    return c.json({ success: true, views: post?.views || 0 });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Comments Management Endpoints
app.get('/api/comments', async (c) => {
  try {
    const postId = c.req.query('post_id');
    const status = c.req.query('status');
    
    let query = 'SELECT c.*, p.title as post_title, p.slug as post_slug FROM comments c JOIN posts p ON c.post_id = p.id';
    const params: any[] = [];
    
    const conditions: string[] = [];
    if (postId) {
      conditions.push('c.post_id = ?');
      params.push(postId);
    }
    if (status) {
      conditions.push('c.status = ?');
      params.push(status);
    }
    
    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }
    
    query += ' ORDER BY c.id DESC';
    
    const { results } = await c.env.DB.prepare(query).bind(...params).all();
    return c.json({ success: true, data: results });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.post('/api/comments', async (c) => {
  try {
    const { post_id, author_name, author_email, content, parent_id } = await c.req.json();
    if (!post_id || !author_name || !author_email || !content) {
      return c.json({ success: false, error: 'All fields are required' }, 400);
    }
    
    const created_at = new Date().toISOString();
    await c.env.DB.prepare(`
      INSERT INTO comments (post_id, author_name, author_email, content, status, parent_id, created_at)
      VALUES (?, ?, ?, ?, 'pending', ?, ?)
    `).bind(post_id, author_name, author_email, content, parent_id || null, created_at).run();
    
    return c.json({ success: true, message: 'Comment submitted and awaiting approval.' }, 201);
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.put('/api/comments', async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const secretKey = (c.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();
    if (!authHeader || authHeader !== `Bearer ${secretKey}`) {
      return c.json({ success: false, error: 'Unauthorized D1 access key' }, 401);
    }
    
    const { id, status } = await c.req.json();
    if (!id || !status) {
      return c.json({ success: false, error: 'ID and status are required' }, 400);
    }
    
    await c.env.DB.prepare('UPDATE comments SET status = ? WHERE id = ?').bind(status, id).run();
    return c.json({ success: true, message: 'Comment moderated successfully.' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.delete('/api/comments', async (c) => {
  try {
    const authHeader = c.req.header('Authorization');
    const secretKey = (c.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();
    if (!authHeader || authHeader !== `Bearer ${secretKey}`) {
      return c.json({ success: false, error: 'Unauthorized D1 access key' }, 401);
    }
    
    const id = c.req.query('id');
    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }
    
    await c.env.DB.prepare('DELETE FROM comments WHERE id = ?').bind(id).run();
    return c.json({ success: true, message: 'Comment deleted successfully.' });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.post('/api/comments/like', async (c) => {
  try {
    const { id } = await c.req.json();
    if (!id) {
      return c.json({ success: false, error: 'ID is required' }, 400);
    }
    await c.env.DB.prepare('UPDATE comments SET likes = likes + 1 WHERE id = ?').bind(id).run();
    const comment = await c.env.DB.prepare('SELECT likes FROM comments WHERE id = ?').bind(id).first<{ likes: number }>();
    return c.json({ success: true, likes: comment?.likes || 0 });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

// Media Management Endpoints: List & Upload to R2 Bucket
app.get('/api/media', async (c) => {
  try {
    if (c.env.ASSETS_BUCKET) {
      const objects = await c.env.ASSETS_BUCKET.list({ prefix: 'blog/' });
      const r2PublicUrl = c.env.NEXT_PUBLIC_R2_PUBLIC_URL || 'https://assets.bitworkske.com';
      
      const files = objects.objects.map((obj) => ({
        name: obj.key.replace('blog/', ''),
        url: `${r2PublicUrl}/${obj.key}`,
        size: obj.size,
        uploadedAt: obj.uploaded
      }));
      
      return c.json({ success: true, data: files, media: files });
    }
    return c.json({ success: true, data: [], media: [] });
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

app.post('/api/media', async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return c.json({ success: false, error: 'No file uploaded' }, 400);
    }

    const bytes = await file.arrayBuffer();
    const fileExtension = file.name.split('.').pop() || 'png';
    const filename = `img-${Date.now()}.${fileExtension}`;
    
    if (c.env.ASSETS_BUCKET) {
      await c.env.ASSETS_BUCKET.put(`blog/${filename}`, bytes, {
        httpMetadata: {
          contentType: file.type || 'image/png',
        }
      });
      
      const r2PublicUrl = c.env.NEXT_PUBLIC_R2_PUBLIC_URL || 'https://assets.bitworkske.com';
      const publicUrl = `${r2PublicUrl}/blog/${filename}`;
      
      return c.json({
        success: true,
        url: publicUrl
      });
    } else {
      return c.json({ success: false, error: 'Assets bucket binding is not configured' }, 500);
    }
  } catch (err: any) {
    return c.json({ success: false, error: err.message }, 500);
  }
});

export default app;
