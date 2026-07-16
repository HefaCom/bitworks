// app/admin/blog/edit/[id]/page.tsx
'use client';

import React from 'react';
import BlogForm from '../../../components/BlogForm';

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

export default function EditBlogPost({ params }: EditPostPageProps) {
  // In Next.js 15, params is a Promise. We use React.use() to resolve it.
  const resolvedParams = React.use(params);
  return <BlogForm postId={resolvedParams.id} />;
}
