'use client';

import * as React from 'react';
import { createFfappClient } from '@ffapp/api-client';
import type { ReadinessResponse, SystemMetaResponse } from '@ffapp/contracts';
import type { SupportedLocale } from '@ffapp/core';
import { SystemStatusDashboard } from '@ffapp/ui-web';

export interface ClientHomeProps {
  initialMeta: SystemMetaResponse | null;
  initialReadiness: ReadinessResponse | null;
  initialError?: string | null;
}

export function ClientHome({ initialMeta, initialReadiness, initialError = null }: ClientHomeProps) {
  const [meta, setMeta] = React.useState<SystemMetaResponse | null>(initialMeta);
  const [readiness, setReadiness] = React.useState<ReadinessResponse | null>(initialReadiness);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(initialError);
  const [locale, setLocale] = React.useState<SupportedLocale>('en');
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

  React.useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark' || current === 'light') {
      setTheme(current);
    }
  }, []);

  const handleToggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('ffapp-theme', next);
    } catch {
      // ignore storage quota errors
    }
  };

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'he' : 'en'));
  };

  const handleRefresh = async () => {
    try {
      const baseUrl =
        process.env['NEXT_PUBLIC_API_BASE_URL'] ||
        (typeof window !== 'undefined' ? window.location.origin : '');
      const client = createFfappClient({ baseUrl });
      const [metaRes, readyRes] = await Promise.all([
        client.GET('/api/v1/meta'),
        client.GET('/readyz'),
      ]);
      if (metaRes.data) {
        setMeta(metaRes.data);
      }
      if (readyRes.data) {
        setReadiness(readyRes.data);
      }
      setErrorMessage(null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to refresh status');
    }
  };

  return (
    <SystemStatusDashboard
      meta={meta}
      readiness={readiness}
      locale={locale}
      theme={theme}
      clientLabel="Next.js 15 SSR + PWA (-web)"
      errorMessage={errorMessage}
      onToggleTheme={handleToggleTheme}
      onToggleLocale={handleToggleLocale}
      onRefresh={() => {
        void handleRefresh();
      }}
    />
  );
}
