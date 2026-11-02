// app/admin/layout.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  LogOut, 
  Menu, 
  X, 
  ShoppingBag, 
  Briefcase, 
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  MessageSquare,
  Image as ImageIcon
} from 'lucide-react';
import { fetchFromApi } from '@/lib/api-client';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const isDev = process.env.NODE_ENV === 'development';

    // 1. In production, always purge any stale or forged localStorage bypass sessions
    if (!isDev && typeof window !== 'undefined') {
      localStorage.removeItem('bitworks_admin_session');
    }

    // 2. Track Auth state
    const devSession = isDev && typeof window !== 'undefined' 
      ? localStorage.getItem('bitworks_admin_session') 
      : null;

    if (devSession) {
      setUser({ email: devSession, displayName: 'Local Dev Admin' });
      setLoading(false);
      // Run admin setup only when authenticated
      fetchFromApi('/api/admin/setup').catch((err) => console.error('DB Check failed:', err));
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      const isAuthRoute = !pathname || pathname === '/admin' || pathname.startsWith('/admin/register') || pathname.startsWith('/admin/forgot-password');
      if (!currentUser && !isAuthRoute) {
        router.push('/admin');
      } else if (currentUser) {
        // Run admin setup only when authenticated
        fetchFromApi('/api/admin/setup').catch((err) => console.error('DB Check failed:', err));
        if (pathname === '/admin') {
          router.push('/admin/dashboard');
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);

  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('bitworks_admin_session');
    }
    await signOut(auth);
    setUser(null);
    router.push('/admin');
  };

  // Clean, professional loading screen during initial verification
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-sans text-slate-800">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin" />
          <div className="text-center">
            <h2 className="text-sm font-bold text-slate-800">Authenticating Portal Access</h2>
            <p className="text-xs text-slate-500 mt-1">Verifying BitWorks administrative session...</p>
          </div>
        </div>
      </div>
    );
  }

  // If not authenticated:
  if (!user) {
    const isAuthRoute = !pathname || pathname === '/admin' || pathname.startsWith('/admin/register') || pathname.startsWith('/admin/forgot-password');
    if (isAuthRoute) {
      return <div className="min-h-screen bg-slate-50 font-sans text-slate-900">{children}</div>;
    }

    // Block protected dashboard content completely while redirecting to login
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center font-sans text-slate-800">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-10 h-10 rounded-full border-3 border-slate-200 border-t-3 border-t-[#0047AB] animate-spin" />
          <div className="text-center">
            <h2 className="text-sm font-bold text-slate-800">Access Restricted</h2>
            <p className="text-xs text-slate-500 mt-1">Redirecting to administrator sign in...</p>
          </div>
        </div>
      </div>
    );
  }

  // Navigation Items
  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'CRM & Pipeline Leads', href: '/admin/crm', icon: Users },
    { name: 'Portfolio Case Studies', href: '/admin/case-studies', icon: Briefcase },
    { name: 'Engineering Blog', href: '/admin/blog', icon: BookOpen },
    { name: 'Discussion Comments', href: '/admin/comments', icon: MessageSquare },
    { name: 'Media & Campaign Gallery', href: '/admin/media', icon: ImageIcon },
    { name: 'Digital Shop Products', href: '/admin/products', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200 h-screen sticky top-0 z-30 shrink-0">
        {/* Brand Header */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-100 bg-white">
          <div className="w-10 h-10 rounded-xl bg-[#0047AB] flex items-center justify-center font-black text-white text-base shadow-sm">
            BW
          </div>
          <div>
            <h1 className="font-black text-[#0B1B3D] text-base tracking-tight leading-tight">BitWorks</h1>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Enterprise Console</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Management Portal
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href !== '/admin/dashboard' && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-bold transition-all
                  ${active 
                    ? 'bg-blue-50 text-[#0047AB] border border-blue-200/80 shadow-xs' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'}`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#0047AB]' : 'text-slate-400'}`} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Live Site Quick Links */}
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 px-1">
            Live Web Surfaces
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            <Link 
              href="/portfolio" 
              target="_blank" 
              className="py-1.5 px-2 rounded-md text-[11px] font-medium bg-white text-slate-600 hover:text-[#0047AB] hover:border-slate-300 border border-slate-200 transition-colors flex items-center justify-center gap-1 shadow-xs"
            >
              <span>Work</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </Link>
            <Link 
              href="/blog" 
              target="_blank" 
              className="py-1.5 px-2 rounded-md text-[11px] font-medium bg-white text-slate-600 hover:text-[#0047AB] hover:border-slate-300 border border-slate-200 transition-colors flex items-center justify-center gap-1 shadow-xs"
            >
              <span>Blog</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </Link>
            <Link 
              href="/shop" 
              target="_blank" 
              className="py-1.5 px-2 rounded-md text-[11px] font-medium bg-white text-slate-600 hover:text-[#0047AB] hover:border-slate-300 border border-slate-200 transition-colors flex items-center justify-center gap-1 shadow-xs"
            >
              <span>Shop</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </Link>
          </div>
        </div>

        {/* User Footer */}
        <div className="p-4 border-t border-slate-200 bg-white space-y-3">
          <div className="flex items-center gap-3 px-1">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-[#0047AB] font-black text-xs flex items-center justify-center uppercase">
              {user?.email?.slice(0, 2) || 'AD'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-slate-900 truncate leading-tight">{user?.email}</p>
              <p className="text-[10px] text-slate-500 font-medium">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 hover:border-red-200 text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs" onClick={() => setSidebarOpen(false)} />
          <aside className="relative flex flex-col w-72 bg-white border-r border-slate-200 h-full p-5 z-10 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0047AB] flex items-center justify-center font-black text-white text-sm">
                  BW
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 text-sm">BitWorks</h2>
                  <span className="text-[10px] text-slate-500 font-semibold uppercase">Admin Portal</span>
                </div>
              </div>
              <button 
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || (item.href !== '/admin/dashboard' && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-all
                      ${active 
                        ? 'bg-blue-50 text-[#0047AB] border border-blue-200' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#0047AB]' : 'text-slate-400'}`} />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="text-xs text-slate-600 px-1 truncate">
                Signed in as <strong className="text-slate-900">{user?.email}</strong>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:bg-red-50 text-xs font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
        {/* Mobile Header Bar */}
        <header className="lg:hidden h-16 bg-white border-b border-slate-200 flex items-center justify-between px-5 sticky top-0 z-30">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0047AB] flex items-center justify-center font-bold text-white text-xs">
              BW
            </div>
            <span className="font-bold text-slate-900 text-sm">BitWorks Console</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </header>

        {/* Content Container */}
        <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
