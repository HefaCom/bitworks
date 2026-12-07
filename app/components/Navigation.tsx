'use client';

import { usePathname } from 'next/navigation';
import StudioNavShell from './nav/StudioNavShell';

export default function Navigation() {
  const pathname = usePathname();
  const region = pathname?.startsWith('/us') ? 'us' : pathname?.startsWith('/uk') ? 'uk' : undefined;

  return <StudioNavShell region={region} />;
}
