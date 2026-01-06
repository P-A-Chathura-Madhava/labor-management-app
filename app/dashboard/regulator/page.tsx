'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { Navigation } from '@/components/layout/Navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';

export default function RegulatorDashboard() {
  const router = useRouter();
  const session = getSession();

  useEffect(() => {
    if (!session || session.role !== 'regulator') {
      router.push('/');
    }
  }, [router, session]);

  if (!session || session.role !== 'regulator') {
    return null;
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Regulator Dashboard</h1>
            <p className="text-slate-400">System audit and compliance monitoring</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Total Credentials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">342</div>
                <p className="text-xs text-slate-400 mt-1">All issued credentials</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-500" />
                  Expired
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">18</div>
                <p className="text-xs text-slate-400 mt-1">Require renewal</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-300">Revoked</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">5</div>
                <p className="text-xs text-slate-400 mt-1">This month</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                  Compliance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">98%</div>
                <p className="text-xs text-slate-400 mt-1">System health</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Recent Audits</CardTitle>
                <CardDescription>Latest compliance checks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { issuer: 'Cert Issuer', status: 'Compliant', date: '2024-01-05' },
                    { issuer: 'Training Ltd', status: 'Review', date: '2024-01-04' },
                    { issuer: 'Safety Co', status: 'Compliant', date: '2024-01-03' },
                  ].map((audit) => (
                    <div key={audit.issuer} className="border-b border-slate-700 pb-3 last:border-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="text-white font-medium">{audit.issuer}</h4>
                        <Badge
                          className={audit.status === 'Compliant' ? 'bg-green-600' : 'bg-yellow-600'}
                        >
                          {audit.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400">{audit.date}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Top Skills</CardTitle>
                <CardDescription>Most certified skills</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { skill: 'OSHA Safety', count: 145 },
                    { skill: 'Scaffold Erection', count: 98 },
                    { skill: 'Electrical Work', count: 87 },
                    { skill: 'Welding', count: 62 },
                  ].map((item) => (
                    <div key={item.skill} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-200">{item.skill}</span>
                        <span className="text-blue-400 font-medium">{item.count}</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${(item.count / 145) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
