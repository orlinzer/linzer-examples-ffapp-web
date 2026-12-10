import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env['APP_PUBLIC_BASE_URL'] || 'https://localhost:8443';
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/hub/', '/privacy', '/terms', '/imprint', '/licenses', '/help', '/status'],
        disallow: ['/admin', '/api/', '/account-deletion'],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
