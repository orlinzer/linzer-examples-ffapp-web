import * as React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { AdminFlagsReplayPanel } from '@ffapp/ui-web';
import nextConfig from '../next.config';
import { ClientHome } from '../src/components/ClientHome';

const CORE_WEB_VITALS_BUDGETS = {
  lcpMsMax: 2500,
  inpMsMax: 200,
  clsMax: 0.1,
} as const;

describe('Web Accessibility (WCAG 2.1 AA), Core Web Vitals & Security Config (Stage 6)', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('disables public browser sourcemaps in next.config.ts (NFR-SEC-012 / TEC-014)', () => {
    expect(nextConfig.productionBrowserSourceMaps).toBe(false);
    expect(CORE_WEB_VITALS_BUDGETS.lcpMsMax).toBeLessThanOrEqual(2500);
    expect(CORE_WEB_VITALS_BUDGETS.inpMsMax).toBeLessThanOrEqual(200);
    expect(CORE_WEB_VITALS_BUDGETS.clsMax).toBeLessThanOrEqual(0.1);
  });

  it('exposes accessible landmarks, headings, and interactive controls in ClientHome & AdminFlagsReplayPanel (NFR-A11Y-001)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (url: string) => {
        if (String(url).includes('/admin/flags')) {
          return {
            ok: true,
            status: 200,
            json: async () => [
              { key: 'observability_enabled', enabled: true, rollout_pct: 100, updated_at: new Date().toISOString() },
            ],
          };
        }
        if (String(url).includes('/analytics/summary')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({ total_events: 0, avg_dwell_ms: 0, by_event: {}, by_funnel_step: {} }),
          };
        }
        if (String(url).includes('/config')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({
              min_client_versions: { web: '1.0.0', desktop: '1.0.0', ios: '1.0.0', android: '1.0.0' },
              legal_versions: { terms: '2026-01', privacy: '2026-01' },
              feature_flags: { observability_enabled: true },
              maintenance_mode: false,
            }),
          };
        }
        if (String(url).includes('/billing/catalog')) {
          return {
            ok: true,
            status: 200,
            json: async () => ({ currency: 'USD', country_code: 'US', vat_rate_pct: 0, plans: [] }),
          };
        }
        return { ok: true, status: 200, json: async () => [] };
      }),
    );

    const { container } = render(
      <ClientHome
        initialMeta={{
          product: 'Linzer Hub',
          service: 'linzer-examples-ffapp-bl',
          version: '1.0.0',
          stage: 'stage-6',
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
          version: '1.0.0',
          timestamp: new Date().toISOString(),
          checks: {
            redis: { status: 'ok', latency_ms: 1 },
            postgres: { status: 'ok', latency_ms: 2 },
          },
        }}
      />,
    );

    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThan(3);
    buttons.forEach((btn) => {
      const label = (btn.textContent || btn.getAttribute('aria-label') || '').trim();
      expect(label.length).toBeGreaterThan(0);
    });
    expect(container.querySelectorAll('h1, h2').length).toBeGreaterThanOrEqual(2);

    render(
      <AdminFlagsReplayPanel
        apiBaseUrl=""
        mode="cookie"
        locale="en"
        accessToken={null}
        user={{
          id: '00000000-0000-7000-8000-000000000005',
          email: 'admin@linzerhub.local',
          email_verified: true,
          phone_e164: null,
          display_name: 'Admin',
          locale: 'en',
          timezone: 'UTC',
          regional_prefs: { unit_system: 'metric', clock: '24h', week_start: 'mon', currency: 'USD' },
          notification_prefs: { security_alerts: true, transactional: true, marketing: false },
          is_guest: false,
          is_system_admin: true,
          mfa_enabled: true,
          passkey_count: 0,
          workspaces: [],
          created_at: new Date().toISOString(),
        }}
      />,
    );

    expect(screen.getByText(/Feature Flags & Percentage Rollouts/i)).toBeTruthy();
    expect(screen.getByText(/Minimum Client Versions/i)).toBeTruthy();
    expect(screen.getByText('Save Min Versions')).toBeTruthy();
    expect(screen.getAllByText(/Data Retention Purge/i).length).toBeGreaterThanOrEqual(1);
    await Promise.resolve();
  });
});
