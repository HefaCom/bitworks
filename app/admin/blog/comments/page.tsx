'use client';

import { ADMIN_ROUTES } from '@/lib/admin-routes';
import AdminCanonicalRedirect from '../../components/AdminCanonicalRedirect';

export default function LegacyBlogCommentsRedirect() {
  return <AdminCanonicalRedirect to={ADMIN_ROUTES.comments} label="canonical comments moderation" />;
}
