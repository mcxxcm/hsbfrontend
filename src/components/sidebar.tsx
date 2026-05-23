'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Users,
  BarChart3,
  Settings,
  Compass,
  LogOut,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/components/auth-provider';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/publish', label: '发布机会', icon: PlusCircle, exact: false },
  { href: '/published', label: '已发布机会', icon: FileText, exact: false },
  { href: '/applications', label: '报名情况', icon: Users, exact: false },
  { href: '/statistics', label: '数据统计', icon: BarChart3, exact: false },
  { href: '/settings', label: '设置', icon: Settings, exact: false },
];

function isActiveNav(pathname: string, href: string, exact: boolean) {
  if (exact) return pathname === href;
  // For non-exact matches, ensure the pathname starts with href
  // followed by '/' or is exactly the href (to avoid /publish matching /published)
  return pathname === href || pathname.startsWith(href + '/');
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col bg-navy-500 text-sidebar-foreground">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-white/10 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500">
          <Compass className="h-5 w-5 text-white" />
        </div>
        <span className="text-lg font-semibold tracking-tight text-white">
          CampusNavigator
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = isActiveNav(pathname, item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-teal-500/15 text-teal-400'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              )}
            >
              <item.icon className={cn('h-4.5 w-4.5', isActive ? 'text-teal-400' : 'text-slate-400')} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-sm font-semibold text-white">
            {user?.avatar || '?'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-medium text-white">{user?.name || '未登录'}</p>
            <p className="truncate text-xs text-slate-400">{user?.organization || ''}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            title="退出登录"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
