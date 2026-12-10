import type { Metadata } from 'next';
import type { FaqArticleDto } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Help Center & FAQ',
  description: 'Searchable knowledge base for workspaces, MFA security, media privacy, webhooks, and support.',
};

export default async function HelpCenterPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; locale?: string }>;
}) {
  const { q = '', locale = 'en' } = await searchParams;
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let articles: FaqArticleDto[] = [];

  try {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (locale) params.set('locale', locale);
    const res = await fetch(`${gwUrl}/api/v1/faq?${params.toString()}`, { cache: 'no-store' });
    if (res.ok) {
      articles = (await res.json()) as FaqArticleDto[];
    }
  } catch {
    articles = [];
  }

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: articles.map((a) => ({
      '@type': 'Question',
      name: a.title,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a.body_md,
      },
    })),
  };

  return (
    <main style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <p><a href="/">← Back to Linzer Hub</a></p>
      <h1>Help Center &amp; Knowledge Base</h1>
      <form method="GET" action="/help" style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input
          name="q"
          defaultValue={q}
          placeholder="Search help articles (e.g. webhooks, EXIF, MFA)..."
          style={{ flex: '1 1 260px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
        />
        <select name="locale" defaultValue={locale} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
          <option value="en">English</option>
          <option value="he">עברית</option>
        </select>
        <button type="submit" style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: '#4338ca', color: '#fff', fontWeight: 600 }}>
          Search FAQ
        </button>
      </form>

      {articles.length === 0 ? (
        <p>No FAQ articles matched your query.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '12px' }}>
          {articles.map((a) => (
            <li key={a.id} style={{ border: '1px solid #cbd5e1', borderRadius: '10px', padding: '14px' }}>
              <div style={{ fontSize: '12px', opacity: 0.7 }}>{a.category}</div>
              <h2 style={{ margin: '4px 0 8px', fontSize: '17px' }}>{a.title}</h2>
              <p style={{ margin: 0 }}>{a.body_md}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
