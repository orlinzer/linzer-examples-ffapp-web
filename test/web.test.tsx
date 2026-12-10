import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ClientHome } from '../src/components/ClientHome';

describe('linzer-examples-ffapp-web ClientHome', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });
  it('renders SSR data and switches theme + RTL direction interactively', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({ currency: 'USD', country_code: 'US', vat_rate_pct: 0, plans: [] }),
      }),
    );
    const { container } = render(
      <ClientHome
        initialMeta={{
          product: 'Linzer Hub',
          service: 'linzer-examples-ffapp-bl',
          version: '0.1.0',
          stage: 'stage-1',
          environment: 'test',
          architecture: {
            gateway: 'linzer-examples-ffapp-gw',
            business_logic: 'linzer-examples-ffapp-bl',
            shared: 'linzer-examples-ffapp-shared',
            edge_proxy: 'nginx',
          },
          seeded_personas: 6,
          seeded_workspaces: 2,
          timestamp: new Date().toISOString(),
        }}
        initialReadiness={{
          status: 'ok',
          service: 'linzer-examples-ffapp-gw',
          version: '0.1.0',
          timestamp: new Date().toISOString(),
          checks: {
            redis: { status: 'ok', latency_ms: 1 },
            postgres: { status: 'ok', latency_ms: 3 },
          },
        }}
      />,
    );

    expect(screen.getByText('Linzer Hub')).toBeTruthy();
    expect(screen.getByText('Continue as Guest')).toBeTruthy();
    expect(screen.getByText('/account-deletion')).toBeTruthy();
    expect(screen.getByText('Public Showcase Hub')).toBeTruthy();
    expect(screen.getByText('Help & FAQ')).toBeTruthy();
    expect(screen.getByText('System Status')).toBeTruthy();
    expect(screen.getByText('Reject Non-Essential')).toBeTruthy();
    expect(screen.getByText('Accept All')).toBeTruthy();
    expect(screen.getByText(/explore Stage 3 Workspaces/i)).toBeTruthy();
    expect(screen.getByText('Plans, Quotas & Monetization')).toBeTruthy();
    expect(screen.getByText(/EU AI Act Art. 50:/i)).toBeTruthy();
    expect(screen.getByText(/WebRTC Real-Time Rooms/i)).toBeTruthy();
    expect(screen.getByText(/Native Extensions, Geo, Calendar, QR & Voice/i)).toBeTruthy();
    expect(container.querySelector('[dir="ltr"]')).not.toBeNull();

    fireEvent.click(screen.getByText('עברית (RTL)'));
    expect(container.querySelector('[dir="rtl"]')).not.toBeNull();
    expect(screen.getByText('לינזר האב')).toBeTruthy();
    await Promise.resolve();
  });
});
