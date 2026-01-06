export type UserRole = 'worker' | 'issuer' | 'supervisor' | 'regulator';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Credential {
  id: string;
  skillType: string;
  workerName: string;
  workerId: string;
  issuerName: string;
  issuerId: string;
  issueDate: string;
  expiryDate: string;
  status: 'valid' | 'revoked' | 'expired';
  metadata: {
    certificateNumber: string;
    level: string;
    description: string;
  };
}

export interface Task {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  dueDate: string;
  status: 'open' | 'assigned' | 'completed';
  supervisorName: string;
  supervisorId: string;
  assignedWorkerId?: string;
  assignedWorkerName?: string;
  createdAt: string;
}

export interface VerificationResult {
  isValid: boolean;
  message: string;
  verifiedAt: string;
}

export interface Session {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
