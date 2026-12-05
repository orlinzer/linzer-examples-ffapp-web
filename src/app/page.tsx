import { createFfappClient } from '@ffapp/api-client';
import type { ReadinessResponse, SystemMetaResponse } from '@ffapp/contracts';
import { ClientHome } from '../components/ClientHome';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const gatewayUrl = process.env['GATEWAY_INTERNAL_URL'] || 'http://127.0.0.1:4000';
  let initialMeta: SystemMetaResponse | null = null;
  let initialReadiness: ReadinessResponse | null = null;
  let initialError: string | null = null;

  try {
    const client = createFfappClient({
      baseUrl: gatewayUrl,
      fetch: (input: RequestInfo | URL, init?: RequestInit) =>
        fetch(input, { ...init, cache: 'no-store' }),
    });
    const [metaRes, readyRes] = await Promise.all([
      client.GET('/api/v1/meta'),
      client.GET('/readyz'),
    ]);
    initialMeta = metaRes.data ?? null;
    initialReadiness = readyRes.data ?? null;
  } catch (err) {
    initialError =
      err instanceof Error ? `Gateway unreachable during SSR: ${err.message}` : 'Gateway unreachable';
  }

  return (
    <ClientHome
      initialMeta={initialMeta}
      initialReadiness={initialReadiness}
      initialError={initialError}
    />
  );
}
