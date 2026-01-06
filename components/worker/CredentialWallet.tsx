'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Credential, VerificationResult } from '@/types';
import { CheckCircle, AlertCircle, FileText, Loader } from 'lucide-react';

interface CredentialWalletProps {
  workerId: string;
}

export function CredentialWallet({ workerId }: CredentialWalletProps) {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifications, setVerifications] = useState<Record<string, VerificationResult>>({});
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchCredentials = async () => {
      try {
        const response = await fetch(`/api/credentials?workerId=${workerId}`);
        const data = await response.json();
        setCredentials(data.credentials);
      } catch (error) {
        console.error('Failed to fetch credentials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCredentials();
  }, [workerId]);

  const handleVerify = async (credentialId: string) => {
    setVerifyingId(credentialId);
    try {
      const response = await fetch('/api/credentials/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credentialId }),
      });
      const data = await response.json();
      setVerifications(prev => ({
        ...prev,
        [credentialId]: data.verificationResult
      }));
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      setVerifyingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-32">
        <Loader className="w-6 h-6 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Your Credentials</h2>
        <p className="text-slate-400">Manage and verify your professional certifications</p>
      </div>

      {credentials.length === 0 ? (
        <Alert className="bg-slate-700 border-slate-600">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <AlertDescription className="text-slate-200">No credentials issued yet</AlertDescription>
        </Alert>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {credentials.map((credential) => {
            const verification = verifications[credential.id];
            const isExpired = new Date(credential.expiryDate) < new Date();

            return (
              <Card key={credential.id} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-white flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-400" />
                        {credential.skillType}
                      </CardTitle>
                      <CardDescription>Issued by {credential.issuerName}</CardDescription>
                    </div>
                    <Badge
                      variant={credential.status === 'revoked' ? 'destructive' : isExpired ? 'outline' : 'default'}
                      className={
                        credential.status === 'revoked'
                          ? 'bg-red-600'
                          : isExpired
                          ? 'border-yellow-500 text-yellow-200'
                          : 'bg-green-600'
                      }
                    >
                      {credential.status === 'revoked' ? 'Revoked' : isExpired ? 'Expired' : 'Valid'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-slate-400">Certificate #</p>
                      <p className="text-white font-mono text-xs">{credential.metadata.certificateNumber}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Level</p>
                      <p className="text-white">{credential.metadata.level}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Issued</p>
                      <p className="text-white">{new Date(credential.issueDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Expires</p>
                      <p className="text-white">{new Date(credential.expiryDate).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 border-t border-slate-700 pt-2">
                    {credential.metadata.description}
                  </p>

                  {verification && (
                    <Alert className={verification.isValid ? 'bg-green-950 border-green-700' : 'bg-red-950 border-red-700'}>
                      <CheckCircle className={`h-4 w-4 ${verification.isValid ? 'text-green-400' : 'text-red-400'}`} />
                      <AlertDescription className={verification.isValid ? 'text-green-200' : 'text-red-200'}>
                        {verification.message}
                      </AlertDescription>
                    </Alert>
                  )}

                  <Button
                    onClick={() => handleVerify(credential.id)}
                    disabled={verifyingId === credential.id}
                    variant="outline"
                    className="w-full text-blue-400 border-blue-700 hover:bg-blue-900"
                  >
                    {verifyingId === credential.id ? 'Verifying...' : 'Verify Credential'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
