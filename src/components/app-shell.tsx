'use client';

import { usePathname } from 'next/navigation';
import { Sidebar } from './sidebar';
import { TopNav } from './top-nav';
import { StudentTopNav } from './student-top-nav';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname.startsWith('/login');
  const isStudentPage = pathname.startsWith('/student');

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (isStudentPage) {
    return (
      <div className="min-h-screen bg-slate-50">
        <StudentTopNav />
        <main>{children}</main>
      </div>
    );
  }

  // Publisher layout with sidebar
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="ml-64 flex min-h-screen flex-col">
        <TopNav />
        <main className="flex-1 p-6 pt-[88px]">{children}</main>
      </div>
    </div>
  );
}
