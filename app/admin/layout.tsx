import type { Metadata } from 'next';
import AdminShell from './components/AdminShell';

export const metadata: Metadata = {
  title: {
    default: 'BitWorks Console | Studio Admin',
    template: '%s | BitWorks Console',
  },
  description: 'Internal BitWorks studio operations, editorial studio, media gallery, and CRM.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
