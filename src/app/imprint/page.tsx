import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legal Imprint & EU Notice',
  description: 'Statutory operator details, EU Digital Services Act contact, and security disclosure address.',
};

export default function ImprintPage() {
  return (
    <main style={{ maxWidth: '780px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif', lineHeight: 1.6 }}>
      <p><a href="/">← Back to Linzer Hub</a></p>
      <h1>Legal Notice &amp; Imprint (EU / GDPR-K / COPPA)</h1>
      <p>
        <strong>Operator:</strong> Linzer Examples Reference Architecture (Local Standalone Edition)
      </p>
      <p>
        <strong>Support &amp; DSA Contact:</strong> <code>support@linzerhub.local</code>
      </p>
      <p>
        <strong>Security Disclosure:</strong>{' '}
        <a href="/.well-known/security.txt">/.well-known/security.txt</a> (<code>security@linzerhub.local</code>)
      </p>
      <p>
        <strong>Minimum Age Policy:</strong> Users under 13 (US COPPA) or 16 (EU GDPR-K) are restricted during registration.
      </p>
    </main>
  );
}
