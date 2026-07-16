import { Hono } from 'hono';
import { cors } from 'hono/cors';
const app = new Hono();
// Enable CORS for frontend requests
app.use('*', cors({
    origin: '*', // Customize this to your Next.js site URL in production
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization', 'x-paystack-signature'],
}));
// Setup Route: Initialize Database Schema in D1 SQLite
app.get('/api/setup', async (c) => {
    try {
        // 1. Create tables
        await c.env.DB.exec(`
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
      );
      CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        phone TEXT,
        message TEXT,
        status TEXT DEFAULT 'new',
        created_at TEXT
      );
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT,
        amount REAL,
        product_id TEXT,
        reference TEXT,
        status TEXT,
        created_at TEXT
      );
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        slug TEXT UNIQUE,
        price REAL,
        description TEXT,
        file_url TEXT,
        category TEXT,
        created_at TEXT
      );
    `);
        // Add seed data if posts is empty
        const checkPosts = await c.env.DB.prepare('SELECT count(*) as count FROM posts').first();
        const postsCount = checkPosts?.count || 0;
        if (postsCount === 0) {
            await c.env.DB.prepare(`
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
        // Seed products if empty
        const checkProducts = await c.env.DB.prepare('SELECT count(*) as count FROM products').first();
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
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
// Blog CRUD endpoints
app.get('/api/blog', async (c) => {
    try {
        const id = c.req.query('id');
        const slug = c.req.query('slug');
        if (id) {
            const post = await c.env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
            return c.json({ success: true, data: post });
        }
        if (slug) {
            const post = await c.env.DB.prepare('SELECT * FROM posts WHERE slug = ?').bind(slug).first();
            return c.json({ success: true, data: post });
        }
        const { results } = await c.env.DB.prepare('SELECT * FROM posts ORDER BY id DESC').all();
        return c.json({ success: true, data: results });
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
app.post('/api/blog', async (c) => {
    try {
        const body = await c.req.json();
        const { title, slug, excerpt, content, author_name, date, read_time, category, image, featured } = body;
        if (!title || !slug || !content) {
            return c.json({ success: false, error: 'Title, slug, and content are required' }, 400);
        }
        const created_at = new Date().toISOString();
        const isFeatured = featured ? 1 : 0;
        await c.env.DB.prepare(`
      INSERT INTO posts (title, slug, excerpt, content, author_name, date, read_time, category, image, featured, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(title, slug, excerpt || '', content, author_name || 'Admin', date || new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), read_time || '5 min read', category || 'Insights', image || '/api/placeholder/400/250', isFeatured, created_at).run();
        return c.json({ success: true, message: 'Post created successfully' }, 201);
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
app.put('/api/blog', async (c) => {
    try {
        const body = await c.req.json();
        const { id, title, slug, excerpt, content, author_name, date, read_time, category, image, featured } = body;
        if (!id || !title || !slug || !content) {
            return c.json({ success: false, error: 'ID, title, slug, and content are required' }, 400);
        }
        const isFeatured = featured ? 1 : 0;
        await c.env.DB.prepare(`
      UPDATE posts 
      SET title = ?, slug = ?, excerpt = ?, content = ?, author_name = ?, date = ?, read_time = ?, category = ?, image = ?, featured = ?
      WHERE id = ?
    `).bind(title, slug, excerpt || '', content, author_name || 'Admin', date || '', read_time || '', category || '', image || '', isFeatured, id).run();
        return c.json({ success: true, message: 'Post updated successfully' });
    }
    catch (err) {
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
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
// Products CRUD Endpoints (WooCommerce Style)
app.get('/api/products', async (c) => {
    try {
        const id = c.req.query('id');
        const slug = c.req.query('slug');
        if (id) {
            const product = await c.env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(id).first();
            return c.json({ success: true, data: product });
        }
        if (slug) {
            const product = await c.env.DB.prepare('SELECT * FROM products WHERE slug = ?').bind(slug).first();
            return c.json({ success: true, data: product });
        }
        const { results } = await c.env.DB.prepare('SELECT * FROM products ORDER BY id DESC').all();
        return c.json({ success: true, data: results });
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
app.post('/api/products', async (c) => {
    try {
        const body = await c.req.json();
        const { name, slug, price, description, file_url, category } = body;
        if (!name || !slug || !price) {
            return c.json({ success: false, error: 'Name, slug, and price are required' }, 400);
        }
        const created_at = new Date().toISOString();
        await c.env.DB.prepare(`
      INSERT INTO products (name, slug, price, description, file_url, category, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).bind(name, slug, Number(price), description || '', file_url || '', category || 'Other', created_at).run();
        return c.json({ success: true, message: 'Product created successfully' }, 201);
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
app.put('/api/products', async (c) => {
    try {
        const body = await c.req.json();
        const { id, name, slug, price, description, file_url, category } = body;
        if (!id || !name || !slug || !price) {
            return c.json({ success: false, error: 'ID, name, slug, and price are required' }, 400);
        }
        await c.env.DB.prepare(`
      UPDATE products 
      SET name = ?, slug = ?, price = ?, description = ?, file_url = ?, category = ?
      WHERE id = ?
    `).bind(name, slug, Number(price), description || '', file_url || '', category || '', id).run();
        return c.json({ success: true, message: 'Product updated successfully' });
    }
    catch (err) {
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
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
// CRM Endpoints
app.get('/api/crm', async (c) => {
    try {
        const type = c.req.query('type') || 'all';
        let leads = [];
        let orders = [];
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
    }
    catch (err) {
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
    }
    catch (err) {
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
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
// File Upload to Cloudflare R2
app.post('/api/media', async (c) => {
    try {
        const formData = await c.req.parseBody();
        const file = formData.file;
        if (!file) {
            return c.json({ success: false, error: 'No file uploaded' }, 400);
        }
        const bytes = await file.arrayBuffer();
        const filename = `img-${Date.now()}.${file.name.split('.').pop() || 'png'}`;
        await c.env.ASSETS_BUCKET.put(`blog/${filename}`, bytes, {
            httpMetadata: { contentType: file.type }
        });
        const publicUrl = `${c.env.NEXT_PUBLIC_R2_PUBLIC_URL || 'https://assets.bitworkske.com'}/blog/${filename}`;
        return c.json({ success: true, url: publicUrl });
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
// Paystack Webhook Handler
app.post('/api/paystack-webhook', async (c) => {
    try {
        const secretKey = c.env.PAYSTACK_SECRET_KEY || '';
        const payload = await c.req.text();
        const signature = c.req.header('x-paystack-signature');
        if (!signature) {
            return c.json({ success: false, error: 'No signature header' }, 401);
        }
        // Verify HMAC-SHA512 signature in Web Crypto
        const keyBuf = new TextEncoder().encode(secretKey);
        const key = await crypto.subtle.importKey('raw', keyBuf, { name: 'HMAC', hash: 'SHA-512' }, false, ['sign']);
        const signatureBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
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
    }
    catch (err) {
        return c.json({ success: false, error: err.message }, 500);
    }
});
export default app;
