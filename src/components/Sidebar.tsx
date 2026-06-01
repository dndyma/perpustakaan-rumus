'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Book, 
  Search, 
  Calculator, 
  Atom, 
  Cpu,
  Zap,
  Star, 
  Settings,
  Menu,
  FileText
} from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Dashboard', href: '/', icon: Book },
    { name: 'Search', href: '/search', icon: Search },
    { name: 'Cara Cepat', href: '/category/cara-cepat', icon: Zap },
    { name: 'Machine Learning', href: '/category/machine-learning', icon: Cpu },
    { name: 'Matematika', href: '/category/matematika', icon: Calculator },
    { name: 'Fisika', href: '/category/fisika', icon: Atom },
    { name: 'Favorites', href: '/favorites', icon: Star },
    { name: 'Cheat Sheet', href: '/cheatsheet', icon: FileText },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-background border rounded-md shadow-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu size={20} />
      </button>

      {/* Sidebar overlay for mobile */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/20 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-muted/30 border-r border-border transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:static md:h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <h1 className="text-xl font-bold flex items-center gap-2">
              <span className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                <SigmaIcon size={20} />
              </span>
              Formula Library
            </h1>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href || pathname?.startsWith(link.href + '/');
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium
                    ${isActive 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }
                  `}
                >
                  <Icon size={18} />
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-border">
            <Link
              href="/admin"
              className="flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <Settings size={18} />
              Admin Panel
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}

function SigmaIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 7V4H6l6 8-6 8h12v-3" />
    </svg>
  );
}
