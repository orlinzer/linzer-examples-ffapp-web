'use client';

import * as React from 'react';

/**
 * Registers PWA Service Worker and displays a non-disruptive reload banner on updates (FR-SUP-008, TEC-008).
 */
export function ServiceWorkerRegister() {
  const [waitingWorker, setWaitingWorker] = React.useState<ServiceWorker | null>(null);

  React.useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
      return;
    }

    navigator.serviceWorker
      .register('/sw.js')
      .then((registration) => {
        if (registration.waiting) {
          setWaitingWorker(registration.waiting);
        }
        registration.addEventListener('updatefound', () => {
          const installing = registration.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              setWaitingWorker(installing);
            }
          });
        });
      })
      .catch(() => {
        // Ignore registration issues in unsupported environments
      });
  }, []);

  if (!waitingWorker) {
    return null;
  }

  return (
    <div
      role="status"
      style={{
        position: 'fixed',
        bottom: '16px',
        right: '16px',
        zIndex: 50,
        padding: '12px 16px',
        borderRadius: '10px',
        backgroundColor: '#1e1b4b',
        color: '#ffffff',
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)',
      }}
    >
      <span style={{ fontSize: '13px' }}>A new version of Linzer Hub is ready.</span>
      <button
        type="button"
        onClick={() => {
          waitingWorker.postMessage({ type: 'SKIP_WAITING' });
          window.location.reload();
        }}
        style={{
          padding: '6px 12px',
          borderRadius: '6px',
          border: 'none',
          backgroundColor: '#818cf8',
          color: '#0f172a',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        Reload
      </button>
    </div>
  );
}
