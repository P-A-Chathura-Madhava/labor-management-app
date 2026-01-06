'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { Navigation } from '@/components/layout/Navigation';
import { IssueCredentialForm } from '@/components/issuer/IssueCredentialForm';
import { IssuerCredentials } from '@/components/issuer/IssuerCredentials';

export default function IssuerDashboard() {
  const router = useRouter();
  const session = getSession();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!session || session.role !== 'issuer') {
      router.push('/');
    }
  }, [router, session]);

  const handleCredentialIssued = () => {
    setRefreshKey(prev => prev + 1);
  };

  if (!session || session.role !== 'issuer') {
    return null;
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <IssueCredentialForm issuerId={session.id} onSuccess={handleCredentialIssued} />
            </div>
            <div className="md:col-span-2">
              <IssuerCredentials issuerId={session.id} refreshKey={refreshKey} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
