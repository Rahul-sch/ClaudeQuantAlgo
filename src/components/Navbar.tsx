'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TrendingUp } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-indigo-600 rounded-lg group-hover:bg-indigo-500 transition-colors">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg gradient-text">QuantArena</span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/dashboard"
            className={`text-sm font-medium transition-colors ${
              isActive('/dashboard')
                ? 'text-indigo-400'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            Dashboard
          </Link>
          <Link
            href="/login"
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isActive('/login')
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800'
            }`}
          >
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}
