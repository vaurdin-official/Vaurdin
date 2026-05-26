'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('vaurdin_admin_token');
    }
    return false;
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/vaurdin-admin-maihu');
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    localStorage.removeItem('vaurdin_admin_token');
    router.push('/vaurdin-admin-maihu');
  };

  if (!isAuthenticated) {
    return <div className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="pt-[70px] min-h-screen bg-[var(--color-bg)]">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)] py-12">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-[2.5rem] font-bold">Admin Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-all"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin">
            <div className="p-6 bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl hover:border-[var(--color-accent-primary)] transition-all cursor-pointer">
              <h2 className="text-[1.5rem] font-bold mb-2">Manage Blogs</h2>
              <p className="text-[var(--color-text-muted)]">Create, edit, and delete blog posts</p>
            </div>
          </Link>

          <div className="p-6 bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl opacity-50">
            <h2 className="text-[1.5rem] font-bold mb-2 text-gray-400">More Features</h2>
            <p className="text-[var(--color-text-muted)]">Coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
