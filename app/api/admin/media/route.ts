// app/api/admin/media/route.ts
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// GET list of local or R2 media files
export async function GET(request: Request) {
  try {
    const context = (request as any).context;
    const env = context?.env || process.env;
    const bucket = env?.ASSETS_BUCKET;

    if (bucket) {
      // List from Cloudflare R2
      const objects = await bucket.list({ prefix: 'blog/' });
      const r2PublicUrl = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || 'https://assets.bitworkske.com';
      
      const files = objects.objects.map((obj: any) => ({
        name: obj.key.replace('blog/', ''),
        url: `${r2PublicUrl}/${obj.key}`,
        size: obj.size,
        uploadedAt: obj.uploaded
      }));
      
      return NextResponse.json({ success: true, data: files, media: files });
    }

    // Local fs fallback
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      return NextResponse.json({ success: true, data: [], media: [] });
    }

    const files = fs.readdirSync(uploadDir).map((filename) => {
      const filePath = path.join(uploadDir, filename);
      const stat = fs.statSync(filePath);
      return {
        name: filename,
        url: `/uploads/${filename}`,
        size: stat.size,
        uploadedAt: stat.mtime
      };
    });

    return NextResponse.json({ success: true, data: files, media: files });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

// POST upload new media file to R2 or Local folder
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create a unique filename
    const fileExtension = file.name.split('.').pop() || 'png';
    const filename = `img-${Date.now()}.${fileExtension}`;
    
    // Check Cloudflare Page context bindings
    const context = (request as any).context;
    const env = context?.env || process.env;
    const bucket = env?.ASSETS_BUCKET;

    if (bucket) {
      // 1. Production: Upload to Cloudflare R2
      await bucket.put(`blog/${filename}`, buffer, {
        httpMetadata: {
          contentType: file.type,
        }
      });
      
      const publicUrl = `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL || 'https://assets.bitworkske.com'}/blog/${filename}`;
      
      return NextResponse.json({
        success: true,
        url: publicUrl
      });
    } else {
      // 2. Local Fallback: Save to public/uploads directory
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, buffer);

      const localUrl = `/uploads/${filename}`;
      
      return NextResponse.json({
        success: true,
        url: localUrl
      });
    }
  } catch (err: any) {
    console.error('File upload error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
