import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.discordapp.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/api/auth/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, private, max-age=0",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "no-store",
          },
        ],
      },
      {
        source: "/((?!api|_next/static|_next/image|icon\\.svg).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, durable, s-maxage=3600, stale-while-revalidate=86400",
          },
          {
            key: "Netlify-Cache-Tag",
            value: "pvsg-pages",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Netlify-CDN-Cache-Control",
            value: "public, s-maxage=31536000, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
