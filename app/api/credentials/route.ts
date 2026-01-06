import { NextRequest, NextResponse } from 'next/server';

const DEMO_CREDENTIALS = [
  {
    id: 'cred-1',
    skillType: 'OSHA Safety',
    workerName: 'John Worker',
    workerId: 'user-1',
    issuerName: 'Cert Issuer',
    issuerId: 'user-2',
    issueDate: '2024-01-15',
    expiryDate: '2026-01-15',
    status: 'valid',
    metadata: {
      certificateNumber: 'CERT-2024-001',
      level: 'Advanced',
      description: 'Comprehensive OSHA 10-hour safety certification for construction workers',
    },
  },
  {
    id: 'cred-2',
    skillType: 'Scaffold Erection',
    workerName: 'John Worker',
    workerId: 'user-1',
    issuerName: 'Cert Issuer',
    issuerId: 'user-2',
    issueDate: '2023-06-20',
    expiryDate: '2025-06-20',
    status: 'valid',
    metadata: {
      certificateNumber: 'CERT-2023-045',
      level: 'Intermediate',
      description: 'Scaffold erection and dismantling certification',
    },
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const workerId = searchParams.get('workerId');
    const issuerId = searchParams.get('issuerId');

    let filtered = DEMO_CREDENTIALS;

    if (workerId) {
      filtered = filtered.filter(c => c.workerId === workerId);
    }

    if (issuerId) {
      filtered = filtered.filter(c => c.issuerId === issuerId);
    }

    return NextResponse.json({
      credentials: filtered,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch credentials' },
      { status: 500 }
    );
  }
}
