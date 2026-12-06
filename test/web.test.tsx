import * as React from 'react';
import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ClientHome } from '../src/components/ClientHome';

describe('linzer-examples-ffapp-web ClientHome', () => {
  it('renders SSR data and switches theme + RTL direction interactively', () => {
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
    expect(screen.getByText(/explore Stage 3 Workspaces/i)).toBeTruthy();
    expect(container.querySelector('[dir="ltr"]')).not.toBeNull();

    fireEvent.click(screen.getByText('עברית (RTL)'));
    expect(container.querySelector('[dir="rtl"]')).not.toBeNull();
    expect(screen.getByText('לינזר האב')).toBeTruthy();
  });
});
