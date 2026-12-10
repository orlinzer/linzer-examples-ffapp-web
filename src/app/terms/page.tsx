import type { Metadata } from 'next';
import type { LegalStatusResponse } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Linzer Hub workspace terms of service, acceptable use, and multi-tenant data boundaries.',
};

export default async function TermsPage() {
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let docText = '# Linzer Hub Terms of Service (v1.0.0)\nReference standalone terms for Stage 1+.';
  let version = '1.0.0';

  try {
    const res = await fetch(`${gwUrl}/api/v1/legal/current`, { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as LegalStatusResponse;
      const found = data.documents.find((d) => d.doc_type === 'terms');
      if (found) {
        docText = found.content_md;
        version = found.version;
      }
    }
  } catch {
    // Fallback cleanly during isolated builds
  }

  return (
    <main style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif', lineHeight: 1.6 }}>
      <p><a href="/">← Back to Linzer Hub</a></p>
      <h1>Terms of Service (v{version})</h1>
      <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>{docText}</pre>
    </main>
  );
}
