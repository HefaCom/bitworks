import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import AppCostEstimatorClient from './AppCostEstimatorClient';

export const metadata: Metadata = buildPageMetadata({
  path: '/tools/app-cost-estimator',
  title: 'Website & Mobile App Cost Estimator (KES / USD) | BitWorks',
  description:
    'Estimate realistic build ranges and timelines for Kenyan small business sites, hybrid Web + Mobile platforms, M-Pesa STK Push, and custom software.',
});

export default function AppCostEstimatorPage() {
  return <AppCostEstimatorClient />;
}
