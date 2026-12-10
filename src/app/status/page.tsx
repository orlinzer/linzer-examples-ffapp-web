import type { Metadata } from 'next';
import type { PublicStatusResponse } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'System Status & Incident Notices',
  description: 'Live platform health, maintenance mode status, and incident timeline for Linzer Hub.',
};

export default async function StatusPage() {
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let status: PublicStatusResponse | null = null;

  try {
    const res = await fetch(`${gwUrl}/api/v1/status`, { cache: 'no-store' });
    if (res.ok) {
      status = (await res.json()) as PublicStatusResponse;
    }
  } catch {
    status = null;
  }

  return (
    <main style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif' }}>
      <p><a href="/">← Back to Linzer Hub</a></p>
      <h1>Linzer Hub — Public System Status</h1>
      {!status ? (
        <p>Status service temporarily unreachable.</p>
      ) : (
        <section style={{ display: 'grid', gap: '16px' }}>
          <div style={{ padding: '14px', border: '1px solid #cbd5e1', borderRadius: '10px' }}>
            <strong>Overall Health:</strong> {status.overall.toUpperCase()} ·{' '}
            <strong>Maintenance Mode:</strong> {status.maintenance_mode ? 'ACTIVE' : 'Inactive'} ·{' '}
            <strong>Version:</strong> {status.version}
          </div>
          <h2>Recent Incidents &amp; Maintenance Notices</h2>
          {status.incidents.length === 0 ? (
            <p>All systems operational. Zero open incidents.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '10px' }}>
              {status.incidents.map((inc) => (
                <li key={inc.id} style={{ padding: '12px', border: '1px solid #cbd5e1', borderRadius: '8px' }}>
                  <strong>[{inc.status.toUpperCase()}] {inc.title}</strong>
                  <p style={{ margin: '6px 0 0' }}>{inc.message}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
