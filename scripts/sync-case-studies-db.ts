/**
 * Syncs `comparison` specs (`challengeSummary`, `challengePoints`, `solutionSummary`, `solutionPoints`)
 * to `local_db.json`, SQL migration output, and/or remote Cloudflare D1 `bitworks-db` via Worker `/api/query`.
 *
 * Usage:
 *   npx tsx scripts/sync-case-studies-db.ts --local
 *   npx tsx scripts/sync-case-studies-db.ts --emit-sql=backend/migrations/001_case_studies_comparison.sql
 *   npx tsx scripts/sync-case-studies-db.ts --remote --check
 *   npx tsx scripts/sync-case-studies-db.ts --remote [--force]
 */
import fs from 'fs';
import path from 'path';
import {
  Project,
  ProjectComparison,
  parseProjectComparison,
  projects,
  resolveProjectComparison,
  serializeProjectComparison,
} from '../app/data/projects';

const EXTRA_DB_COMPARISONS: Record<string, ProjectComparison> = {
  'qrivo-qr-intelligence-platform': {
    challengeSummary:
      'Traditional QR deployments suffered from rigid static links—once printed on physical structures, packaging, or compliance certificates, updating destinations forced costly reprinting and exposed raw storage origins:',
    challengePoints: [
      'Static QR matrices could not redirect to updated targets or replacement PDF/DOCX assets without reprinting.',
      'Uninspected file uploads risked MIME-spoofing and malicious payload injection without binary signature validation.',
      'Exposed third-party object storage URLs undermined white-label enterprise branding during document delivery.',
      'Lack of row-level tenant isolation, custom domain routing, and automated subscription quota enforcement.',
    ],
    solutionSummary:
      'BitWorks engineered a dynamic QR intelligence and white-label document streaming platform combining sub-250ms edge redirects with multi-tenant PostgreSQL RLS security:',
    solutionPoints: [
      'Base62 short-code redirection engine with sub-250ms edge latency and 100% in-place document replacement.',
      'Binary magic-byte inspection guarding PDF and DOCX assets up to 2MB before serverless streaming (<450ms).',
      'Origin-masking document proxy with Cloudflare DNS custom domain multi-tenancy and PostgreSQL RLS isolation.',
      'Privacy-respecting edge telemetry (country, device, bot traffic) paired with Stripe-metered quota plans.',
    ],
  },
};

function readDotEnvFile(filePath: string): Record<string, string> {
  if (!fs.existsSync(filePath)) return {};
  const result: Record<string, string> = {};
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key) result[key] = val;
  }
  return result;
}

function getWorkerConfig() {
  const rootDir = path.resolve(__dirname, '..');
  const fileVars = {
    ...readDotEnvFile(path.join(rootDir, 'backend', '.dev.vars')),
    ...readDotEnvFile(path.join(rootDir, '.env')),
    ...readDotEnvFile(path.join(rootDir, '.env.local')),
  };

  const workerUrl = (
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    fileVars.NEXT_PUBLIC_BACKEND_URL ||
    'https://bitworks-backend.haoswipe.workers.dev'
  ).replace(/\/$/, '');

  const secretKey = (process.env.PAYSTACK_SECRET_KEY || fileVars.PAYSTACK_SECRET_KEY || '')
    .replace(/^\ufeff/, '')
    .trim();

  return { workerUrl, secretKey };
}

async function runRemoteQuery<T = any>(
  workerUrl: string,
  secretKey: string,
  sql: string,
  params: any[] = []
): Promise<{ success: boolean; results: T[]; error?: string }> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (secretKey) {
    headers['Authorization'] = `Bearer ${secretKey}`;
  }

  const res = await fetch(`${workerUrl}/api/query`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ sql, params }),
  });

  const payload = await res.json().catch(() => ({ success: false, error: `HTTP ${res.status}` }));
  if (!res.ok || !payload.success) {
    throw new Error(payload.error || `Remote query failed with HTTP ${res.status}`);
  }

  return {
    success: true,
    results: (payload.results || []) as T[],
  };
}

function parseJsonArray<T = any>(raw: unknown): T[] {
  if (Array.isArray(raw)) return raw as T[];
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw || '[]');
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function buildComparisonForRow(row: any): ProjectComparison {
  if (EXTRA_DB_COMPARISONS[row.id]) {
    return EXTRA_DB_COMPARISONS[row.id];
  }
  const projectShape: Project = {
    id: row.id,
    title: row.title || row.id,
    category: row.category || 'Engineering',
    description: row.description || '',
    longDescription: row.long_description || row.description || '',
    client: row.client || 'Enterprise Client',
    duration: row.duration || '8 Weeks',
    budget: row.budget || 'Custom Scope',
    liveUrl: row.live_url || '',
    githubUrl: row.github_url || '',
    color: row.color || 'blue',
    technologies: parseJsonArray<string>(row.technologies),
    features: parseJsonArray<string>(row.features),
    results: parseJsonArray(row.results),
    images: parseJsonArray<string>(row.images),
  };
  return resolveProjectComparison(projectShape);
}

function syncLocalJson(force: boolean) {
  const dbPath = path.resolve(__dirname, '..', 'local_db.json');
  const db = fs.existsSync(dbPath) ? JSON.parse(fs.readFileSync(dbPath, 'utf8')) : { case_studies: [] };
  db.case_studies = db.case_studies || [];

  let inserted = 0;
  let updated = 0;

  for (const proj of projects) {
    const serialized = serializeProjectComparison(proj.comparison);
    const idx = db.case_studies.findIndex((c: any) => c.id === proj.id);
    if (idx === -1) {
      db.case_studies.push({
        id: proj.id,
        title: proj.title,
        category: proj.category,
        description: proj.description,
        long_description: proj.longDescription || proj.description,
        client: proj.client || 'Enterprise Client',
        duration: proj.duration || '8 Weeks',
        budget: proj.budget || 'Custom Engineering',
        live_url: proj.liveUrl || '',
        github_url: proj.githubUrl || '',
        color: proj.color || 'blue',
        icon_name: 'Globe',
        technologies: JSON.stringify(proj.technologies || []),
        features: JSON.stringify(proj.features || []),
        results: JSON.stringify(proj.results || []),
        comparison: serialized,
        images: JSON.stringify(proj.images || []),
        featured: 1,
        status: 'published',
        created_at: new Date().toISOString(),
      });
      inserted++;
    } else if (force || !parseProjectComparison(db.case_studies[idx].comparison)) {
      db.case_studies[idx] = { ...db.case_studies[idx], comparison: serialized };
      updated++;
    }
  }

  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
  console.log(`[local_db.json] Synced: ${updated} updated, ${inserted} inserted (total=${db.case_studies.length}).`);
}

async function syncRemoteD1(checkOnly: boolean, force: boolean) {
  const { workerUrl, secretKey } = getWorkerConfig();
  if (!secretKey) {
    throw new Error('PAYSTACK_SECRET_KEY is not set in env or backend/.dev.vars');
  }

  console.log(`[remote D1] Inspecting case_studies schema via ${workerUrl}/api/query...`);
  const schemaRes = await runRemoteQuery<{ sql: string }>(
    workerUrl,
    secretKey,
    "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'case_studies'",
    []
  );

  const tableSql = schemaRes.results[0]?.sql || '';
  const hasComparisonCol = /\bcomparison\b/i.test(tableSql);
  console.log(`[remote D1] case_studies table exists=${Boolean(tableSql)}, has comparison column=${hasComparisonCol}`);

  if (!hasComparisonCol) {
    if (checkOnly) {
      console.log('[remote D1] Check-only: comparison column needs ALTER TABLE migration.');
    } else {
      await runRemoteQuery(workerUrl, secretKey, 'ALTER TABLE case_studies ADD COLUMN comparison TEXT', []);
      console.log('[remote D1] Added comparison TEXT column to case_studies.');
    }
  }

  const rowsRes = await runRemoteQuery<any>(workerUrl, secretKey, 'SELECT * FROM case_studies', []);
  const existingRows = rowsRes.results || [];
  console.log(`[remote D1] Found ${existingRows.length} case_studies rows in Cloudflare D1.`);

  if (checkOnly) {
    const missingCount = existingRows.filter((r: any) => !parseProjectComparison(r.comparison)).length;
    console.log(`[remote D1] Rows without comparison data: ${missingCount}/${existingRows.length}`);
    return;
  }

  let updated = 0;
  let inserted = 0;
  const existingIds = new Set(existingRows.map((r: any) => r.id));

  for (const row of existingRows) {
    const alreadyHasComparison = Boolean(parseProjectComparison(row.comparison));
    if (!force && alreadyHasComparison) continue;

    const comparison = buildComparisonForRow(row);
    const serialized = serializeProjectComparison(comparison);
    await runRemoteQuery(workerUrl, secretKey, 'UPDATE case_studies SET comparison = ? WHERE id = ?', [
      serialized,
      row.id,
    ]);
    updated++;
  }

  for (const proj of projects) {
    if (existingIds.has(proj.id)) continue;
    await runRemoteQuery(
      workerUrl,
      secretKey,
      `INSERT INTO case_studies (id, title, category, description, long_description, client, duration, budget, live_url, github_url, color, icon_name, technologies, features, results, comparison, images, featured, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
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
        serializeProjectComparison(proj.comparison),
        JSON.stringify(proj.images || []),
        1,
        'published',
        new Date().toISOString(),
      ]
    );
    inserted++;
  }

  console.log(`[remote D1] Complete: ${updated} updated, ${inserted} inserted.`);
}

function escapeSqlString(value: string): string {
  return value.replace(/'/g, "''");
}

function emitSqlMigration(outPath?: string) {
  const lines: string[] = [
    '-- Step 1 (run once if comparison column does not yet exist):',
    '-- ALTER TABLE case_studies ADD COLUMN comparison TEXT;',
    '',
    '-- Step 2: Populate tailored Operational Challenge vs. Engineered Solution specs:',
  ];

  for (const proj of projects) {
    const serialized = serializeProjectComparison(proj.comparison);
    lines.push(
      `UPDATE case_studies SET comparison = '${escapeSqlString(serialized)}' WHERE id = '${escapeSqlString(proj.id)}';`
    );
  }

  for (const [id, comp] of Object.entries(EXTRA_DB_COMPARISONS)) {
    const serialized = serializeProjectComparison(comp);
    lines.push(
      `UPDATE case_studies SET comparison = '${escapeSqlString(serialized)}' WHERE id = '${escapeSqlString(id)}';`
    );
  }

  const sql = lines.join('\n') + '\n';
  if (outPath) {
    const resolved = path.resolve(process.cwd(), outPath);
    fs.mkdirSync(path.dirname(resolved), { recursive: true });
    fs.writeFileSync(resolved, sql, 'utf8');
    console.log(`[emit-sql] Wrote ${projects.length + Object.keys(EXTRA_DB_COMPARISONS).length} UPDATE statements to ${outPath}`);
  } else {
    process.stdout.write(sql);
  }
}

async function main() {
  const rawArgs = process.argv.slice(2);
  const args = new Set(rawArgs);
  const emitSqlArg = rawArgs.find((a) => a === '--emit-sql' || a.startsWith('--emit-sql='));
  const doLocal = args.has('--local') || (!args.has('--remote') && !emitSqlArg);
  const doRemote = args.has('--remote');
  const checkOnly = args.has('--check');
  const force = args.has('--force');

  if (doLocal) {
    syncLocalJson(force);
  }
  if (emitSqlArg) {
    const outPath = emitSqlArg.includes('=') ? emitSqlArg.split('=')[1] : undefined;
    emitSqlMigration(outPath);
  }
  if (doRemote) {
    await syncRemoteD1(checkOnly, force);
  }
}

main().catch((err) => {
  console.error('Sync failed:', err.message);
  process.exit(1);
});
