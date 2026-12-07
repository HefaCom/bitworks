// app/api/admin/media/route.ts
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const WORKER_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://bitworks-backend.haoswipe.workers.dev').replace(/\/$/, '');

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg']);

const ACRONYMS = new Map<string, string>([
  ['ai', 'AI'],
  ['api', 'API'],
  ['ml', 'ML'],
  ['ui', 'UI'],
  ['ux', 'UX'],
  ['seo', 'SEO'],
  ['og', 'OG'],
  ['mpesa', 'M-Pesa'],
  ['daraja', 'Daraja'],
  ['sacco', 'SACCO'],
  ['pwa', 'PWA'],
  ['crm', 'CRM'],
  ['cctv', 'CCTV'],
  ['hvac', 'HVAC'],
  ['sme', 'SME'],
  ['smes', 'SMEs'],
  ['etims', 'eTIMS'],
  ['ngo', 'NGO'],
  ['ngos', 'NGOs'],
  ['vs', 'vs'],
]);

function humanizeFilename(filename: string): string {
  const base = filename.replace(/\.[^/.]+$/, '');
  return base
    .replace(/[_-]+/g, ' ')
    .replace(/(\D)(\d+)$/, '$1 #$2')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) return ACRONYMS.get(lower)!;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

const OG_CATALOG: Record<string, { title: string; category: string; description: string }> = {
  'og-mpesa.jpg': { title: 'M-Pesa & Fintech Solutions', category: 'Social OG Banners', description: 'Daraja 2.0 API, STK Push, B2B settlement, Paybill automation' },
  'og-realestate.jpg': { title: 'Real Estate & Property Portals', category: 'Social OG Banners', description: 'Tenant management, unit listings, rent reconciliation' },
  'og-education.jpg': { title: 'Schools & EdTech Management', category: 'Social OG Banners', description: 'Student fee collection, automated gradebooks, SMS parent portals' },
  'og-retail.jpg': { title: 'Supermarkets & Retail POS', category: 'Social OG Banners', description: 'Barcode scanning, stock ledger, loyalty & inventory synchronization' },
  'og-ecommerce.jpg': { title: 'Direct-to-Consumer E-Commerce', category: 'Social OG Banners', description: 'Fast checkout, inventory ledger, automated order dispatch' },
  'og-healthcare.jpg': { title: 'Hospitals & Clinic EHR Systems', category: 'Social OG Banners', description: 'Patient records, NHIF/SHIF integration, doctor scheduling' },
  'og-saccos.jpg': { title: 'SACCOs & Microfinance Core Banking', category: 'Social OG Banners', description: 'Dividend computation, loan appraisal algorithms, member shares' },
  'og-hospitality.jpg': { title: 'Hotels, Lodges & Fine Dining POS', category: 'Social OG Banners', description: 'Direct booking engines, channel manager, room billings' },
  'og-logistics.jpg': { title: 'Fleet Logistics & Cargo Tracking', category: 'Social OG Banners', description: 'Real-time GPS telemetry, fuel audits, cross-border manifests' },
  'og-agriculture.jpg': { title: 'AgriTech & Farm Cooperatives', category: 'Social OG Banners', description: 'Produce weighbridge telemetry, farmer payout batches' },
  'og-professional.jpg': { title: 'Law Firms & Audit Consultancies', category: 'Social OG Banners', description: 'Matter management, trust accounting, client portals' },
  'og-beauty.jpg': { title: 'Salons, Spas & Wellness Studios', category: 'Social OG Banners', description: 'Stylist commissions, automated deposit bookings, client history' },
  'og-construction.jpg': { title: 'Construction & Civil Engineering', category: 'Social OG Banners', description: 'BOQ cost estimation, equipment logs, site stage billing' },
  'og-nonprofit.jpg': { title: 'NGOs & Donor Grant Operations', category: 'Social OG Banners', description: 'Audit trails, donor compliance, field expense verification' },
  'og-default.jpg': { title: 'BitWorks Enterprise Flagship', category: 'Social OG Banners', description: 'Enterprise engineering, cloud scalability, high-availability architecture' },
};

interface GalleryAssetRecord {
  key: string;
  name: string;
  title: string;
  category: string;
  description: string;
  url: string;
  size: number;
  uploadedAt: string;
  isOgBanner: boolean;
  storage: string;
  deletable: boolean;
}

function scanDirectoryAssets(
  dirPath: string,
  urlPrefix: string,
  keyPrefix: string,
  defaultCategory: string,
  defaultDescription: string,
  storageLabel: string,
  seenUrls: Set<string>,
  items: GalleryAssetRecord[],
  options?: { isOg?: boolean; excludeNames?: Set<string>; deletable?: boolean }
) {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    if (options?.excludeNames?.has(entry.name)) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!IMAGE_EXTENSIONS.has(ext)) continue;

    const fullUrl = `${urlPrefix}/${entry.name}`;
    if (seenUrls.has(fullUrl)) continue;

    const fullPath = path.join(dirPath, entry.name);
    const stat = fs.statSync(fullPath);
    const ogMeta = OG_CATALOG[entry.name];

    seenUrls.add(fullUrl);
    items.push({
      key: `${keyPrefix}/${entry.name}`,
      name: entry.name,
      title: ogMeta?.title || humanizeFilename(entry.name),
      category: ogMeta?.category || defaultCategory,
      description: ogMeta?.description || defaultDescription,
      url: fullUrl,
      size: stat.size,
      uploadedAt: stat.mtime.toISOString(),
      isOgBanner: Boolean(options?.isOg || ogMeta),
      storage: storageLabel,
      deletable: Boolean(options?.deletable),
    });
  }
}

export async function GET(request: Request) {
  try {
    const context = (request as any).context;
    const env = context?.env || process.env;
    const bucket = env?.ASSETS_BUCKET;

    const items: GalleryAssetRecord[] = [];
    const seenUrls = new Set<string>();

    // 1. Cloudflare R2 binding or Worker R2 storage
    if (bucket) {
      const objects = await bucket.list();
      const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || `${WORKER_URL}/api/media/file`;
      for (const obj of objects.objects || []) {
        const key: string = obj.key;
        const filename = key.split('/').pop() || key;
        const ogMeta = OG_CATALOG[filename];
        const url = `${r2PublicUrl}/${key}`;
        seenUrls.add(url);
        items.push({
          key,
          name: filename,
          title: ogMeta?.title || humanizeFilename(filename),
          category: ogMeta?.category || (key.startsWith('og/') ? 'Social OG Banners' : 'Uploaded Media'),
          description: ogMeta?.description || 'Uploaded custom asset stored on Cloudflare R2 CDN',
          url,
          size: obj.size || 0,
          uploadedAt: obj.uploaded ? new Date(obj.uploaded).toISOString() : new Date().toISOString(),
          isOgBanner: Boolean(ogMeta || key.startsWith('og/')),
          storage: 'Cloudflare R2',
          deletable: true,
        });
      }
    } else {
      try {
        const res = await fetch(`${WORKER_URL}/api/media`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.media)) {
            for (const obj of data.media) {
              const key: string = obj.key || obj.name;
              const filename = obj.name || key.split('/').pop() || key;
              const ogMeta = OG_CATALOG[filename];
              const url: string = obj.url;
              if (seenUrls.has(url)) continue;
              seenUrls.add(url);
              items.push({
                key,
                name: filename,
                title: ogMeta?.title || humanizeFilename(filename),
                category: ogMeta?.category || (key.startsWith('og/') ? 'Social OG Banners' : 'Uploaded Media'),
                description: ogMeta?.description || 'Uploaded custom asset synced with Cloudflare R2',
                url,
                size: obj.size || 0,
                uploadedAt: obj.uploaded || new Date().toISOString(),
                isOgBanner: Boolean(ogMeta || key.startsWith('og/')),
                storage: 'Cloudflare R2',
                deletable: true,
              });
            }
          }
        }
      } catch (err: any) {
        console.warn('Could not fetch from remote Cloudflare Worker:', err.message);
      }
    }

    // 2. Scan built-in BitWorks App Gallery collections under /public/images and /public/uploads
    const publicRoot = path.join(process.cwd(), 'public');
    scanDirectoryAssets(
      path.join(publicRoot, 'images', 'blog_hero'),
      '/images/blog_hero',
      'blog_hero',
      'Blog Heroes',
      'Editorial cover artwork bundled in the BitWorks blog hero gallery',
      'App Gallery',
      seenUrls,
      items
    );

    scanDirectoryAssets(
      path.join(publicRoot, 'images', 'og'),
      '/images/og',
      'og',
      'Social OG Banners',
      '1200x630 Open Graph & social share artwork',
      'App Gallery',
      seenUrls,
      items,
      { isOg: true }
    );

    scanDirectoryAssets(
      path.join(publicRoot, 'images', 'business-landings'),
      '/images/business-landings',
      'business-landings',
      'Business Landings',
      'Industry landing page showcase visuals',
      'App Gallery',
      seenUrls,
      items
    );

    scanDirectoryAssets(
      path.join(publicRoot, 'images', 'cases'),
      '/images/cases',
      'cases',
      'Case Studies & UI',
      'Product interface and engineering case study visual',
      'App Gallery',
      seenUrls,
      items
    );

    scanDirectoryAssets(
      path.join(publicRoot, 'images'),
      '/images',
      'showcase',
      'Case Studies & UI',
      'App UI screenshot or marketing showcase asset',
      'App Gallery',
      seenUrls,
      items,
      { excludeNames: new Set(['og-image.png', 'penta-o sacco mobile app.svg']) }
    );

    scanDirectoryAssets(
      path.join(publicRoot, 'uploads'),
      '/uploads',
      'uploads',
      'Uploaded Media',
      'Locally stored uploaded media asset',
      'Local Uploads',
      seenUrls,
      items,
      { deletable: true }
    );

    return NextResponse.json({ success: true, data: items, media: items });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST upload new media file to Cloudflare R2 (or local /public/uploads fallback)
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
    }

    const context = (request as any).context;
    const env = context?.env || process.env;
    const bucket = env?.ASSETS_BUCKET;

    const fileExtension = file.name.split('.').pop() || 'png';
    const folder = (formData.get('folder') as string) || (file.name.startsWith('og-') ? 'og' : 'blog');
    const customName = (formData.get('name') as string) || (formData.get('filename') as string);
    const filename = customName || (file.name.startsWith('og-') ? file.name : `img-${Date.now()}.${fileExtension}`);
    const key = `${folder}/${filename}`;

    if (bucket) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await bucket.put(key, buffer, {
        httpMetadata: {
          contentType: file.type || 'image/jpeg',
        },
      });
      const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL || `${WORKER_URL}/api/media/file`}/${key}`;
      return NextResponse.json({ success: true, url: publicUrl, key, name: filename });
    }

    try {
      const forwardForm = new FormData();
      forwardForm.append('file', file);
      forwardForm.append('folder', folder);
      forwardForm.append('name', filename);

      const res = await fetch(`${WORKER_URL}/api/media`, {
        method: 'POST',
        body: forwardForm,
      });
      const data = await res.json();
      if (data.success) {
        return NextResponse.json(data);
      }
    } catch (e: any) {
      console.warn('Forwarding to Cloudflare Worker failed, falling back locally:', e.message);
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/uploads/${filename}`,
      key: `uploads/${filename}`,
      name: filename,
    });
  } catch (err: any) {
    console.error('File upload error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key') || searchParams.get('filename');

    if (!key) {
      return NextResponse.json({ success: false, error: 'Key is required' }, { status: 400 });
    }

    try {
      await fetch(`${WORKER_URL}/api/media?key=${encodeURIComponent(key)}`, {
        method: 'DELETE',
      });
    } catch {
      // ignore remote error for local cleanup
    }

    if (key.startsWith('uploads/')) {
      const target = path.join(process.cwd(), 'public', key);
      if (fs.existsSync(target)) {
        fs.unlinkSync(target);
      }
    }

    return NextResponse.json({ success: true, message: `Deleted ${key}` });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
