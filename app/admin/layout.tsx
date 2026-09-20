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
  const [theme, setTheme] = useState<'cyber' | 'light' | 'gold'>('cyber');
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // 1. Load saved theme
    const savedTheme = localStorage.getItem('bitworks-admin-theme') as 'cyber' | 'light' | 'gold';
    if (savedTheme && ['cyber', 'light', 'gold'].includes(savedTheme)) {
      setTheme(savedTheme);
    }

    // 2. Initialize Database Tables automatically on admin load
    fetchFromApi('/api/setup')
      .then(data => console.log('DB Check:', data))
      .catch(err => console.error('DB Check failed:', err));

    // 3. Track Auth state
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);

      const isAuthRoute = !pathname || pathname === '/admin' || pathname.startsWith('/admin/register') || pathname.startsWith('/admin/forgot-password');
      if (!currentUser && !isAuthRoute) {
        router.push('/admin');
      } else if (currentUser && pathname === '/admin') {
        router.push('/admin/dashboard');
      }
    });

    return () => unsubscribe();
  }, [pathname, router]);

  const handleThemeChange = (newTheme: 'cyber' | 'light' | 'gold') => {
    setTheme(newTheme);
    localStorage.setItem('bitworks-admin-theme', newTheme);
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push('/admin');
  };

  // Cyber Loading animation
  if (loading) {
    return (
      <div className={`min-h-screen theme-${theme} bg-admin-bg flex flex-col items-center justify-center text-admin-text relative overflow-hidden transition-colors duration-300`}>
        {/* Neon background grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--admin-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--admin-border)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] animate-pulse delay-700"></div>

        <div className="relative z-10 flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-2 border-admin-accent/20 border-t-2 border-t-admin-accent animate-spin"></div>
            <Lock className="w-6 h-6 text-admin-accent absolute inset-0 m-auto animate-pulse" />
          </div>
          <div className="text-center">
            <h2 className="text-lg font-bold tracking-widest text-admin-accent uppercase flex items-center gap-2">
              <Cpu className="w-5 h-5 animate-spin" />
              Initializing Security
            </h2>
            <p className="text-xs text-admin-muted mt-2">Checking BitWorks identity token...</p>
          </div>
        </div>
      </div>
    );
  }

  // If not logged in and on the login page (or auth sub-pages), just show the page
  if (!user && (pathname === '/admin' || pathname === '/admin/register' || pathname === '/admin/forgot-password')) {
    return <div className={`theme-${theme} min-h-screen bg-admin-bg transition-colors duration-300`}>{children}</div>;
  }

  // Sidebar links configuration
  const navItems = [
    { name: 'Console', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'CRM & Leads', href: '/admin/crm', icon: Users },
    { name: 'Products Manager', href: '/admin/products', icon: ShoppingBag },
    { name: 'Blog Editor', href: '/admin/blog', icon: BookOpen },
  ];

  return (
    <div className={`min-h-screen theme-${theme} bg-admin-bg text-admin-text font-sans flex relative overflow-hidden transition-colors duration-300`}>
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--admin-border)_0.5px,transparent_0.5px),linear-gradient(to_bottom,var(--admin-border)_0.5px,transparent_0.5px)] bg-[size:3rem_3rem] pointer-events-none opacity-40"></div>
      <div className={`absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none transition-all duration-700
        ${theme === 'cyber' ? 'bg-blue-600/5' : theme === 'light' ? 'bg-emerald-500/10' : 'bg-amber-600/10'}`}></div>
      <div className={`absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none transition-all duration-700
        ${theme === 'cyber' ? 'bg-emerald-500/5' : theme === 'light' ? 'bg-sky-500/10' : 'bg-yellow-600/10'}`}></div>

      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-admin-sidebar border-r border-admin-border-solid h-screen sticky top-0 z-30 transition-all duration-300">
        {/* Brand Logo Header */}
        <div className="h-20 flex items-center gap-3 px-6 border-b border-admin-border-solid bg-gradient-to-r from-admin-accent/5 to-transparent">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-admin-accent to-admin-accent-sec p-[1.5px] shadow-lg shadow-admin-accent/10">
            <div className="w-full h-full bg-admin-panel-solid rounded-xl flex items-center justify-center font-bold text-admin-white text-lg">
              BW
            </div>
          </div>
          <div>
            <h1 className="font-extrabold text-admin-white text-md tracking-wider">BitWorks</h1>
            <span className="text-[10px] text-admin-accent font-bold uppercase tracking-widest">Admin Node</span>
          </div>
        </div>

        {/* Theme Switcher Widget */}
        <div className="px-6 py-4 border-b border-admin-border-solid bg-admin-panel/20">
          <span className="text-[10px] font-bold text-admin-muted uppercase tracking-widest block mb-2 font-mono">Console Theme</span>
          <div className="flex items-center gap-1 bg-admin-input p-1 rounded-xl border border-admin-border-solid">
            <button 
              onClick={() => handleThemeChange('cyber')}
              title="Cyberpunk Theme"
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all cursor-pointer
                ${theme === 'cyber' ? 'bg-blue-600 text-white shadow-md' : 'text-admin-muted hover:text-admin-white'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              Cyber
            </button>
            <button 
              onClick={() => handleThemeChange('light')}
              title="Light Theme"
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all cursor-pointer
                ${theme === 'light' ? 'bg-emerald-600 text-white shadow-md' : 'text-admin-muted hover:text-admin-white'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Light
            </button>
            <button 
              onClick={() => handleThemeChange('gold')}
              title="Gold Theme"
              className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[9px] font-bold transition-all cursor-pointer
                ${theme === 'gold' ? 'bg-amber-600 text-white shadow-md' : 'text-admin-muted hover:text-admin-white'}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
              Gold
            </button>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname?.startsWith(item.href) ?? false;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border group
                  ${active 
                    ? 'bg-admin-accent/10 border-admin-accent/30 text-admin-white shadow-inner' 
                    : 'border-transparent hover:bg-admin-panel hover:text-admin-white text-admin-muted'}`}
              >
                <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-admin-accent' : 'text-admin-muted group-hover:text-admin-accent'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* User Info / Log Out Footer */}
        <div className="p-4 border-t border-admin-border-solid space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-admin-accent/10 border border-admin-accent/20 flex items-center justify-center font-bold text-admin-accent uppercase">
              {user?.email?.slice(0, 2) || 'AD'}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-bold text-admin-white truncate">{user?.email}</p>
              <p className="text-[10px] text-admin-accent font-medium">Administrator</p>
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
          <aside className="relative flex flex-col w-80 bg-admin-sidebar border-r border-admin-border-solid h-full p-6 animate-slide-in">
            <button className="absolute top-5 right-5 text-admin-muted hover:text-admin-white" onClick={() => setSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
            <div className="h-16 flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-admin-accent to-admin-accent-sec p-[1px]">
                <div className="w-full h-full bg-admin-panel-solid rounded-xl flex items-center justify-center font-bold text-admin-white text-lg">
                  BW
                </div>
              </div>
              <div>
                <h1 className="font-extrabold text-admin-white text-md tracking-wider">BitWorks</h1>
                <span className="text-[10px] text-admin-accent font-bold uppercase tracking-widest">Admin Node</span>
              </div>
            </div>

            {/* Mobile Theme Switcher */}
            <div className="mb-6 p-4 rounded-xl bg-admin-panel/20 border border-admin-border-solid">
              <span className="text-[10px] font-bold text-admin-muted uppercase tracking-widest block mb-2 font-mono">Theme</span>
              <div className="flex items-center gap-1 bg-admin-input p-1 rounded-xl border border-admin-border-solid">
                <button 
                  onClick={() => handleThemeChange('cyber')}
                  className={`flex-1 py-1 rounded-lg text-[9px] font-bold transition-all
                    ${theme === 'cyber' ? 'bg-blue-600 text-white' : 'text-admin-muted'}`}
                >
                  Cyber
                </button>
                <button 
                  onClick={() => handleThemeChange('light')}
                  className={`flex-1 py-1 rounded-lg text-[9px] font-bold transition-all
                    ${theme === 'light' ? 'bg-emerald-600 text-white' : 'text-admin-muted'}`}
                >
                  Light
                </button>
                <button 
                  onClick={() => handleThemeChange('gold')}
                  className={`flex-1 py-1 rounded-lg text-[9px] font-bold transition-all
                    ${theme === 'gold' ? 'bg-amber-600 text-white' : 'text-admin-muted'}`}
                >
                  Gold
                </button>
              </div>
            </div>

            <nav className="flex-grow space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = pathname?.startsWith(item.href) ?? false;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border
                      ${active 
                        ? 'bg-admin-accent/10 border-admin-accent/30 text-admin-white' 
                        : 'border-transparent hover:bg-admin-panel hover:text-admin-white text-admin-muted'}`}
                  >
                    <Icon className="w-5 h-5 text-admin-muted" />
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-admin-border-solid pt-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-admin-accent/10 flex items-center justify-center font-bold text-admin-accent">
                  {user?.email?.slice(0, 2).toUpperCase()}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold text-admin-white truncate">{user?.email}</p>
                  <p className="text-[10px] text-admin-accent font-medium">Administrator</p>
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
        <header className="lg:hidden h-20 bg-admin-sidebar border-b border-admin-border-solid flex items-center justify-between px-6 sticky top-0 z-40 transition-colors duration-300">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-admin-accent to-admin-accent-sec flex items-center justify-center font-extrabold text-admin-white text-sm">
              BW
            </div>
            <h1 className="font-extrabold text-admin-white text-sm tracking-wider">BitWorks</h1>
          </div>
          <button className="text-admin-muted hover:text-admin-white animate-pulse" onClick={() => setSidebarOpen(true)}>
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
