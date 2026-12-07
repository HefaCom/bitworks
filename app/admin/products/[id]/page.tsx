'use client';

import React from 'react';
import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminCanonicalRedirect from '../../components/AdminCanonicalRedirect';

export default function LegacyProductRedirect({ params }: { params: Promise<{ id: string }> }) {
  const resolved = React.use(params);
  return (
    <AdminCanonicalRedirect
      to={ADMIN_ROUTES.productEdit(resolved.id)}
      label="canonical product editor"
    />
  );
}
