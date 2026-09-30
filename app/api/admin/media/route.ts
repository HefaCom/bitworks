// app/api/admin/media/route.ts
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const WORKER_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'https://bitworks-backend.haoswipe.workers.dev').replace(/\/$/, '');

// Known OG Banner metadata definitions for marketing & campaign categorization
const OG_CATALOG: Record<string, { title: string; category: string; description: string }> = {
  'og-mpesa.jpg': { title: 'M-Pesa & Fintech Solutions', category: 'Fintech & Payments', description: 'Daraja 2.0 API, STK Push, B2B settlement, Paybill automation' },
  'og-realestate.jpg': { title: 'Real Estate & Property Portals', category: 'Real Estate', description: 'Tenant management, unit listings, rent reconciliation' },
  'og-education.jpg': { title: 'Schools & EdTech Management', category: 'Education', description: 'Student fee collection, automated gradebooks, SMS parent portals' },
  'og-retail.jpg': { title: 'Supermarkets & Retail POS', category: 'Retail & POS', description: 'Barcode scanning, stock ledger, loyalty & inventory synchronization' },
  'og-ecommerce.jpg': { title: 'Direct-to-Consumer E-Commerce', category: 'E-Commerce', description: 'Fast checkout, inventory ledger, automated order dispatch' },
  'og-healthcare.jpg': { title: 'Hospitals & Clinic EHR Systems', category: 'Healthcare', description: 'Patient records, NHIF/SHIF integration, doctor scheduling' },
  'og-saccos.jpg': { title: 'SACCOs & Microfinance Core Banking', category: 'SACCOs & Microfinance', description: 'Dividend computation, loan appraisal algorithms, member shares' },
  'og-hospitality.jpg': { title: 'Hotels, Lodges & Fine Dining POS', category: 'Hospitality', description: 'Direct booking engines, channel manager, room billings' },
  'og-logistics.jpg': { title: 'Fleet Logistics & Cargo Tracking', category: 'Logistics & Supply Chain', description: 'Real-time GPS telemetry, fuel audits, cross-border manifests' },
  'og-agriculture.jpg': { title: 'AgriTech & Farm Cooperatives', category: 'Agriculture & AgriTech', description: 'Produce weighbridge telemetry, farmer payout batches' },
  'og-professional.jpg': { title: 'Law Firms & Audit Consultancies', category: 'Professional Services', description: 'Matter management, trust accounting, client portals' },
  'og-beauty.jpg': { title: 'Salons, Spas & Wellness Studios', category: 'Beauty & Wellness', description: 'Stylist commissions, automated deposit bookings, client history' },
  'og-construction.jpg': { title: 'Construction & Civil Engineering', category: 'Construction', description: 'BOQ cost estimation, equipment logs, site stage billing' },
  'og-nonprofit.jpg': { title: 'NGOs & Donor Grant Operations', category: 'Nonprofits & NGOs', description: 'Audit trails, donor compliance, field expense verification' },
  'og-default.jpg': { title: 'BitWorks Enterprise Flagship', category: 'Core Brand', description: 'Enterprise engineering, cloud scalability, high-availability architecture' },
};

// GET list of media files from Cloudflare R2 with fallback
export async function GET(request: Request) {
  try {
    const context = (request as any).context;
    const env = context?.env || process.env;
    const bucket = env?.ASSETS_BUCKET;

    let items: any[] = [];

    // 1. Direct Cloudflare R2 binding (if deployed on Cloudflare Pages)
    if (bucket) {
      const objects = await bucket.list();
      const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || `${WORKER_URL}/api/media/file`;
      
      items = objects.objects.map((obj: any) => {
        const key = obj.key;
        const filename = key.split('/').pop() || key;
        const catalogMeta = OG_CATALOG[filename];
        return {
          key: obj.key,
          name: filename,
          title: catalogMeta?.title || filename,
          category: catalogMeta?.category || (key.startsWith('og/') ? 'Social OG Banners' : 'General Media'),
          description: catalogMeta?.description || '',
          url: `${r2PublicUrl}/${obj.key}`,
          size: obj.size,
          uploadedAt: obj.uploaded,
          isOgBanner: !!catalogMeta || key.startsWith('og/'),
          storage: 'Cloudflare R2'
        };
      });
    } else {
      // 2. Query the remote Cloudflare Worker API
      try {
        const res = await fetch(`${WORKER_URL}/api/media`, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.media)) {
            items = data.media.map((obj: any) => {
              const filename = obj.name || obj.key.split('/').pop() || obj.key;
              const catalogMeta = OG_CATALOG[filename];
              return {
                key: obj.key,
                name: filename,
                title: catalogMeta?.title || filename,
                category: catalogMeta?.category || (obj.key.startsWith('og/') ? 'Social OG Banners' : 'General Media'),
                description: catalogMeta?.description || '',
                url: obj.url,
                size: obj.size,
                uploadedAt: obj.uploaded,
                isOgBanner: !!catalogMeta || obj.key.startsWith('og/'),
                storage: 'Cloudflare R2'
              };
            });
          }
        }
      } catch (err: any) {
        console.warn('Could not fetch from remote Cloudflare Worker:', err.message);
      }
    }

    // 3. Merge local OG images from /public/images/og if any are missing from the list
    const ogDir = path.join(process.cwd(), 'public', 'images', 'og');
    if (fs.existsSync(ogDir)) {
      const localOgFiles = fs.readdirSync(ogDir).filter(f => f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.webp'));
      for (const f of localOgFiles) {
        const alreadyExists = items.some(item => item.name === f || item.key.endsWith(f));
        if (!alreadyExists) {
          const stat = fs.statSync(path.join(ogDir, f));
          const catalogMeta = OG_CATALOG[f];
          items.push({
            key: `og/${f}`,
            name: f,
            title: catalogMeta?.title || f,
            category: catalogMeta?.category || 'Social OG Banners',
            description: catalogMeta?.description || '',
            url: `/images/og/${f}`,
            size: stat.size,
            uploadedAt: stat.mtime.toISOString(),
            isOgBanner: true,
            storage: 'Local Static & R2 Mirrored'
          });
        }
      }
    }

    return NextResponse.json({ success: true, data: items, media: items });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST upload new media file to Cloudflare R2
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
    const customName = formData.get('name') as string || formData.get('filename') as string;
    const filename = customName || (file.name.startsWith('og-') ? file.name : `img-${Date.now()}.${fileExtension}`);
    const key = `${folder}/${filename}`;

    // 1. If Direct R2 Binding exists
    if (bucket) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      await bucket.put(key, buffer, {
        httpMetadata: {
          contentType: file.type || 'image/jpeg',
        }
      });
      const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL || `${WORKER_URL}/api/media/file`}/${key}`;
      return NextResponse.json({ success: true, url: publicUrl, key, name: filename });
    }

    // 2. Forward to Cloudflare Worker R2 API
    try {
      const forwardForm = new FormData();
      forwardForm.append('file', file);
      forwardForm.append('folder', folder);
      forwardForm.append('name', filename);

      const res = await fetch(`${WORKER_URL}/api/media`, {
        method: 'POST',
        body: forwardForm
      });
      const data = await res.json();
      if (data.success) {
        return NextResponse.json(data);
      }
    } catch (e: any) {
      console.warn('Forwarding to Cloudflare Worker failed, falling back locally:', e.message);
    }

    // 3. Local fallback saving to /public/uploads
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
      name: filename
    });
  } catch (err: any) {
    console.error('File upload error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// DELETE media file
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const key = searchParams.get('key') || searchParams.get('filename');

    if (!key) {
      return NextResponse.json({ success: false, error: 'Key is required' }, { status: 400 });
    }

    // Call Cloudflare worker DELETE
    try {
      await fetch(`${WORKER_URL}/api/media?key=${encodeURIComponent(key)}`, {
        method: 'DELETE'
      });
    } catch (e) {
      // ignore
    }

    return NextResponse.json({ success: true, message: `Deleted ${key}` });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
