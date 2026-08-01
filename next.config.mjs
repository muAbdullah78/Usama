/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Content site: images are served from /public. No remote image hosts needed.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Keep production deploys resilient: don't fail the Vercel build on lint-only
  // issues. Type-checking stays on to catch real errors.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
