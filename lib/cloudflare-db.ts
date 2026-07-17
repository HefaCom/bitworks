import fs from 'fs';
import path from 'path';

export interface DbResult<T> {
  results: T[];
  success: boolean;
  error?: string;
}

const isCloudflare = typeof process !== 'undefined' && process.env.DB !== undefined;

// For local testing fallback, we use a local JSON file in the workspace root
const DB_FILE = path.join(process.cwd(), 'local_db.json');

function readDb(): any {
  if (!fs.existsSync(DB_FILE)) {
    // Initial Seed Data matching D1 structure
    const initialDb = {
      posts: [
        {
          id: 1,
          slug: 'future-ecommerce-kenya-trends-opportunities',
          title: 'The Future of E-commerce: Emerging Trends to Watch',
          excerpt: 'Technological advancements, data analytics, and industry disruptions navigating the evolving landscape...',
          content: '<h2>Tracking Emerging Digital Trends</h2><p>The pace of technological advancement is accelerating rapidly. For businesses to thrive in the modern era, understanding these shifts is no longer optional—it\'s imperative.</p>',
          author_name: 'John Mwangi',
          date: 'October 18, 2026',
          read_time: '7 min read',
          category: 'Insights',
          image: 'https://placehold.co/400x250.png',
          featured: 1,
          created_at: '2026-07-16T10:00:00Z'
        }
      ],
      leads: [
        {
          id: 1,
          name: 'Karanja Njoroge',
          email: 'karanja@njorogeholdings.co.ke',
          phone: '+254712345678',
          message: 'I would like a custom e-commerce website with Lipa na M-Pesa integrated.',
          status: 'new',
          created_at: '2026-07-16T12:00:00Z'
        }
      ],
      orders: [],
      products: [
        {
          id: 1,
          name: 'M-Pesa API Integration Boilerplate',
          slug: 'mpesa-boilerplate',
          price: 6400,
          description: 'Clean, production-ready Next.js & React Native code to trigger STK Push payments, verify signatures, and receive webhooks.',
          file_url: 'https://bitworkske.com/downloads/mpesa-boilerplate.zip',
          category: 'Developer Kits',
          created_at: '2026-07-16T10:00:00Z'
        },
        {
          id: 2,
          name: 'Kenyan SME Growth OS (Notion Template)',
          slug: 'sme-notion-os',
          price: 2500,
          description: 'All-in-one Notion workspace tailored for local businesses, featuring Sales Ledger, KRA Tax Estimator, Invoicing, and Cashflow planner.',
          file_url: 'https://notion.so/templates/sme-growth-os',
          category: 'Business Templates',
          created_at: '2026-07-16T10:00:00Z'
        },
        {
          id: 3,
          name: 'Local SEO & Google Business Profile Blueprint',
          slug: 'local-seo-blueprint',
          price: 1200,
          description: 'Step-by-step PDF playbook showing how to optimize your Nairobi/Kenyan local business for Google Map packs and ranking.',
          file_url: 'https://bitworkske.com/downloads/local-seo-blueprint.pdf',
          category: 'E-Books',
          created_at: '2026-07-16T10:00:00Z'
        }
      ],
      comments: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
    return initialDb;
  }
  try {
    const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    if (!db.comments) db.comments = [];
    return db;
  } catch (err) {
    return { posts: [], leads: [], orders: [], products: [], comments: [] };
  }
}

function writeDb(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Local File Database Fallback Implementation
function runLocalJsonQuery<T>(sql: string, params: any[] = []): DbResult<T> {
  const normalizedSql = sql.trim().replace(/\s+/g, ' ').toLowerCase();

  if (normalizedSql.startsWith('select')) {
    let tableName: 'posts' | 'leads' | 'orders' | 'products' | 'comments' | '' = '';
    if (normalizedSql.includes('from posts')) tableName = 'posts';
    else if (normalizedSql.includes('from leads')) tableName = 'leads';
    else if (normalizedSql.includes('from orders')) tableName = 'orders';
    else if (normalizedSql.includes('from products')) tableName = 'products';
    else if (normalizedSql.includes('from comments')) tableName = 'comments';

    if (!tableName) throw new Error('Unsupported table query in local JSON mock');

    const dbData = readDb();
    let results = [...dbData[tableName]];

    // Simple filtering: WHERE id = ? or WHERE slug = ? or WHERE reference = ? or WHERE post_id = ?
    if (
      normalizedSql.includes('where id =') || normalizedSql.includes('where id=?') ||
      normalizedSql.includes('where slug =') || normalizedSql.includes('where slug=?') ||
      normalizedSql.includes('where reference =') || normalizedSql.includes('where reference=?') ||
      normalizedSql.includes('where post_id =') || normalizedSql.includes('where post_id=?')
    ) {
      const val = params[0];
      if (normalizedSql.includes('where id')) {
        results = results.filter((item: any) => item.id === Number(val));
      } else if (normalizedSql.includes('where slug')) {
        results = results.filter((item: any) => item.slug === val);
      } else if (normalizedSql.includes('where reference')) {
        results = results.filter((item: any) => item.reference === val);
      } else if (normalizedSql.includes('where post_id')) {
        results = results.filter((item: any) => item.post_id === Number(val));
      }
    }

    // Handle desc sorting
    if (normalizedSql.includes('order by created_at desc') || normalizedSql.includes('order by id desc')) {
      results.sort((a: any, b: any) => b.id - a.id);
    }

    return { results: results as T[], success: true };
  }

  if (normalizedSql.startsWith('insert into')) {
    let tableName: 'posts' | 'leads' | 'orders' | 'products' | 'comments' | '' = '';
    if (normalizedSql.includes('into posts')) tableName = 'posts';
    else if (normalizedSql.includes('into leads')) tableName = 'leads';
    else if (normalizedSql.includes('into orders')) tableName = 'orders';
    else if (normalizedSql.includes('into products')) tableName = 'products';
    else if (normalizedSql.includes('into comments')) tableName = 'comments';

    if (!tableName) throw new Error('Unsupported insert table in local JSON mock');

    const fieldsMatch = sql.match(/\(([^)]+)\)/);
    if (!fieldsMatch) throw new Error('Could not parse insert fields');
    
    const fields = fieldsMatch[1].split(',').map(f => f.trim());
    const newRow: any = { id: Date.now() };

    fields.forEach((field, index) => {
      newRow[field] = params[index];
    });

    const dbData = readDb();
    dbData[tableName].push(newRow);
    writeDb(dbData);

    return { results: [newRow] as T[], success: true };
  }

  if (normalizedSql.startsWith('update')) {
    let tableName: 'posts' | 'leads' | 'orders' | 'products' | 'comments' | '' = '';
    if (normalizedSql.includes('update posts')) tableName = 'posts';
    else if (normalizedSql.includes('update leads')) tableName = 'leads';
    else if (normalizedSql.includes('update orders')) tableName = 'orders';
    else if (normalizedSql.includes('update products')) tableName = 'products';
    else if (normalizedSql.includes('update comments')) tableName = 'comments';

    if (!tableName) throw new Error('Unsupported update table in local JSON mock');

    const idVal = params[params.length - 1];
    
    const dbData = readDb();
    const index = dbData[tableName].findIndex((item: any) => item.id === Number(idVal));

    if (index !== -1) {
      const currentData = dbData[tableName][index];
      const fieldsMatch = sql.match(/set\s+([^where]+)/i);
      
      if (fieldsMatch) {
        const updates = fieldsMatch[1].split(',').map(f => f.split('=')[0].trim());
        const updatedData: any = {};
        
        updates.forEach((field, idx) => {
          updatedData[field] = params[idx];
        });

        const merged = { ...currentData, ...updatedData };
        dbData[tableName][index] = merged;
        writeDb(dbData);
        return { results: [merged] as T[], success: true };
      }
    }
    
    return { results: [], success: false, error: 'Record not found in local JSON database' };
  }

  if (normalizedSql.startsWith('delete')) {
    let tableName: 'posts' | 'leads' | 'orders' | 'products' | 'comments' | '' = '';
    if (normalizedSql.includes('from posts')) tableName = 'posts';
    else if (normalizedSql.includes('from leads')) tableName = 'leads';
    else if (normalizedSql.includes('from orders')) tableName = 'orders';
    else if (normalizedSql.includes('from products')) tableName = 'products';
    else if (normalizedSql.includes('from comments')) tableName = 'comments';

    if (!tableName) throw new Error('Unsupported delete table in local JSON mock');

    const idVal = params[0];
    
    const dbData = readDb();
    const initialLen = dbData[tableName].length;
    dbData[tableName] = dbData[tableName].filter((item: any) => item.id !== Number(idVal));
    
    if (dbData[tableName].length !== initialLen) {
      writeDb(dbData);
    }

    return { results: [], success: true };
  }

  return { results: [], success: true };
}

const queryCache = new Map<string, { data: DbResult<any>; timestamp: number }>();
const CACHE_TTL_MS = 30 * 1000; // 30 seconds Cache TTL

export async function runQuery<T>(sql: string, params: any[] = []): Promise<DbResult<T>> {
  const isSelect = sql.trim().toLowerCase().startsWith('select');
  const cacheKey = JSON.stringify({ sql, params });

  if (isSelect) {
    const cached = queryCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
      return cached.data as DbResult<T>;
    }
  } else {
    queryCache.clear();
  }

  if (isCloudflare) {
    try {
      const binding = (process.env as any).DB;
      const stmt = binding.prepare(sql);
      const res = await stmt.bind(...params).all();
      const result = {
        results: res.results as T[],
        success: true
      };
      if (isSelect) {
        queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
      }
      return result;
    } catch (err: any) {
      console.error('D1 Database Query Error:', err);
      return {
        results: [],
        success: false,
        error: err.message
      };
    }
  } else {
    // Local Node Dev Fallback: Attempt to execute query on the remote Cloudflare Worker D1 endpoint first
    const secretKey = (process.env.PAYSTACK_SECRET_KEY || '').replace(/^\ufeff/, '').trim();
    const workerUrl = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://bitworks-backend.haoswipe.workers.dev').replace(/\/$/, '');

    try {
      if (!workerUrl) {
        throw new Error('NEXT_PUBLIC_BACKEND_URL not defined');
      }

      const res = await fetch(`${workerUrl}/api/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${secretKey}`
        },
        body: JSON.stringify({ sql, params }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! Status: ${res.status}`);
      }

      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Query failed on remote D1');
      }

      const result = {
        results: data.results as T[],
        success: true
      };
      if (isSelect) {
        queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
      }
      return result;
    } catch (err: any) {
      console.warn('Unable to query remote D1 Worker database. Falling back to local_db.json file:', err.message);
      // Fallback to local file database
      try {
        const result = runLocalJsonQuery<T>(sql, params);
        if (isSelect && result.success) {
          queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
        }
        return result;
      } catch (localErr: any) {
        console.error('Local JSON Database Fallback Error:', localErr);
        return {
          results: [],
          success: false,
          error: localErr.message
        };
      }
    }
  }
}
