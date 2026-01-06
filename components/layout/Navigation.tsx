'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, Menu } from 'lucide-react';
import { useState } from 'react';
import { clearSession, getSession } from '@/lib/auth/session';

export function Navigation() {
  const router = useRouter();
  const session = getSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    clearSession();
    router.push('/');
  };

  if (!session) {
    return null;
  }

  return (
    <nav className="bg-gradient-to-r from-slate-900 to-blue-900 border-b border-slate-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-500 flex items-center justify-center">
              <span className="text-white text-sm font-bold">DLP</span>
            </div>
            <div>
              <h1 className="text-white font-bold">Digital Labour Passport</h1>
              <p className="text-blue-200 text-xs">{session.name}</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-900 text-blue-100 text-sm font-medium">
              {session.role.charAt(0).toUpperCase() + session.role.slice(1)}
            </span>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="text-slate-200 hover:text-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-slate-200"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <span className="block px-3 py-2 rounded bg-blue-900 text-blue-100 text-sm font-medium">
              {session.role.charAt(0).toUpperCase() + session.role.slice(1)}
            </span>
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="w-full text-left text-slate-200 hover:text-white"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
