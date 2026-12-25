import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    // Static export — images are pre-optimized at build time (see scripts/optimize-images.py)
    unoptimized: true,
  },
};

export default nextConfig;
