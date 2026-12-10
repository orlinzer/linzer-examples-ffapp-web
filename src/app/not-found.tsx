export default function NotFound() {
  return (
    <main style={{ maxWidth: '640px', margin: '48px auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>404 — Page Not Found</h1>
      <p>The requested workspace, document, or route does not exist.</p>
      <div style={{ display: 'flex', gap: '14px', marginTop: '16px' }}>
        <a href="/">Return to Linzer Hub</a>
        <a href="/hub/linzer-public-showcase">Browse Public Showcase Hub</a>
        <a href="/help">Visit Help Center</a>
      </div>
    </main>
  );
}
