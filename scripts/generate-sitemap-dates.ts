import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import { canonicalServices } from '../lib/services-data';
import { cities } from '../app/data/cities';
import { getHireDeveloperSlugs } from '../app/data/hire-developers/registry';
import { getCustomLandingSlugs, getUsUkEligibleSlugs } from '../app/data/custom-landings/registry';

const baseUrl = 'https://www.bitworkske.com';

function getGitDate(filePath: string, fallbackDate: string = '2026-09-21T00:00:00Z'): string {
  try {
    const stdout = execSync(`git log -1 --format="%cI" -- "${filePath}"`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim();
    if (stdout && stdout.length > 0) {
      return stdout;
    }
  } catch {
    // git not available or untracked
  }
  return fallbackDate;
}

export function generateSitemapDates(): Record<string, string> {
  const dates: Record<string, string> = {};

  // 1. Core static pages
  const staticFileMap: Record<string, string> = {
    '/': 'app/page.tsx',
    '/about': 'app/about/page.tsx',
    '/services': 'app/services/page.tsx',
    '/portfolio': 'app/portfolio/page.tsx',
    '/blog': 'app/blog/page.tsx',
    '/contact': 'app/contact/page.tsx',
    '/tools': 'app/tools/page.tsx',
    '/tools/mpesa-fee-calculator': 'app/tools/mpesa-fee-calculator/page.tsx',
    '/tools/payroll-calculator': 'app/tools/payroll-calculator/page.tsx',
    '/tools/daraja-error-decoder': 'app/tools/daraja-error-decoder/page.tsx',
    '/build': 'app/build/page.tsx',
    '/errors': 'app/errors/page.tsx',
    '/compare': 'app/compare/page.tsx',
    '/cost': 'app/cost/page.tsx',
    '/compliance': 'app/compliance/page.tsx',
    '/glossary': 'app/glossary/page.tsx',
    '/industries': 'app/industries/page.tsx',
    '/us': 'app/us/page.tsx',
    '/uk': 'app/uk/page.tsx',
  };

  for (const [route, file] of Object.entries(staticFileMap)) {
    dates[route] = getGitDate(file, '2026-09-21T12:00:00Z');
  }

  // 2. Canonical services
  const servicesFileDate = getGitDate('app/data/services.ts', '2026-09-21T12:00:00Z');
  for (const service of canonicalServices) {
    dates[`/services/${service.id}`] = servicesFileDate;
  }

  // 3. City pages
  const citiesFileDate = getGitDate('app/data/cities.ts', '2026-09-21T12:00:00Z');
  for (const service of canonicalServices) {
    for (const city of cities) {
      dates[`/${service.id}/${city.slug}`] = citiesFileDate;
    }
  }

  // 4. Hire developer pages
  const hireDataDate = getGitDate('app/data/hire-developers/pages-data.json', '2026-09-22T12:00:00Z');
  for (const slug of getHireDeveloperSlugs()) {
    dates[`/${slug}`] = hireDataDate;
    dates[`/us/${slug}`] = hireDataDate;
    dates[`/uk/${slug}`] = hireDataDate;
  }

  // 5. Custom industry landing pages
  const customDataDate = getGitDate('app/data/custom-landings/pages-data.json', '2026-09-30T10:00:00Z');
  const usUkEligible = new Set(getUsUkEligibleSlugs());
  for (const slug of getCustomLandingSlugs()) {
    dates[`/${slug}`] = customDataDate;
    if (usUkEligible.has(slug)) {
      dates[`/us/${slug}`] = customDataDate;
      dates[`/uk/${slug}`] = customDataDate;
    }
  }

  const outputPath = path.resolve(__dirname, '../lib/sitemap-dates.json');
  fs.writeFileSync(outputPath, JSON.stringify(dates, null, 2), 'utf8');
  console.log(`Generated sitemap dates for ${Object.keys(dates).length} URLs -> ${outputPath}`);
  return dates;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateSitemapDates();
}
