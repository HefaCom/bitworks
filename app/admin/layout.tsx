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
  Settings, 
  Menu, 
  X, 
  Lock, 
  Cpu,
  ShoppingBag
} from 'lucide-react';

import { fetchFromApi } from '@/lib/api-client';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // 1. Initialize Database Tables automatically on admin load
    fetchFromApi('/api/setup')
      .then(data => console.log('DB Check:', data))
      .catch(err => console.error('DB Check failed:', err));

    // 2. Track Auth state
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      if (!currentUser && pathname !== '/admin' && !pathname.startsWith('/admin/register') && !pathname.startsWith('/admin/forgot-password')) {
        router.push('/admin');
      } else if (currentUser && pathname === '/admin') {
        router.push('/admin/dashboard');
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/admin');
  };

  // Cyber Loading animation
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d0f14] flex flex-col items-center justify-center text-white relative overflow-hidden">
        {/* Neon background grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#141722_1px,transparent_1px),linear-gradient(to_bottom,#141722_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>

        <div className="relative z-10 flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-blue-500/20 border-t-2 border-t-blue-500 animate-spin"></div>
            <Lock className="w-6 h-6 text-blue-400 absolute inset-0 m-auto animate-pulse" />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-bold tracking-widest text-blue-400 uppercase flex items-center gap-2">
              <Cpu className="w-5 h-5 animate-spin" />
              Initializing Security
            </h2>
            <p className="text-xs text-gray-500 mt-2">Checking BitWorks identity token...</p>
          </div>
        </div>
      </div>
    );
  }

  // If not logged in and on the login page (or auth sub-pages), just show the page
  if (!user && (pathname === '/admin' || pathname === '/admin/register' || pathname === '/admin/forgot-password')) {
    return <>{children}</>;
  }

  // Sidebar links configuration
  const navItems = [
    { name: 'Console', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'CRM & Leads', href: '/admin/crm', icon: Users },
    { name: 'Products Manager', href: '/admin/products', icon: ShoppingBag },
    { name: 'Blog Editor', href: '/admin/blog', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#c5c6c7] font-sans flex relative overflow-hidden">
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#141722_0.5px,transparent_0.5px),linear-gradient(to_bottom,#141722_0.5px,transparent_0.5px)] bg-[size:3rem_3rem] pointer-events-none opacity-40"></div>
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[180px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[180px] pointer-events-none"></div>

      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-[#0d0f14]/80 backdrop-blur-xl border-r border-[#1f2833]/50 h-screen sticky top-0 z-30 transition-all duration-300">
        {/* Brand Logo Header */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-[#1f2833]/50 bg-gradient-to-r from-blue-950/20 to-transparent">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-400 p-[1.5px] shadow-lg shadow-blue-500/10">
            <div className="w-full h-full bg-[#0d0f14] rounded-xl flex items-center justify-center font-bold text-white text-lg">
              BW
            </div>
          </div>
          <div>
            <h1 className="font-extrabold text-white text-md tracking-wider">BitWorks</h1>
            <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Admin Node</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border group
                  ${active 
                    ? 'bg-blue-600/10 border-blue-500/30 text-white shadow-inner shadow-blue-500/5' 
                    : 'border-transparent hover:bg-[#1f2833]/20 hover:text-white text-gray-400'}`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-blue-400' : 'text-gray-400 group-hover:text-blue-400'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Info / Log Out Footer */}
        <div className="p-4 border-t border-[#1f2833]/50 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center font-bold text-blue-400 uppercase">
              {user?.email?.slice(0, 2) || 'AD'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-white truncate">{user?.email}</p>
              <p className="text-[10px] text-emerald-400 font-medium">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs font-bold transition-all duration-200 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Terminate Session
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Navigation */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)}></div>
          <aside className="relative flex flex-col w-80 bg-[#0d0f14] border-r border-[#1f2833]/50 h-full p-6 animate-slide-in">
            <button className="absolute top-5 right-5 text-gray-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
            <div className="h-16 flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-emerald-400 p-[1px]">
                <div className="w-full h-full bg-[#0d0f14] rounded-xl flex items-center justify-center font-bold text-white text-lg">
                  BW
                </div>
              </div>
              <div>
                <h1 className="font-extrabold text-white text-md tracking-wider">BitWorks</h1>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Admin Node</span>
              </div>
            </div>

            <nav className="flex-grow space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border
                      ${active 
                        ? 'bg-blue-600/10 border-blue-500/30 text-white' 
                        : 'border-transparent hover:bg-[#1f2833]/20 hover:text-white text-gray-400'}`}
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-[#1f2833]/50 pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center font-bold text-blue-400">
                  {user?.email?.slice(0, 2).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-white truncate">{user?.email}</p>
                  <p className="text-[10px] text-emerald-400 font-medium">Administrator</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 rounded-xl border border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs font-bold transition-all duration-200 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Terminate Session
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto max-h-screen">
        {/* Header for Mobile */}
        <header className="lg:hidden h-20 bg-[#0d0f14]/80 backdrop-blur-xl border-b border-[#1f2833]/50 flex items-center justify-between px-6 sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-400 flex items-center justify-center font-extrabold text-white text-sm">
              BW
            </div>
            <h1 className="font-extrabold text-white text-sm tracking-wider">BitWorks</h1>
          </div>
          <button className="text-gray-400 hover:text-white" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Content Body */}
        <main className="flex-grow p-6 lg:p-10 relative z-10">
          {children}
        </main>
      </div>
    </div>
  );
}
