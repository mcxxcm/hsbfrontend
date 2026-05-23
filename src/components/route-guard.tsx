'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from './auth-provider';
import { useEffect, useState } from 'react';

const publicPaths = ['/login'];

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isLoggedIn, user } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const isPublic = publicPaths.some((p) => pathname.startsWith(p));

    if (!isLoggedIn && !isPublic) {
      router.replace('/login');
      return;
    }

    if (isLoggedIn && pathname === '/login') {
      router.replace(user?.portal === 'student' ? '/student' : '/');
      return;
    }

    // Portal access control
    if (isLoggedIn) {
      const isStudentPath = pathname.startsWith('/student');
      if (isStudentPath && user?.portal !== 'student') {
        router.replace('/');
      } else if (!isStudentPath && user?.portal === 'student') {
        router.replace('/student');
      }
    }
  }, [isLoggedIn, pathname, router, user, mounted]);

  if (!mounted) return null;

  return <>{children}</>;
}
