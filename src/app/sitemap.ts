import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env['APP_PUBLIC_BASE_URL'] || 'https://localhost:8443';
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${base}/hub/linzer-public-showcase`, lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: `${base}/help`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/status`, lastModified: now, changeFrequency: 'hourly', priority: 0.7 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/imprint`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${base}/licenses`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];
}
