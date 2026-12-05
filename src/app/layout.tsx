import '@ffapp/tokens/tokens.css';
import type { Metadata } from 'next';
import type * as React from 'react';

export const metadata: Metadata = {
  title: 'Linzer Hub — Multi-Tenant Collaborative Workspace',
  description: 'Linzer Examples Full Featured Application (Stage 2 Identity, Sessions & GDPR)',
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ZERO_FLASH_THEME_SCRIPT }} />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
