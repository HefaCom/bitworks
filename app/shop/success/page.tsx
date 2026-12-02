import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import ShopSuccessClient from './ShopSuccessClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/shop/success',
  title: 'Order Confirmation | BitWorks Store',
  description: 'Verify your digital purchase and access your order receipt.',
  robots: { index: false, follow: false },
});

export default function ShopSuccessPage() {
  return <ShopSuccessClient />;
}
