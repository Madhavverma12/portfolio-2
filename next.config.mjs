/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'portfolio-zeta-six-50.vercel.app',
      },
    ],
  },
};

export default nextConfig;
