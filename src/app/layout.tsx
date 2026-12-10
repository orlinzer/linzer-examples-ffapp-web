import '@ffapp/tokens/tokens.css';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import type * as React from 'react';
import { ServiceWorkerRegister } from '../components/ServiceWorkerRegister';

export const metadata: Metadata = {
  metadataBase: new URL(process.env['APP_PUBLIC_BASE_URL'] || 'https://localhost:8443'),
  title: {
    default: 'Linzer Hub — Multi-Tenant Collaborative Workspace',
    template: '%s | Linzer Hub',
  },
  description:
    'Multi-tenant collaborative workspace, security-hardened API Gateway, realtime sync, compliance, and PWA showcase.',
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    title: 'Linzer Hub',
    description: 'Production-grade multi-tenant collaborative workspace on a $0 reference stack.',
  },
  twitter: {
    card: 'summary',
    title: 'Linzer Hub',
    description: 'Multi-tenant collaborative workspace with offline sync & privacy-first controls.',
  },
  other: {
    'apple-itunes-app': 'app-id=000000000, app-argument=https://localhost:8443/',
  },
};

const ZERO_FLASH_THEME_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('ffapp-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'dark' || stored === 'light' ? stored : (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const hdrs = await headers();
  const nonce = hdrs.get('x-nonce') || undefined;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: ZERO_FLASH_THEME_SCRIPT }} />
      </head>
      <body style={{ margin: 0 }}>
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
