'use client';

import * as React from 'react';
import type { UserProfile } from '@ffapp/contracts';
import {
  AdminFlagsReplayPanel,
  AdminModerationDlqPanel,
  AuthAccountPanel,
  WorkspaceHubPanel,
} from '@ffapp/ui-web';

export default function AdminConsolePage() {
  const [user, setUser] = React.useState<UserProfile | null>(null);
  const apiBaseUrl =
    process.env['NEXT_PUBLIC_API_BASE_URL'] ||
    (typeof window !== 'undefined' ? window.location.origin : '');

  return (
    <main style={{ maxWidth: '1040px', margin: '0 auto', padding: '24px 16px', display: 'grid', gap: '16px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '20px' }}>Linzer Hub — System Admin Console</h1>
        <a href="/">← Back to Workspace</a>
      </header>
      <AuthAccountPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale="en"
        onAuthChanged={(u) => setUser(u)}
      />
      <WorkspaceHubPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale="en"
        user={user}
        accessToken={null}
      />
      <AdminModerationDlqPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale="en"
        user={user}
        accessToken={null}
      />
      <AdminFlagsReplayPanel
        apiBaseUrl={apiBaseUrl}
        mode="cookie"
        locale="en"
        user={user}
        accessToken={null}
      />
    </main>
  );
}
