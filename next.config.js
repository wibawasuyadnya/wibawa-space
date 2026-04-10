/** @type {import('next').NextConfig} */
const NextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['cdn.sanity.io'],
  },
  experimental: {
    optimizeCss: true,
  },
  compiler: {
    styledComponents: {
      ssr: true,
    },
  },
};

const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  // scope: '/app',
  sw: "service-worker.js",
  //...
});

module.exports = withPWA({
  ...NextConfig,
  async redirects() {
    if (process.env.NEXT_PUBLIC_ENVIRONMENT === 'production') {
      if (process.env.NEXT_PUBLIC_MAINTENANCE_MODE === '1') {
        return [
          {
            source: "/((?!maintenance).*)",
            destination: "/maintenance",
            permanent: false,
          },
        ];
      } else {
        return [
          {
            source: "/maintenance",
            destination: "/",
            permanent: false,
          },
        ];
      }
    }
    return [];
  },
});
