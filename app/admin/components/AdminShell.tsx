'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { onAuthStateChanged, signOut } from 'firebase/auth';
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
  MessageSquare,
  Image as ImageIcon,
  Plus,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { auth } from '@/lib/firebase';
import { fetchFromApi } from '@/lib/api-client';
import { ADMIN_ROUTES } from '@/lib/admin-routes';

interface NavGroup {
  label: string;
  items: {
    name: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: '01 / Overview',
    items: [
      { name: 'Dashboard', href: ADMIN_ROUTES.dashboard, icon: LayoutDashboard },
      { name: 'CRM & Pipeline', href: ADMIN_ROUTES.crm, icon: Users },
    ],
  },
  {
    label: '02 / Editorial',
    items: [
      { name: 'Engineering Blog', href: ADMIN_ROUTES.blog, icon: BookOpen },
      { name: 'App Visual Gallery', href: ADMIN_ROUTES.media, icon: ImageIcon },
      { name: 'Comments', href: ADMIN_ROUTES.comments, icon: MessageSquare },
    ],
  },
  {
    label: '03 / Delivery & Store',
    items: [
      { name: 'Case Studies', href: ADMIN_ROUTES.caseStudies, icon: Briefcase },
      { name: 'Shop Products', href: ADMIN_ROUTES.products, icon: ShoppingBag },
    ],
  },
];

const SEGMENT_LABELS: Record<string, string> = {
  admin: 'Console',
  dashboard: 'Dashboard',
  crm: 'CRM & Pipeline',
  blog: 'Blog',
  media: 'Gallery',
  comments: 'Comments',
  'case-studies': 'Case Studies',
  products: 'Products',
  new: 'New',
  edit: 'Edit',
};

function buildBreadcrumbs(pathname: string) {
  const parts = (pathname || '/admin/dashboard').split('/').filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [];

  parts.forEach((seg, idx) => {
    const isLast = idx === parts.length - 1;
    const prev = parts[idx - 1];
    // Skip raw intermediate 'edit' segment as a standalone link; keep readable trail
    if (seg === 'edit') return;

    const fullHref = `/${parts.slice(0, idx + 1).join('/')}`;
    const label =
      seg === 'admin'
        ? 'Console'
        : SEGMENT_LABELS[seg] ||
          (prev === 'edit' ? `#${seg}` : decodeURIComponent(seg));

    crumbs.push({
      label,
      href: isLast ? undefined : seg === 'admin' ? ADMIN_ROUTES.dashboard : fullHref,
    });
  });

  return crumbs;
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname() || '';

  const isAuthRoute =
    !pathname ||
    pathname === ADMIN_ROUTES.login ||
    pathname.startsWith(ADMIN_ROUTES.register) ||
    pathname.startsWith(ADMIN_ROUTES.forgotPassword);

  useEffect(() => {
    const isDev = process.env.NODE_ENV === 'development';

    if (!isDev && typeof window !== 'undefined') {
      localStorage.removeItem('bitworks_admin_session');
    }

    const devSession =
      isDev && typeof window !== 'undefined'
        ? localStorage.getItem('bitworks_admin_session')
        : null;

    if (devSession) {
      setUser({ email: devSession, displayName: 'Local Dev Admin' });
      setLoading(false);
      fetchFromApi('/api/admin/setup').catch((err) => console.error('DB Check failed:', err));
      if (pathname === ADMIN_ROUTES.login) {
        router.replace(ADMIN_ROUTES.dashboard);
      }
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (!currentUser && !isAuthRoute) {
        router.replace(ADMIN_ROUTES.login);
      } else if (currentUser) {
        fetchFromApi('/api/admin/setup').catch((err) => console.error('DB Check failed:', err));
        if (pathname === ADMIN_ROUTES.login) {
          router.replace(ADMIN_ROUTES.dashboard);
        }
      }
    });

    return () => unsubscribe();
  }, [pathname, isAuthRoute, router]);

  useEffect(() => {
    setCreateMenuOpen(false);
    setSidebarOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('bitworks_admin_session');
    }
    await signOut(auth);
    setUser(null);
    router.replace(ADMIN_ROUTES.login);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFBFD] flex flex-col items-center justify-center font-sans text-[#071124]">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-9 h-9 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
          <div className="text-center">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#071124] font-bold">
              Verifying Session
            </h2>
            <p className="text-xs text-slate-500 mt-1">Connecting BitWorks console workspace...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (isAuthRoute) {
      return <div className="min-h-screen bg-[#040914] font-sans text-white">{children}</div>;
    }

    return (
      <div className="min-h-screen bg-[#FAFBFD] flex flex-col items-center justify-center font-sans text-[#071124]">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-9 h-9 rounded-full border-2 border-slate-200 border-t-[#071124] animate-spin" />
          <p className="text-xs text-slate-500">Redirecting to administrator sign in...</p>
        </div>
      </div>
    );
  }

  const crumbs = buildBreadcrumbs(pathname);

  const isNavItemActive = (href: string) => {
    if (href === ADMIN_ROUTES.dashboard) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const renderSidebarNav = () => (
    <nav className="flex-1 px-3.5 py-5 space-y-6 overflow-y-auto" aria-label="Console Navigation">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="space-y-1">
          <div className="px-3 pb-1.5 text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-400">
            {group.label}
          </div>
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-[#050C1B] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-[#071124]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'text-[#E5A83B]' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{item.name}</span>
                </span>
                {active && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00C896] shrink-0" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-[#071124] font-sans flex">
      {/* Desktop Minimalist Rail */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200/80 h-screen sticky top-0 z-30 shrink-0">
        {/* Brand */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-200/80">
          <Link href={ADMIN_ROUTES.dashboard} className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-32 h-8">
              <Image
                src="/images/branding/logo-navbar.png"
                alt="BitWorks"
                fill
                sizes="128px"
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
            Studio
          </span>
        </div>

        {renderSidebarNav()}

        {/* Live Web Surfaces */}
        <div className="px-4 py-3 border-t border-slate-200/80 bg-[#FAFBFD]">
          <span className="text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-widest block mb-2">
            Live Surfaces
          </span>
          <div className="grid grid-cols-4 gap-1">
            {[
              { label: 'Home', href: '/' },
              { label: 'Work', href: '/portfolio' },
              { label: 'Blog', href: '/blog' },
              { label: 'Shop', href: '/shop' },
            ].map((ext) => (
              <Link
                key={ext.href}
                href={ext.href}
                target="_blank"
                className="py-1.5 px-1 rounded-lg text-[11px] font-medium bg-white text-slate-600 hover:text-[#0047AB] border border-slate-200/80 transition-colors flex items-center justify-center gap-1"
              >
                <span>{ext.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Account Footer */}
        <div className="p-4 border-t border-slate-200/80 bg-white space-y-2.5">
          <div className="flex items-center gap-2.5 px-1">
            <div className="w-8 h-8 rounded-full bg-[#050C1B] text-[#E5A83B] font-mono font-bold text-xs flex items-center justify-center uppercase shrink-0">
              {user?.email?.slice(0, 2) || 'AD'}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#071124] truncate">{user?.email}</p>
              <p className="text-[10px] font-mono text-emerald-700 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00C896]" aria-hidden="true" />
                <span>Authenticated</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-700 hover:bg-rose-50 hover:border-rose-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#040914]/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex flex-col w-72 bg-white border-r border-slate-200 h-full z-10 shadow-2xl">
            <div className="h-16 px-5 border-b border-slate-200/80 flex items-center justify-between">
              <div className="relative w-32 h-8">
                <Image
                  src="/images/branding/logo-navbar.png"
                  alt="BitWorks"
                  fill
                  sizes="128px"
                  className="object-contain object-left"
                />
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close console menu"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#071124] hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {renderSidebarNav()}

            <div className="p-4 border-t border-slate-200 space-y-2.5">
              <div className="text-xs text-slate-600 truncate px-1">{user?.email}</div>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-700 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Minimal Top Bar */}
        <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-5 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open console navigation"
              className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs min-w-0 overflow-hidden">
              {crumbs.map((c, idx) => (
                <React.Fragment key={`${c.label}-${idx}`}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" aria-hidden="true" />}
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="text-slate-500 hover:text-[#0047AB] font-medium truncate transition-colors"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-[#071124] font-bold truncate">{c.label}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href={ADMIN_ROUTES.media}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:border-[#0047AB]/50 text-xs font-semibold text-slate-700 hover:text-[#0047AB] transition-colors"
            >
              <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>App Gallery</span>
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setCreateMenuOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#071124] hover:bg-[#0047AB] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
                <span>Create</span>
                <ChevronDown className="w-3 h-3 opacity-75" aria-hidden="true" />
              </button>

              {createMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-40">
                  <Link
                    href={ADMIN_ROUTES.blogNew}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#071124] hover:bg-[#FAFBFD] hover:text-[#0047AB]"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#0047AB]" aria-hidden="true" />
                    <span>New Blog Article</span>
                  </Link>
                  <Link
                    href={ADMIN_ROUTES.caseStudyNew}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#071124] hover:bg-[#FAFBFD] hover:text-[#0047AB]"
                  >
                    <Briefcase className="w-3.5 h-3.5 text-[#00C896]" aria-hidden="true" />
                    <span>New Case Study</span>
                  </Link>
                  <Link
                    href={ADMIN_ROUTES.productNew}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#071124] hover:bg-[#FAFBFD] hover:text-[#0047AB]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#E5A83B]" aria-hidden="true" />
                    <span>New Shop Product</span>
                  </Link>
                  <div className="my-1 border-t border-slate-100" />
                  <Link
                    href="/"
                    target="_blank"
                    className="flex items-center justify-between px-4 py-2 text-xs font-medium text-slate-500 hover:text-[#071124] hover:bg-[#FAFBFD]"
                  >
                    <span>Open Live Website</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
