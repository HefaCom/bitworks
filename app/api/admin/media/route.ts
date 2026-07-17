// app/api/admin/media/route.ts
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// GET list of local media files
export async function GET() {
  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      return NextResponse.json({ success: true, data: [] });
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

    return NextResponse.json({ success: true, data: files });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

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
    
    // Check if Cloudflare R2 bucket binding is available
    const env = (process.env as any);
    const bucket = env.ASSETS_BUCKET;

    if (bucket) {
      // 1. Production: Upload to Cloudflare R2
      // R2 put parameters: bucket.put(key, value, options)
      await bucket.put(`blog/${filename}`, buffer, {
        httpMetadata: {
          contentType: file.type,
        }
      });
      
      // Compute the public R2 domain url (configured in Cloudflare Dashboard)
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
