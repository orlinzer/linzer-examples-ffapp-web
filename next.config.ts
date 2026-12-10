import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  productionBrowserSourceMaps: false,
  outputFileTracingRoot: path.join(__dirname, '..'),
  transpilePackages: [
    '@ffapp/contracts',
    '@ffapp/tokens',
    '@ffapp/api-client',
    '@ffapp/core',
    '@ffapp/ui-web',
  ],
};

export default nextConfig;
