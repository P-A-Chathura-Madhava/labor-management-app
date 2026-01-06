import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { workerEmail, skillType, level, certificateNumber, description, expiryDate, issuerId } = await request.json();

    if (!workerEmail || !skillType || !level || !certificateNumber || !expiryDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const credential = {
      id: `cred-${Date.now()}`,
      skillType,
      workerName: 'Worker Name',
      workerId: `worker-${Date.now()}`,
      issuerName: 'Cert Issuer',
      issuerId,
      issueDate: new Date().toISOString().split('T')[0],
      expiryDate,
      status: 'valid',
      metadata: {
        certificateNumber,
        level,
        description,
      },
    };

    return NextResponse.json({
      credential,
      message: 'Credential issued successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to issue credential' },
      { status: 500 }
    );
  }
}
