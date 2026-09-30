// app/admin/products/[id]/page.tsx
'use client';

import React from 'react';
import ProductForm from '../../components/ProductForm';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default function DirectProductEdit({ params }: ProductPageProps) {
  const resolvedParams = React.use(params);
  return <ProductForm productId={resolvedParams.id} />;
}
