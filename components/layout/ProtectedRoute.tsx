'use client';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { UserRole } from '@/types';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();

  useEffect(() => {
    const session = getSession();

    if (!session) {
      router.push('/');
      return;
    }

    if (allowedRoles && !allowedRoles.includes(session.role as UserRole)) {
      router.push('/');
    }
  }, [router, allowedRoles]);

  return <>{children}</>;
}
