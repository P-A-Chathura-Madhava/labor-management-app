'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Credential } from '@/types';
import { AlertCircle, Loader, FileText, Trash2 } from 'lucide-react';

interface IssuerCredentialsProps {
  issuerId: string;
  refreshKey?: number;
}

export function IssuerCredentials({ issuerId, refreshKey }: IssuerCredentialsProps) {
  const [credentials, setCredentials] = useState<Credential[]>([]);
  const [loading, setLoading] = useState(true);
  const [revoking, setRevoking] = useState<string | null>(null);

  useEffect(() => {
    const fetchCredentials = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/credentials?issuerId=${issuerId}`);
        const data = await response.json();
        setCredentials(data.credentials);
      } catch (error) {
        console.error('Failed to fetch credentials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCredentials();
  }, [issuerId, refreshKey]);

  const handleRevoke = async (credentialId: string) => {
    setRevoking(credentialId);
    try {
      const response = await fetch('/api/credentials/revoke', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credentialId }),
      });

      const data = await response.json();

      if (response.ok) {
        setCredentials(prev =>
          prev.map(c =>
            c.id === credentialId ? { ...c, status: 'revoked' } : c
          )
        );
      }
    } catch (error) {
      console.error('Failed to revoke credential:', error);
    } finally {
      setRevoking(null);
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
        <h2 className="text-2xl font-bold text-white mb-1">Issued Credentials</h2>
        <p className="text-slate-400">Manage and revoke professional certifications</p>
      </div>

      {credentials.length === 0 ? (
        <Alert className="bg-slate-700 border-slate-600">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <AlertDescription className="text-slate-200">No credentials issued yet</AlertDescription>
        </Alert>
      ) : (
        <div className="space-y-3">
          {credentials.map((credential) => (
            <Card key={credential.id} className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-5 h-5 text-blue-400" />
                        <h3 className="text-lg font-semibold text-white">{credential.skillType}</h3>
                      </div>
                      <p className="text-slate-300 text-sm">Worker: {credential.workerName}</p>
                    </div>
                    <Badge
                      variant={credential.status === 'revoked' ? 'destructive' : 'default'}
                      className={
                        credential.status === 'revoked'
                          ? 'bg-red-600'
                          : 'bg-green-600'
                      }
                    >
                      {credential.status === 'revoked' ? 'Revoked' : 'Active'}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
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

                  {credential.metadata.description && (
                    <p className="text-xs text-slate-400 border-t border-slate-700 pt-2">
                      {credential.metadata.description}
                    </p>
                  )}

                  {credential.status !== 'revoked' && (
                    <Button
                      onClick={() => handleRevoke(credential.id)}
                      disabled={revoking === credential.id}
                      variant="destructive"
                      size="sm"
                      className="w-full bg-red-900 hover:bg-red-800"
                    >
                      {revoking === credential.id ? (
                        <>
                          <Loader className="w-4 h-4 mr-2 animate-spin" />
                          Revoking...
                        </>
                      ) : (
                        <>
                          <Trash2 className="w-4 h-4 mr-2" />
                          Revoke Credential
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
