'use client';

import * as React from 'react';
import { Button, Card } from '@ffapp/ui-web';

export default function PublicAccountDeletionPage() {
  const [email, setEmail] = React.useState('');
  const [token, setToken] = React.useState('');
  const [statusMsg, setStatusMsg] = React.useState<string | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const apiBase =
    process.env['NEXT_PUBLIC_API_BASE_URL'] ||
    (typeof window !== 'undefined' ? window.location.origin : '');

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      const res = await fetch(`${apiBase}/api/v1/account-deletion/request`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { dev_deletion_token?: string; detail?: string };
      if (!res.ok) throw new Error(data.detail || `HTTP ${res.status}`);
      if (data.dev_deletion_token) setToken(data.dev_deletion_token);
      setStatusMsg('Deletion confirmation token dispatched to Mailpit.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Request failed');
    }
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    try {
      const res = await fetch(`${apiBase}/api/v1/account-deletion/confirm`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token }),
      });
      const data = (await res.json()) as { detail?: string };
      if (!res.ok) throw new Error(data.detail || `HTTP ${res.status}`);
      setStatusMsg('Account deleted and PII redacted cleanly.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Confirmation failed');
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--ffapp-bg-canvas, #f8fafc)',
        padding: '24px',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      <div style={{ maxWidth: '640px', marginInline: 'auto', display: 'grid', gap: '16px' }}>
        <Card title="Public Account Deletion (FR-ACCT-004)">
          <p style={{ marginTop: 0, color: 'var(--ffapp-text-muted, #475569)', fontSize: '14px' }}>
            Request permanent GDPR erasure without opening the authenticated app.
          </p>
          {statusMsg ? (
            <p role="status" style={{ color: 'var(--ffapp-status-success, #047857)', fontWeight: 600 }}>
              {statusMsg}
            </p>
          ) : null}
          {errorMsg ? (
            <p role="alert" style={{ color: 'var(--ffapp-status-danger, #be123c)', fontWeight: 600 }}>
              {errorMsg}
            </p>
          ) : null}
          <form onSubmit={(e) => void handleRequest(e)} style={{ display: 'grid', gap: '8px', marginBottom: '16px' }}>
            <input
              type="email"
              placeholder="Account email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <Button variant="secondary" type="submit">
              Request Deletion Token
            </Button>
          </form>
          <form onSubmit={(e) => void handleConfirm(e)} style={{ display: 'grid', gap: '8px' }}>
            <input
              type="text"
              placeholder="Confirmation token"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <Button variant="primary" type="submit">
              Confirm Permanent Deletion
            </Button>
          </form>
          <p style={{ marginBottom: 0, marginTop: '14px', fontSize: '13px' }}>
            <a href="/">Return to Linzer Hub</a>
          </p>
        </Card>
      </div>
    </main>
  );
}
