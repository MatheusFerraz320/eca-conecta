import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@eca/database', '@eca/validation', '@eca/ui'],
};

export default nextConfig;
