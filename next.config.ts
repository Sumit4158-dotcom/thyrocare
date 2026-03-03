/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },

  // Production optimization
  swcMinify: true,

  // Ensure proper build output for Vercel
  output: undefined,
};

module.exports = nextConfig;
