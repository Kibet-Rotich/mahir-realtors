'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { FiHome, FiList, FiUsers, FiMessageSquare, FiInbox, FiFileText, FiSettings, FiLogOut, FiMenu, FiX } from 'react-icons/fi';
import { useAuthStore } from '@/store/authStore';

const sidebarLinks = [
  { href: '/admin', label: 'Dashboard', icon: <FiHome size={18} /> },
  { href: '/admin/properties', label: 'Properties', icon: <FiList size={18} /> },
  { href: '/admin/agents', label: 'Agents', icon: <FiUsers size={18} /> },
  { href: '/admin/enquiries', label: 'Enquiries', icon: <FiMessageSquare size={18} /> },
  { href: '/admin/submissions', label: 'Submissions', icon: <FiInbox size={18} /> },
  { href: '/admin/blog', label: 'Blog', icon: <FiFileText size={18} /> },
  { href: '/admin/settings', label: 'Settings', icon: <FiSettings size={18} /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, user, logout, initialize } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    if (!isAuthenticated && pathname !== '/admin/login') {
      router.push('/admin/login');
    }
  }, [isAuthenticated, pathname, router]);

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-warm-100">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-primary-800 transform transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 border-b border-primary-700 flex items-center justify-between">
          <Link href="/admin" className="font-display font-bold text-white text-lg">Mahir Admin</Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-primary-300">
            <FiX size={20} />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                pathname === link.href
                  ? 'bg-primary-700 text-white'
                  : 'text-primary-200 hover:bg-primary-700 hover:text-white'
              }`}
            >
              {link.icon} {link.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-primary-700">
          <button
            onClick={() => { logout(); router.push('/admin/login'); }}
            className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium text-red-300 hover:bg-primary-700 rounded-lg transition-colors"
          >
            <FiLogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-warm-200 px-4 py-3 flex items-center justify-between shadow-nav">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-warm-700">
            <FiMenu size={22} />
          </button>
          <div className="text-sm text-warm-500">
            Welcome, <span className="font-medium text-primary-700">{user?.firstName || 'Admin'}</span>
          </div>
          <Link href="/" className="text-sm text-secondary-600 hover:text-secondary-700">
            View Site →
          </Link>
        </header>

        <div className="p-4 md:p-6">{children}</div>
      </div>
    </div>
  );
}
