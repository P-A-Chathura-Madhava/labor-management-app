'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, AlertCircle, Loader } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const SKILL_OPTIONS = [
  'OSHA Safety',
  'Scaffold Erection',
  'Forklift Operator',
  'Electrical Work',
  'Welding',
  'Concrete Work',
  'Roofing',
  'Plumbing',
];

const LEVEL_OPTIONS = ['Basic', 'Intermediate', 'Advanced', 'Expert'];

interface IssueCredentialFormProps {
  issuerId: string;
  onSuccess?: () => void;
}

export function IssueCredentialForm({ issuerId, onSuccess }: IssueCredentialFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    workerEmail: '',
    skillType: '',
    level: '',
    certificateNumber: '',
    description: '',
    expiryDate: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch('/api/credentials/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          issuerId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to issue credential');
        return;
      }

      setSuccess(true);
      setFormData({
        workerEmail: '',
        skillType: '',
        level: '',
        certificateNumber: '',
        description: '',
        expiryDate: '',
      });

      setTimeout(() => {
        setSuccess(false);
        onSuccess?.();
      }, 2000);
    } catch (err) {
      setError('An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Issue New Credential</CardTitle>
        <CardDescription>Create and assign professional certifications</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive" className="bg-red-950 border-red-700">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="bg-green-950 border-green-700">
              <CheckCircle className="h-4 w-4 text-green-400" />
              <AlertDescription className="text-green-200">
                Credential issued successfully!
              </AlertDescription>
            </Alert>
          )}

          <div>
            <label className="text-sm font-medium text-slate-200">Worker Email</label>
            <Input
              type="email"
              value={formData.workerEmail}
              onChange={(e) => setFormData(prev => ({ ...prev, workerEmail: e.target.value }))}
              placeholder="worker@example.com"
              className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">Skill Type</label>
            <Select value={formData.skillType} onValueChange={(value) =>
              setFormData(prev => ({ ...prev, skillType: value }))
            }>
              <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Select skill" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                {SKILL_OPTIONS.map(skill => (
                  <SelectItem key={skill} value={skill} className="text-white">
                    {skill}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">Certification Level</label>
            <Select value={formData.level} onValueChange={(value) =>
              setFormData(prev => ({ ...prev, level: value }))
            }>
              <SelectTrigger className="mt-1 bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="Select level" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                {LEVEL_OPTIONS.map(level => (
                  <SelectItem key={level} value={level} className="text-white">
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">Certificate Number</label>
            <Input
              type="text"
              value={formData.certificateNumber}
              onChange={(e) => setFormData(prev => ({ ...prev, certificateNumber: e.target.value }))}
              placeholder="CERT-2024-001"
              className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">Description</label>
            <Input
              type="text"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Credential details"
              className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-200">Expiry Date</label>
            <Input
              type="date"
              value={formData.expiryDate}
              onChange={(e) => setFormData(prev => ({ ...prev, expiryDate: e.target.value }))}
              className="mt-1 bg-slate-700 border-slate-600 text-white"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {submitting ? (
              <>
                <Loader className="w-4 h-4 mr-2 animate-spin" />
                Issuing...
              </>
            ) : (
              'Issue Credential'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
