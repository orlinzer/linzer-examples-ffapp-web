'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main style={{ maxWidth: '640px', margin: '48px auto', padding: '24px', fontFamily: 'sans-serif' }}>
      <h1>Something went wrong in Linzer Hub</h1>
      <p>{error.message || 'An unexpected server error occurred.'}</p>
      {error.digest ? <p>Trace Digest: <code>{error.digest}</code></p> : null}
      <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
        <button type="button" onClick={() => reset()}>
          Try Again
        </button>
        <a href="/status">Check System Status</a>
        <a href="/">Return Home</a>
      </div>
    </main>
  );
}
