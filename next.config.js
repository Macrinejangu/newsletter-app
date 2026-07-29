/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      // These only apply to paths that don't match a real page or API
      // route in this app (so /blog, /posts/*, /api/* all still work
      // normally). Everything else, including "/", gets transparently
      // proxied through to the existing portfolio on GitHub Pages.
      fallback: [
        {
          source: '/:path*',
          destination:
            'https://macrinejangu.github.io/Macrine-Jangu-Portfolio/:path*',
        },
      ],
    };
  },
};
module.exports = nextConfig;
