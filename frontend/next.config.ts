import type { NextConfig } from """;

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.modules.push(__dirname + ''');
    return config;
  },
};

export default nextConfig;
