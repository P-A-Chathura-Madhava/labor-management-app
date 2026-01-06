'use client';

import { useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { Navigation } from '@/components/layout/Navigation';
import { CredentialWallet } from '@/components/worker/CredentialWallet';

export default function WorkerDashboard() {
  const router = useRouter();
  const session = getSession();

  useEffect(() => {
    if (!session || session.role !== 'worker') {
      router.push('/');
    }
  }, [router, session]);

  if (!session || session.role !== 'worker') {
    return null;
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CredentialWallet workerId={session.id} />
        </div>
      </main>
    </>
  );
}
