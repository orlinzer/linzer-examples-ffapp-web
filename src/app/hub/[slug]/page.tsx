import * as React from 'react';
import type { PublicWorkspaceHub } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export default async function PublicWorkspaceHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let hub: PublicWorkspaceHub | null = null;

  try {
    const res = await fetch(`${gwUrl}/api/v1/public/workspaces/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      hub = (await res.json()) as PublicWorkspaceHub;
    }
  } catch {
    hub = null;
  }

  return (
    <main style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif' }}>
      <p style={{ fontSize: '12px', opacity: 0.7 }}>
        <a href="/">← Back to Linzer Hub</a>
      </p>
      {!hub ? (
        <section>
          <h1>Public Hub Not Found</h1>
          <p>No public workspace hub exists for slug &ldquo;{slug}&rdquo;.</p>
        </section>
      ) : (
        <article>
          <h1>{hub.workspace.name}</h1>
          <p>{hub.workspace.description}</p>
          <h2>Public Items ({hub.items.length})</h2>
          {hub.items.length === 0 ? (
            <p>No public items published yet.</p>
          ) : (
            <ul style={{ display: 'grid', gap: '12px', padding: 0, listStyle: 'none' }}>
              {hub.items.map((item) => (
                <li
                  key={item.id}
                  style={{ border: '1px solid #cbd5e1', borderRadius: '10px', padding: '14px' }}
                >
                  <div style={{ fontWeight: 700 }}>{item.title}</div>
                  <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '8px' }}>
                    {item.kind} · {item.etag} · {item.updated_at}
                  </div>
                  <div dangerouslySetInnerHTML={{ __html: item.body_html_sanitized }} />
                </li>
              ))}
            </ul>
          )}
        </article>
      )}
    </main>
  );
}
