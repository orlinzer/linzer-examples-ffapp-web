import type { Metadata } from 'next';
import type { LegalStatusResponse } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Linzer Hub privacy commitments, default-off telemetry, EXIF stripping, and GDPR rights.',
};

export default async function PrivacyPage() {
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let docText = '# Linzer Hub Privacy Policy (v1.0.0)\nDefault-off analytics & GDPR portability commitments.';
  let version = '1.0.0';

  try {
    const res = await fetch(`${gwUrl}/api/v1/legal/current`, { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as LegalStatusResponse;
      const found = data.documents.find((d) => d.doc_type === 'privacy');
      if (found) {
        docText = found.content_md;
        version = found.version;
      }
    }
  } catch {
    // Fallback cleanly during isolated static builds
  }

  return (
    <main style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif', lineHeight: 1.6 }}>
      <p><a href="/">← Back to Linzer Hub</a></p>
      <h1>Privacy Policy (v{version})</h1>
      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{docText}</pre>
      <p>
        Need to exercise GDPR erasure without signing in? Visit{' '}
        <a href="/account-deletion">Public Account Deletion</a>.
      </p>
    </main>
  );
}
