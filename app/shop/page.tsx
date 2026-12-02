import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import ShopClient from './ShopClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/shop',
  title: 'Digital Store & Engineering Kits | BitWorks',
  description:
    'Explore BitWorks digital resources, starter developer boilerplates, and SME workflow templates.',
});

export default function ShopPage() {
  return <ShopClient />;
}
