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
    const initialDb = {
      posts: [],
      case_studies: [],
      leads: [],
      orders: [],
      products: [],
      comments: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
    return initialDb;
  }
  try {
    const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    if (!db.posts) db.posts = [];
    if (!db.case_studies) db.case_studies = [];
    if (!db.leads) db.leads = [];
    if (!db.orders) db.orders = [];
    if (!db.products) db.products = [];
    if (!db.comments) db.comments = [];
    return db;
  } catch (err) {
    return { posts: [], case_studies: [], leads: [], orders: [], products: [], comments: [] };
  }
}

function writeDb(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Local File Database Fallback Implementation
function runLocalJsonQuery<T>(sql: string, params: any[] = []): DbResult<T> {
  const normalizedSql = sql.trim().replace(/\s+/g, ' ').toLowerCase();

  // Accurately detect target table from FROM, INSERT INTO, UPDATE, or DELETE FROM
  const tableMatch = normalizedSql.match(/(?:from|insert\s+into|update|delete\s+from)\s+([a-z_]+)/i);
  let tableName: 'posts' | 'case_studies' | 'leads' | 'orders' | 'products' | 'comments' | '' = '';
  const candidate = tableMatch ? (tableMatch[1].toLowerCase() as any) : '';
  if (['posts', 'case_studies', 'leads', 'orders', 'products', 'comments'].includes(candidate)) {
    tableName = candidate;
  } else {
    if (normalizedSql.includes('from comments') || normalizedSql.includes('into comments') || normalizedSql.includes('update comments')) tableName = 'comments';
    else if (normalizedSql.includes('from case_studies') || normalizedSql.includes('into case_studies')) tableName = 'case_studies';
    else if (normalizedSql.includes('from leads') || normalizedSql.includes('into leads')) tableName = 'leads';
    else if (normalizedSql.includes('from orders') || normalizedSql.includes('into orders')) tableName = 'orders';
    else if (normalizedSql.includes('from products') || normalizedSql.includes('into products')) tableName = 'products';
    else if (normalizedSql.includes('from posts') || normalizedSql.includes('into posts')) tableName = 'posts';
  }

  if (!tableName) {
    return { results: [], success: true };
  }

  const dbData = readDb();
  if (!dbData[tableName]) {
    dbData[tableName] = [];
  }

  if (normalizedSql.startsWith('select')) {
    // Handle count(*) queries
    if (normalizedSql.includes('count(*) as count') || normalizedSql.includes('count(*)')) {
      const count = dbData[tableName].length;
      return { results: [{ count }] as any, success: true };
    }

    let results = [...dbData[tableName]];

    // If querying comments, enrich with post info if left joined
    if (tableName === 'comments') {
      const allPosts = dbData.posts || [];
      results = results.map((cmt: any) => {
        const post = allPosts.find((p: any) => String(p.id) === String(cmt.post_id) || p.slug === String(cmt.post_id));
        return {
          ...cmt,
          post_title: post?.title || '',
          post_slug: post?.slug || ''
        };
      });
    }

    // Filtering logic
    if (normalizedSql.includes('where')) {
      // Comments-specific filtering by post_id or slug and status
      if (tableName === 'comments') {
        const hasStatusParam = normalizedSql.includes('status = ?') || normalizedSql.includes('status=?');
        const statusVal = hasStatusParam ? params[params.length - 1] : null;

        if (statusVal) {
          results = results.filter((c: any) => c.status === statusVal);
        }

        if (normalizedSql.includes('post_id') || normalizedSql.includes('slug')) {
          const filterVal = params[0];
          if (filterVal) {
            results = results.filter((c: any) => 
              String(c.post_id) === String(filterVal) || 
              c.post_slug === String(filterVal) || 
              (params[1] && (String(c.post_id) === String(params[1]) || c.post_slug === String(params[1])))
            );
          }
        }
      } else if (normalizedSql.includes('where slug !=') && normalizedSql.includes('status =')) {
        const excludeSlug = params[0];
        const statusVal = params[1];
        results = results.filter((item: any) => item.slug !== excludeSlug && (!item.status || item.status === statusVal));
      } else if (normalizedSql.includes('where id =') && normalizedSql.includes('or slug =')) {
        const val1 = params[0];
        const val2 = params[1] || val1;
        results = results.filter((item: any) => 
          String(item.id) === String(val1) || item.slug === String(val2) || String(item.id) === String(val2) || item.slug === String(val1)
        );
      } else if (normalizedSql.includes('where slug =') && normalizedSql.includes('or id =')) {
        const val1 = params[0];
        const val2 = params[1] || val1;
        results = results.filter((item: any) => 
          item.slug === String(val1) || String(item.id) === String(val2) || item.slug === String(val2) || String(item.id) === String(val1)
        );
      } else if (normalizedSql.includes('where id =') || normalizedSql.includes('where id=?')) {
        const idVal = params[0];
        results = results.filter((item: any) => String(item.id) === String(idVal) || item.slug === String(idVal));
      } else if (normalizedSql.includes('where slug =') || normalizedSql.includes('where slug=?')) {
        const slugVal = params[0];
        results = results.filter((item: any) => item.slug === slugVal || String(item.id) === String(slugVal));
      } else if (normalizedSql.includes('where status =') || normalizedSql.includes('where status=?')) {
        const statusVal = params[0];
        results = results.filter((item: any) => !item.status || item.status === statusVal);
      } else if (normalizedSql.includes('where reference =') || normalizedSql.includes('where reference=?')) {
        const refVal = params[0];
        results = results.filter((item: any) => item.reference === refVal);
      } else if (normalizedSql.includes('where post_id =') || normalizedSql.includes('where post_id=?')) {
        const pIdVal = params[0];
        results = results.filter((item: any) => Number(item.post_id) === Number(pIdVal));
      }
    }

    // Sorting
    if (normalizedSql.includes('order by created_at desc') || normalizedSql.includes('order by id desc')) {
      results.sort((a: any, b: any) => {
        const aVal = a.created_at || a.id || 0;
        const bVal = b.created_at || b.id || 0;
        return aVal > bVal ? -1 : 1;
      });
    }

    // Limit
    const limitMatch = normalizedSql.match(/limit\s+(\d+)/);
    if (limitMatch) {
      const limit = parseInt(limitMatch[1], 10);
      results = results.slice(0, limit);
    }

    return { results: JSON.parse(JSON.stringify(results)) as T[], success: true };
  }

  if (normalizedSql.startsWith('insert into')) {
    const fieldsMatch = sql.match(/\(([^)]+)\)\s*values\s*\(([^)]+)\)/i) || sql.match(/\(([^)]+)\)/);
    if (!fieldsMatch) throw new Error('Could not parse insert fields');
    
    const fields = fieldsMatch[1].split(',').map(f => f.trim());
    const valueTokens = fieldsMatch[2]
      ? fieldsMatch[2].split(',').map(v => v.trim())
      : fields.map(() => '?');
    const newRow: any = { id: Date.now(), created_at: new Date().toISOString() };

    let paramIdx = 0;
    fields.forEach((field, index) => {
      const token = valueTokens[index];
      if (token === '?' || token === undefined) {
        newRow[field] = params[paramIdx++];
      } else if (/^['"].*['"]$/.test(token)) {
        newRow[field] = token.slice(1, -1);
      } else if (!isNaN(Number(token))) {
        newRow[field] = Number(token);
      } else {
        newRow[field] = token;
      }
    });

    // Check if ID already exists (e.g. for case study string IDs)
    const existingIndex = dbData[tableName].findIndex((item: any) => String(item.id) === String(newRow.id));
    if (existingIndex !== -1) {
      dbData[tableName][existingIndex] = { ...dbData[tableName][existingIndex], ...newRow };
    } else {
      dbData[tableName].push(newRow);
    }
    writeDb(dbData);

    return { results: [JSON.parse(JSON.stringify(newRow))] as T[], success: true };
  }

  if (normalizedSql.startsWith('update')) {
    const idVal = params[params.length - 1];
    const index = dbData[tableName].findIndex((item: any) =>
      String(item.id) === String(idVal) ||
      (item.slug && item.slug === String(idVal)) ||
      (item.reference && item.reference === String(idVal))
    );

    if (index !== -1) {
      const currentData = dbData[tableName][index];
      const fieldsMatch = sql.match(/set\s+([\s\S]+?)\s+where/i);
      
      if (fieldsMatch) {
        const updatedData: any = {};
        const setParts = fieldsMatch[1].split(',');
        let paramIdx = 0;

        for (const part of setParts) {
          const [rawField, rawExpr] = part.split('=').map(s => s.trim());
          if (!rawField) continue;
          if (rawExpr === '?') {
            if (paramIdx < params.length - 1) {
              updatedData[rawField] = params[paramIdx];
              paramIdx++;
            }
          } else if (/^['"].*['"]$/.test(rawExpr)) {
            updatedData[rawField] = rawExpr.slice(1, -1);
          } else if (/^coalesce\(\s*[a-z_]+\s*,\s*0\s*\)\s*\+\s*1$/i.test(rawExpr) || /^[a-z_]+\s*\+\s*1$/i.test(rawExpr)) {
            updatedData[rawField] = (Number(currentData[rawField]) || 0) + 1;
          }
        }

        const merged = { ...currentData, ...updatedData };
        dbData[tableName][index] = merged;
        writeDb(dbData);
        return { results: [JSON.parse(JSON.stringify(merged))] as T[], success: true };
      }
    }
    
    return { results: [], success: false, error: 'Record not found in local database' };
  }

  if (normalizedSql.startsWith('delete')) {
    const idVal = params[0];
    const initialLen = dbData[tableName].length;
    dbData[tableName] = dbData[tableName].filter((item: any) => 
      String(item.id) !== String(idVal) && (!item.slug || item.slug !== String(idVal))
    );
    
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
      return JSON.parse(JSON.stringify(cached.data)) as DbResult<T>;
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

      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (secretKey) {
        headers['Authorization'] = `Bearer ${secretKey}`;
      }

      // 1. Direct fetch from dedicated public endpoints for common reads
      const normalized = sql.trim().toLowerCase();
      if (normalized === 'select * from posts order by id desc' || normalized === 'select * from posts where status = ? order by id desc') {
        const queryStatus = params[0] === 'published' ? 'published' : '';
        const endpoint = queryStatus ? `${workerUrl}/api/blog?status=published` : `${workerUrl}/api/blog`;
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            const result = { results: data.data as T[], success: true };
            if (isSelect) queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
            return result;
          }
        }
      }

      if (normalized.startsWith('select * from posts where slug != ? and status = ?')) {
        const excludeSlug = params[0];
        const queryStatus = params[1] || 'published';
        const endpoint = `${workerUrl}/api/blog?status=${encodeURIComponent(queryStatus)}`;
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            const limitMatch = normalized.match(/limit\s+(\d+)/);
            const limit = limitMatch ? parseInt(limitMatch[1], 10) : 10;
            const filtered = data.data.filter((p: any) => p.slug !== excludeSlug).slice(0, limit);
            const result = { results: filtered as T[], success: true };
            if (isSelect) queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
            return result;
          }
        }
      }

      if (normalized === 'select * from posts where slug = ?' && params[0]) {
        const endpoint = `${workerUrl}/api/blog?slug=${encodeURIComponent(params[0])}`;
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data) {
            const result = { results: [data.data] as T[], success: true };
            if (isSelect) queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
            return result;
          }
        }
      }

      if (normalized === 'select * from products order by id desc' || normalized === 'select * from products where status = ? order by id desc' || normalized === 'select * from products') {
        const endpoint = `${workerUrl}/api/products`;
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.data)) {
            let results = data.data;
            if (params[0] && normalized.includes('where status =')) {
              results = results.filter((p: any) => p.status === params[0]);
            }
            const result = { results: results as T[], success: true };
            if (isSelect) queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
            return result;
          }
        }
      }

      if (normalized === 'select * from products where slug = ?' && params[0]) {
        const endpoint = `${workerUrl}/api/products?slug=${encodeURIComponent(params[0])}`;
        const res = await fetch(endpoint, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data) {
            const result = { results: [data.data] as T[], success: true };
            if (isSelect) queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
            return result;
          }
        }
      }

      if (normalized.includes('from comments')) {
        let endpoint = `${workerUrl}/api/comments`;
        const qParams: string[] = [];
        if (params[0]) qParams.push(`post_id=${encodeURIComponent(params[0])}`);
        if (params[1]) qParams.push(`slug=${encodeURIComponent(params[1])}`);
        if (normalized.includes('status = ?') || normalized.includes('status=?')) {
          const statusParam = params[params.length - 1];
          if (statusParam) qParams.push(`status=${encodeURIComponent(statusParam)}`);
        }
        if (qParams.length > 0) {
          endpoint += `?${qParams.join('&')}`;
        }
        try {
          const res = await fetch(endpoint, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            if (data.success && Array.isArray(data.data)) {
              const result = { results: data.data as T[], success: true };
              if (isSelect) queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
              return result;
            }
          }
        } catch (e) {
          // Continue to generic query proxy or local fallback
        }
      }

      if (normalized.startsWith('select') && normalized.includes('from case_studies') && !normalized.includes('count(*)')) {
        const isById = (normalized.includes('where id =') || normalized.includes('where id=?')) && params[0];
        const endpoint = isById
          ? `${workerUrl}/api/case-studies?id=${encodeURIComponent(params[0])}`
          : `${workerUrl}/api/case-studies`;
        try {
          const res = await fetch(endpoint, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            if (isById && data.success && data.data && !Array.isArray(data.data)) {
              const result = { results: [data.data] as T[], success: true };
              queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
              return result;
            }
            if (data.success && Array.isArray(data.data)) {
              let results = data.data;
              if (params[0] && normalized.includes('where status =')) {
                results = results.filter((cs: any) => cs.status === params[0]);
              } else if (isById) {
                results = results.filter((cs: any) => String(cs.id) === String(params[0]));
              }
              const result = { results: results as T[], success: true };
              queryCache.set(cacheKey, { data: result, timestamp: Date.now() });
              return result;
            }
          }
        } catch (e) {
          // Continue to generic query proxy or local fallback
        }
      }

      // 2. Generic Query Proxy on Worker
      const res = await fetch(`${workerUrl}/api/query`, {
        method: 'POST',
        headers,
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
