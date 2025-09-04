/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ['@shared/types', '@shared/utils', '@ui'],
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  images: {
    domains: ['localhost'],
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@shared': require('path').resolve(__dirname, '../../packages/shared/src'),
      '@ui': require('path').resolve(__dirname, '../../packages/ui/src'),
    };
    return config;
  },
};

module.exports = nextConfig;