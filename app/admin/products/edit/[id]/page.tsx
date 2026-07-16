// app/admin/products/edit/[id]/page.tsx
'use client';

import React from 'react';
import ProductForm from '../../../components/ProductForm';

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default function EditProduct({ params }: EditProductPageProps) {
  // In Next.js 15, params is a Promise. We use React.use() to resolve it.
  const resolvedParams = React.use(params);
  return <ProductForm productId={resolvedParams.id} />;
}
