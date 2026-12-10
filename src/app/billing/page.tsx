import type { Metadata } from 'next';
import type { BillingCatalogResponse } from '@ffapp/contracts';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Plans, Pricing & Billing Policy',
  description:
    'Transparent subscription tiers, regional VAT/tax disclosure, automatic renewal terms, and refund policy.',
};

export default async function BillingPage() {
  const gwUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let catalog: BillingCatalogResponse | null = null;

  try {
    const res = await fetch(`${gwUrl}/api/v1/billing/catalog?currency=USD&country=US`, { cache: 'no-store' });
    if (res.ok) {
      catalog = (await res.json()) as BillingCatalogResponse;
    }
  } catch {
    // Graceful static build fallback
  }

  return (
    <main style={{ maxWidth: '820px', margin: '0 auto', padding: '32px 16px', fontFamily: 'sans-serif', lineHeight: 1.6 }}>
      <p>
        <a href="/">← Back to Linzer Hub</a>
      </p>
      <h1>Plans, Pricing &amp; Cancellation Terms</h1>
      <p>
        All paid subscriptions renew automatically on the selected billing cadence until canceled. Regional VAT/sales
        tax is calculated transparently before checkout confirmation.
      </p>
      {catalog ? (
        <div style={{ display: 'grid', gap: '12px', marginTop: '16px' }}>
          {catalog.plans.map((p) => (
            <section
              key={p.code}
              style={{ border: '1px solid #cbd5e1', borderRadius: '8px', padding: '14px' }}
            >
              <h2 style={{ margin: '0 0 6px 0' }}>
                {p.name} — {p.localized_price}/{p.interval}
              </h2>
              <p style={{ margin: '0 0 6px 0', fontSize: '14px' }}>
                Quotas: {p.quotas.max_seats} seats · {p.quotas.max_items} items ·{' '}
                {Math.round(p.quotas.max_storage_bytes / (1024 * 1024))} MiB storage ·{' '}
                {p.quotas.max_ai_tokens_monthly} AI tokens/month
              </p>
              <p style={{ margin: 0, fontSize: '13px', color: '#475569' }}>
                {p.cancellation_terms} (<a href={p.refund_policy_url}>Refund Policy</a>)
              </p>
            </section>
          ))}
        </div>
      ) : (
        <p>Plan catalog loads live when connected to the API Gateway.</p>
      )}
    </main>
  );
}
