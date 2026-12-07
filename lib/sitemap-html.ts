import type { MetadataRoute } from 'next';
import {
  SITEMAP_SEGMENTS,
  getSitemapSegmentUrls,
  type SitemapSegmentId,
} from '@/lib/sitemap-segments';

const SEGMENT_DESCRIPTIONS: Record<SitemapSegmentId, { title: string; summary: string }> = {
  core: {
    title: 'Core Studio & Locations',
    summary: 'Homepage, About, Team, How We Work, Reviews, Pricing, Audit, Contact & East Africa city hubs',
  },
  'services-offers': {
    title: 'Services, Fixed Sprints & Sub-Pricing',
    summary: 'Kenya flagship services, 15 fixed-price sprints, 14 sub-pricing tiers & local business sites',
  },
  'ngo-me': {
    title: 'NGOs, M&E & Donor Programs',
    summary: 'NGO Hub, Capability Statement, Procurement Guide, M&E solutions & Buyer Guide',
  },
  'us-uk': {
    title: 'US & UK Engineering Squads',
    summary: 'GMT/EST remote product squads, regional pages & international developer rate hubs',
  },
  portfolio: {
    title: 'Case Studies & Portfolio',
    summary: 'Flagship case studies (Penta-O, HaoSwipe, MediConsult, AgriTech) & delivered platforms',
  },
  tools: {
    title: 'Calculators & Diagnostic Utilities',
    summary: 'M-Pesa fees, PAYE payroll, Daraja decoder, eTIMS VAT, sample size & readiness tools',
  },
  'guides-blog': {
    title: 'Comparison Guides & Engineering Blog',
    summary: 'Payment gateway comparisons, VSCU vs OSCU, Kobo vs ODK & technical articles',
  },
  programmatic: {
    title: 'Technical Playbooks & Reference Archive',
    summary: 'Integration playbooks, error docs, vendor benchmarks, cost guides & glossary references',
  },
};

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function shouldServeHtmlSitemap(request: Request): boolean {
  const url = new URL(request.url);
  const fmt = url.searchParams.get('format') || url.searchParams.get('raw');
  if (fmt === 'xml' || fmt === '1' || fmt === 'true') {
    return false;
  }

  const ua = request.headers.get('user-agent') || '';
  if (
    !ua ||
    /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|applebot|ahrefs|semrush|mj12bot|screaming|sitebulb|curl|wget|python|node|undici|axios|postman|insomnia|php|ruby|java|go-http|validator|xml|feed/i.test(
      ua
    )
  ) {
    return false;
  }

  const secFetchDest = (request.headers.get('sec-fetch-dest') || '').toLowerCase();
  const secFetchMode = (request.headers.get('sec-fetch-mode') || '').toLowerCase();
  const accept = (request.headers.get('accept') || '').toLowerCase();

  if (secFetchDest === 'document' && secFetchMode === 'navigate') {
    return true;
  }

  return accept.includes('text/html') && /mozilla|chrome|safari|firefox|edg|opr/i.test(ua);
}

function toOriginRelativeHref(absUrl: string): string {
  const stripped = absUrl.replace(/^https?:\/\/(www\.)?bitworkske\.com/i, '');
  return stripped || '/';
}

const SHARED_STYLES = `
  :root {
    --bg-canvas: #FAFBFD;
    --bg-obsidian: #040914;
    --bg-panel: #050C1B;
    --ink-primary: #071124;
    --ink-muted: #475569;
    --cobalt: #0047AB;
    --emerald: #00C896;
    --gold: #E5A83B;
    --gold-bright: #F3C969;
    --border: #E2E8F0;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: var(--bg-canvas);
    color: var(--ink-primary);
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  .hero {
    background: var(--bg-obsidian);
    color: #ffffff;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    padding: 32px 24px 38px;
  }
  .hero::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
    background-size: 56px 56px;
    pointer-events: none;
  }
  .glow-blue {
    position: absolute;
    top: -120px;
    right: -60px;
    width: 440px;
    height: 440px;
    border-radius: 9999px;
    background: rgba(0, 71, 171, 0.28);
    filter: blur(110px);
    pointer-events: none;
  }
  .glow-green {
    position: absolute;
    bottom: -140px;
    left: -40px;
    width: 340px;
    height: 340px;
    border-radius: 9999px;
    background: rgba(0, 200, 150, 0.14);
    filter: blur(110px);
    pointer-events: none;
  }
  .container {
    max-width: 1200px;
    margin: 0 auto;
    position: relative;
    z-index: 2;
  }
  .topbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 18px;
    margin-bottom: 22px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .brand {
    font-weight: 800;
    font-size: 14px;
    letter-spacing: -0.02em;
    color: #ffffff;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .brand-dot {
    width: 8px;
    height: 8px;
    border-radius: 9999px;
    background: var(--emerald);
    display: inline-block;
  }
  .top-links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .nav-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border-radius: 9999px;
    font-size: 12px;
    font-weight: 600;
    text-decoration: none;
    color: #E2E8F0;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.14);
    transition: all 0.15s ease;
  }
  .nav-pill:hover {
    background: rgba(255,255,255,0.13);
    color: #ffffff;
  }
  .nav-pill-gold {
    background: linear-gradient(90deg, var(--gold), var(--gold-bright));
    color: var(--bg-obsidian);
    border-color: transparent;
    font-weight: 700;
  }
  .nav-pill-gold:hover {
    filter: brightness(1.06);
    color: var(--bg-obsidian);
    background: linear-gradient(90deg, var(--gold), var(--gold-bright));
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 5px 12px;
    border-radius: 9999px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--emerald);
    margin-bottom: 12px;
  }
  h1 {
    font-size: clamp(26px, 3.6vw, 40px);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.08;
    margin-bottom: 10px;
  }
  h1 span { color: var(--gold); }
  .subtitle {
    color: #CBD5E1;
    font-size: 14px;
    max-width: 760px;
  }
  .stats-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 18px;
  }
  .stat-chip {
    padding: 6px 12px;
    border-radius: 8px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.1);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 12px;
    color: #F8FAFC;
  }
  .stat-chip strong { color: var(--gold); }
  .main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 24px 64px;
  }
  .subnav-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
  }
  .segment-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .seg-chip {
    padding: 6px 12px;
    border-radius: 9999px;
    background: #ffffff;
    border: 1px solid var(--border);
    color: var(--ink-primary);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.15s ease;
  }
  .seg-chip:hover {
    border-color: var(--cobalt);
    color: var(--cobalt);
    background: #EFF6FF;
  }
  .seg-chip.active {
    background: var(--ink-primary);
    color: #ffffff;
    border-color: var(--ink-primary);
  }
  .search-input {
    padding: 9px 15px;
    border-radius: 9999px;
    border: 1px solid var(--border);
    background: #ffffff;
    font-size: 13px;
    min-width: 260px;
    outline: none;
    color: var(--ink-primary);
  }
  .search-input:focus {
    border-color: var(--cobalt);
    box-shadow: 0 0 0 3px rgba(0,71,171,0.12);
  }
  .card-table {
    background: #ffffff;
    border: 1px solid var(--border);
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 14px 36px -22px rgba(4,9,20,0.16);
  }
  table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 13px;
  }
  thead th {
    background: #F8FAFC;
    border-bottom: 1px solid var(--border);
    padding: 13px 18px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #475569;
  }
  tbody td {
    padding: 14px 18px;
    border-bottom: 1px solid #F1F5F9;
    vertical-align: middle;
  }
  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover { background: #F5F8FC; }
  .idx-col {
    width: 54px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    color: #94A3B8;
    font-weight: 700;
  }
  .url-link {
    color: var(--ink-primary);
    font-weight: 700;
    text-decoration: none;
    word-break: break-word;
  }
  .url-link:hover {
    color: var(--cobalt);
    text-decoration: underline;
  }
  .sub-meta {
    display: block;
    font-size: 12px;
    color: var(--ink-muted);
    margin-top: 2px;
  }
  .seg-badge {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 9999px;
    background: #EFF6FF;
    border: 1px solid #DBEAFE;
    color: var(--cobalt);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 700;
    margin-right: 8px;
  }
  .count-pill {
    display: inline-block;
    padding: 3px 9px;
    border-radius: 9999px;
    background: #F1F5F9;
    color: var(--ink-primary);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
  }
  .open-btn {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 7px 14px;
    border-radius: 9999px;
    background: var(--ink-primary);
    color: #ffffff;
    text-decoration: none;
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    transition: background 0.15s ease;
  }
  .open-btn:hover { background: var(--cobalt); }
  .date-cell {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 12px;
    color: #64748B;
    white-space: nowrap;
  }
  .footer-note {
    margin-top: 24px;
    font-size: 12px;
    color: #64748B;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
  }
  @media (max-width: 760px) {
    .hero { padding: 22px 16px 26px; }
    .main { padding: 20px 14px 48px; }
    .hide-sm { display: none; }
    thead th, tbody td { padding: 11px 12px; }
    .search-input { width: 100%; }
  }
`;

export function renderSitemapIndexHtml(lastmod: string): string {
  const shortDate = escapeHtml(lastmod.slice(0, 10));
  let totalUrls = 0;

  const rowsHtml = SITEMAP_SEGMENTS.map((seg, idx) => {
    const segEntries = getSitemapSegmentUrls(seg);
    totalUrls += segEntries.length;
    const meta = SEGMENT_DESCRIPTIONS[seg];
    const relHref = `/sitemap/${seg}.xml`;
    return `
      <tr>
        <td class="idx-col">${String(idx + 1).padStart(2, '0')}</td>
        <td>
          <a class="url-link" href="${relHref}">
            <span class="seg-badge">${escapeHtml(seg)}.xml</span>
            <span>${escapeHtml(meta.title)}</span>
          </a>
          <span class="sub-meta">${escapeHtml(meta.summary)}</span>
        </td>
        <td class="hide-sm"><span class="count-pill">${segEntries.length} URLs</span></td>
        <td class="date-cell hide-sm">${shortDate}</td>
        <td>
          <a class="open-btn" href="${relHref}">Open &#8594;</a>
        </td>
      </tr>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BitWorks XML Sitemap Index</title>
  <style>${SHARED_STYLES}</style>
</head>
<body>
  <header class="hero">
    <div class="glow-blue"></div>
    <div class="glow-green"></div>
    <div class="container">
      <div class="topbar">
        <a href="/" class="brand"><span class="brand-dot"></span><span>BitWorks Engineering · XML Sitemap Index</span></a>
        <div class="top-links">
          <a href="/sitemap-index.xml?format=xml" class="nav-pill nav-pill-gold">View Raw XML Feed</a>
          <a href="/" class="nav-pill">Website Home</a>
          <a href="/offers" class="nav-pill">Fixed Sprints</a>
          <a href="/ngo" class="nav-pill">NGOs &amp; M&amp;E</a>
          <a href="/pricing" class="nav-pill">Pricing</a>
        </div>
      </div>
      <div class="eyebrow">XML Sitemap Index · Segmented Search Discovery</div>
      <h1>BitWorks <span>Sitemap Directory</span></h1>
      <p class="subtitle">
        Click any sub-sitemap below to inspect its canonical URLs, search pages inside the segment, or view raw XML for Google Search Console submission.
      </p>
      <div class="stats-row">
        <div class="stat-chip">Sub-Sitemaps: <strong>${SITEMAP_SEGMENTS.length}</strong></div>
        <div class="stat-chip">Total Indexed URLs: <strong>${totalUrls.toLocaleString('en-US')}</strong></div>
        <div class="stat-chip">Canonical Host: <strong>www.bitworkske.com</strong></div>
      </div>
    </div>
  </header>

  <main class="main">
    <div class="card-table">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Sub-Sitemap Segment &amp; Scope</th>
            <th class="hide-sm">URLs</th>
            <th class="hide-sm">Last Modified</th>
            <th>Explore</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
    </div>
    <div class="footer-note">
      <span>BitWorks Software Limited · Westlands, Nairobi</span>
      <span>HTML Sitemap Overview: <a href="/sitemap" style="color: var(--cobalt); font-weight: 600;">/sitemap</a> · Raw XML: <a href="/sitemap-index.xml?format=xml" style="color: var(--cobalt); font-weight: 600;">?format=xml</a></span>
    </div>
  </main>
</body>
</html>`;
}

export function renderSubSitemapHtml(segmentId: SitemapSegmentId, entries: MetadataRoute.Sitemap): string {
  const meta = SEGMENT_DESCRIPTIONS[segmentId];
  const segmentPills = SITEMAP_SEGMENTS.map((seg) => {
    const activeClass = seg === segmentId ? ' active' : '';
    return `<a class="seg-chip${activeClass}" href="/sitemap/${seg}.xml">${escapeHtml(seg)}.xml</a>`;
  }).join('');

  const rowsHtml = entries
    .map((entry, idx) => {
      const relHref = toOriginRelativeHref(entry.url);
      const lastMod =
        entry.lastModified instanceof Date
          ? entry.lastModified.toISOString().slice(0, 10)
          : String(entry.lastModified || '2026-12-07').slice(0, 10);
      return `
        <tr class="url-row">
          <td class="idx-col">${idx + 1}</td>
          <td>
            <a class="url-link" href="${escapeHtml(relHref)}">${escapeHtml(relHref)}</a>
            <span class="sub-meta">${escapeHtml(entry.url)}</span>
          </td>
          <td class="date-cell hide-sm">${escapeHtml(lastMod)}</td>
          <td>
            <a class="open-btn" href="${escapeHtml(relHref)}">Visit &#8594;</a>
          </td>
        </tr>
      `;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(segmentId)}.xml — BitWorks Sitemap</title>
  <style>${SHARED_STYLES}</style>
</head>
<body>
  <header class="hero">
    <div class="glow-blue"></div>
    <div class="glow-green"></div>
    <div class="container">
      <div class="topbar">
        <a href="/sitemap-index.xml" class="brand"><span class="brand-dot"></span><span>BitWorks Sitemaps · ${escapeHtml(segmentId)}.xml</span></a>
        <div class="top-links">
          <a href="/sitemap-index.xml" class="nav-pill nav-pill-gold">&#8592; Back to Main Sitemap Index</a>
          <a href="/sitemap/${escapeHtml(segmentId)}.xml?format=xml" class="nav-pill">View Raw XML</a>
          <a href="/" class="nav-pill">Website Home</a>
        </div>
      </div>
      <div class="eyebrow">Sub-Sitemap Segment · ${escapeHtml(meta.title)}</div>
      <h1>/${escapeHtml(segmentId)}<span>.xml</span></h1>
      <p class="subtitle">${escapeHtml(meta.summary)}</p>
      <div class="stats-row">
        <div class="stat-chip">URLs Visible: <strong id="visible-count">${entries.length}</strong></div>
        <div class="stat-chip">Parent Index: <strong>/sitemap-index.xml</strong></div>
      </div>
    </div>
  </header>

  <main class="main">
    <div class="subnav-strip">
      <div class="segment-chips">
        <a class="seg-chip" href="/sitemap-index.xml">&#8592; Main Index</a>
        ${segmentPills}
      </div>
      <input
        id="url-filter"
        class="search-input"
        type="search"
        placeholder="Filter URLs in ${escapeHtml(segmentId)}.xml..."
        aria-label="Filter URLs in this sub-sitemap"
      />
    </div>

    <div class="card-table">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Page Path &amp; Canonical URL</th>
            <th class="hide-sm">Last Modified</th>
            <th>Open Page</th>
          </tr>
        </thead>
        <tbody id="sitemap-url-rows">
          ${rowsHtml}
        </tbody>
      </table>
    </div>

    <div class="footer-note">
      <span>BitWorks Software Limited · Westlands, Nairobi</span>
      <span>Parent: <a href="/sitemap-index.xml" style="color: var(--cobalt); font-weight: 600;">/sitemap-index.xml</a> · Raw XML: <a href="/sitemap/${escapeHtml(segmentId)}.xml?format=xml" style="color: var(--cobalt); font-weight: 600;">?format=xml</a></span>
    </div>
  </main>

  <script>
    (function () {
      var input = document.getElementById('url-filter');
      var rows = document.querySelectorAll('#sitemap-url-rows .url-row');
      var counter = document.getElementById('visible-count');
      if (!input || !rows.length) return;
      input.addEventListener('input', function () {
        var q = (input.value || '').toLowerCase().trim();
        var shown = 0;
        for (var i = 0; i < rows.length; i++) {
          var text = (rows[i].textContent || '').toLowerCase();
          var match = !q || text.indexOf(q) !== -1;
          rows[i].style.display = match ? '' : 'none';
          if (match) shown++;
        }
        if (counter) counter.textContent = String(shown);
      });
    })();
  </script>
</body>
</html>`;
}
