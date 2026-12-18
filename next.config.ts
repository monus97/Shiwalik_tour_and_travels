import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Photos are already small WebP files. Serving them as-is avoids needing
    // the native image optimiser, which older hosting servers cannot load.
    unoptimized: true,
  },
};

export default nextConfig;
