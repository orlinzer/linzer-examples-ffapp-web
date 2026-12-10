import * as React from 'react';
import type { Metadata } from 'next';
import type { PublicWorkspaceHub } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

async function fetchPublicHub(slug: string): Promise<PublicWorkspaceHub | null> {
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  try {
    const res = await fetch(`${gwUrl}/api/v1/public/workspaces/${encodeURIComponent(slug)}`, {
      cache: 'no-store',
    });
    if (res.ok) {
      return (await res.json()) as PublicWorkspaceHub;
    }
  } catch {
    return null;
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const hub = await fetchPublicHub(slug);
  if (!hub) {
    return {
      title: 'Public Hub Not Found',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: hub.workspace.name,
    description: hub.workspace.description,
    alternates: { canonical: `/hub/${hub.workspace.slug}` },
    openGraph: {
      type: 'website',
      title: `${hub.workspace.name} — Linzer Hub`,
      description: hub.workspace.description,
    },
  };
}

export default async function PublicWorkspaceHubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const hub = await fetchPublicHub(slug);
  const baseUrl = process.env['APP_PUBLIC_BASE_URL'] || 'https://localhost:8443';

  const jsonLd = hub
    ? {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: hub.workspace.name,
        description: hub.workspace.description,
        url: `${baseUrl}/hub/${hub.workspace.slug}`,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: hub.items.length,
          itemListElement: hub.items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.title,
          })),
        },
      }
    : null;

  return (
    <main style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif' }}>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <p style={{ fontSize: '12px', opacity: 0.7 }}>
        <a href="/">← Back to Linzer Hub</a> · <a href="/help">Help &amp; FAQ</a> · <a href="/privacy">Privacy</a>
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
