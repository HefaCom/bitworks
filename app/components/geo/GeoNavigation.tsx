'use client';

import StudioNavShell from '../nav/StudioNavShell';

interface GeoNavigationProps {
  region: 'us' | 'uk';
}

export default function GeoNavigation({ region }: GeoNavigationProps) {
  return <StudioNavShell region={region} />;
}
