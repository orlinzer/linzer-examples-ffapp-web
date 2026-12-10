'use client';

import * as React from 'react';
import { createFfappClient } from '@ffapp/api-client';
import type { ReadinessResponse, SystemMetaResponse, UserProfile } from '@ffapp/contracts';
import { createCrossTabSyncChannel, type SupportedLocale } from '@ffapp/core';
import {
  AiAssistantPanel,
  AuthAccountPanel,
  BillingMonetizationPanel,
  ComplianceSupportPanel,
  CookieConsentBanner,
  DomainExtensionsPanel,
  LegalReacceptanceGate,
  NotificationCenterPanel,
  RtcRoomsPanel,
  SystemStatusDashboard,
  WorkspaceHubPanel,
} from '@ffapp/ui-web';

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
  const [authUser, setAuthUser] = React.useState<UserProfile | null>(null);

  React.useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme');
    if (current === 'dark' || current === 'light') {
      setTheme(current);
    }

    const sync = createCrossTabSyncChannel((msg) => {
      if (msg.type === 'THEME_CHANGE' && (msg.value === 'dark' || msg.value === 'light')) {
        setTheme(msg.value);
        document.documentElement.setAttribute('data-theme', msg.value);
      }
    });
    return () => sync.close();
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
    const sync = createCrossTabSyncChannel();
    sync.broadcast({ type: 'THEME_CHANGE', value: next });
    sync.close();
  };

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'he' : 'en'));
  };

  const handlePurgeLocalData = React.useCallback(async () => {
    try {
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith('ffapp-draft:') || k.startsWith('ffapp-cache:')) {
          localStorage.removeItem(k);
        }
      }
      sessionStorage.clear();
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const apiBaseUrl =
    process.env['NEXT_PUBLIC_API_BASE_URL'] ||
    (typeof window !== 'undefined' ? window.location.origin : '');

  const handleRefresh = async () => {
    try {
      const client = createFfappClient({ baseUrl: apiBaseUrl });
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
    >
      <AuthAccountPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        onPurgeLocalData={handlePurgeLocalData}
        onAuthChanged={(u) => setAuthUser(u)}
        footerSlot={
          <div style={{ fontSize: '12px', color: 'var(--ffapp-text-muted, #475569)', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a href="/hub/linzer-public-showcase" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              Public Showcase Hub
            </a>
            <a href="/admin" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              /admin Console
            </a>
            <a href="/help" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              Help &amp; FAQ
            </a>
            <a href="/status" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              System Status
            </a>
            <a href="/privacy" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              Privacy Policy
            </a>
            <a href="/terms" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              Terms of Service
            </a>
            <a href="/licenses" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              OSS Licenses
            </a>
            <a href="/billing" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              Plans &amp; Billing
            </a>
            <a href="/account-deletion" style={{ color: 'var(--ffapp-accent-primary, #4338ca)' }}>
              /account-deletion
            </a>
          </div>
        }
      />
      <CookieConsentBanner apiBaseUrl={apiBaseUrl} locale={locale} />
      <LegalReacceptanceGate
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <NotificationCenterPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <WorkspaceHubPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <AiAssistantPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <RtcRoomsPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <DomainExtensionsPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <BillingMonetizationPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
      <ComplianceSupportPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale={locale}
        user={authUser}
        accessToken={null}
      />
    </SystemStatusDashboard>
  );
}
