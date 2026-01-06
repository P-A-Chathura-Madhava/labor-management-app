import { NextRequest, NextResponse } from 'next/server';

const DEMO_USERS = [
  {
    id: 'user-1',
    name: 'John Worker',
    email: 'john.worker@dlp.com',
    password: 'worker123',
    role: 'worker',
  },
  {
    id: 'user-2',
    name: 'Cert Issuer',
    email: 'cert.issuer@dlp.com',
    password: 'issuer123',
    role: 'issuer',
  },
  {
    id: 'user-3',
    name: 'Mike Supervisor',
    email: 'mike.supervisor@dlp.com',
    password: 'super123',
    role: 'supervisor',
  },
  {
    id: 'user-4',
    name: 'Audit Regulator',
    email: 'audit.regulator@dlp.com',
    password: 'regulator123',
    role: 'regulator',
  },
];

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const user = DEMO_USERS.find(u => u.email === email && u.password === password);

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
