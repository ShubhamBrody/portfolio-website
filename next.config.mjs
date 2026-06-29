/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Lint is run separately; never block production builds on lint.
    ignoreDuringBuilds: true,
  },
  transpilePackages: ['three'],
};

export default nextConfig;
