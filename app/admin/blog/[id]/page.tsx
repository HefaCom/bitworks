// app/admin/blog/[id]/page.tsx
'use client';

import React from 'react';
import BlogForm from '../../components/BlogForm';

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default function DirectBlogPostEdit({ params }: PostPageProps) {
  const resolvedParams = React.use(params);
  return <BlogForm postId={resolvedParams.id} />;
}
