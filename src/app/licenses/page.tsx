import type { Metadata } from 'next';
import type { OssLicenseEntry } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Open-Source Licenses & SBOM',
  description: 'Dependency attribution and software bill of materials for Linzer Hub.',
};

const FALLBACK_LICENSES: OssLicenseEntry[] = [
  { name: 'next', version: '15.x', license: 'MIT', scope: 'Web SSR & PWA (-web)' },
  { name: 'nestjs', version: '11.x', license: 'MIT', scope: 'API Gateway & Business Logic' },
  { name: 'zod', version: '3.x', license: 'MIT', scope: 'Shared Contracts (@ffapp/contracts)' },
  { name: 'drizzle-orm', version: '0.44.x', license: 'Apache-2.0', scope: 'PostgreSQL ORM (-bl)' },
];

export default async function LicensesPage() {
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let entries: OssLicenseEntry[] = FALLBACK_LICENSES;

  try {
    const res = await fetch(`${gwUrl}/api/v1/licenses`, { cache: 'no-store' });
    if (res.ok) {
      entries = (await res.json()) as OssLicenseEntry[];
    }
  } catch {
    // Use static fallback
  }

  return (
    <main style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif' }}>
      <p><a href="/">← Back to Linzer Hub</a></p>
      <h1>Open-Source Software Licenses &amp; SBOM Attribution</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
        <thead>
          <tr style={{ textAlign: 'left', borderBottom: '2px solid #cbd5e1' }}>
            <th style={{ padding: '8px' }}>Package</th>
            <th style={{ padding: '8px' }}>Version</th>
            <th style={{ padding: '8px' }}>License</th>
            <th style={{ padding: '8px' }}>Scope</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((item) => (
            <tr key={`${item.name}-${item.scope}`} style={{ borderBottom: '1px solid #e2e8f0' }}>
              <td style={{ padding: '8px', fontWeight: 600 }}>{item.name}</td>
              <td style={{ padding: '8px' }}>{item.version}</td>
              <td style={{ padding: '8px' }}>{item.license}</td>
              <td style={{ padding: '8px' }}>{item.scope}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
