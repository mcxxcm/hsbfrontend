'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const topNavItems = [
  { href: '/', label: '首页', exact: true },
  { href: '/publish', label: '发布机会', exact: false },
  { href: '/published', label: '已发布机会', exact: false },
  { href: '/statistics', label: '数据统计', exact: false },
  { href: '/settings', label: '个人中心', exact: false },
];

function isActiveNav(pathname: string, href: string, exact: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(href + '/');
}

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="fixed left-64 right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-white px-6">
      {/* Top navigation links */}
      <nav className="flex items-center gap-1">
        {topNavItems.map((item) => {
          const isActive = isActiveNav(pathname, item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-200',
                isActive
                  ? 'bg-navy-50 text-navy-500'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Right side actions */}
      <div className="flex items-center gap-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Search className="h-4.5 w-4.5" />
        </button>
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-4.5 w-4.5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-teal-500" />
        </button>
      </div>
    </header>
  );
}
