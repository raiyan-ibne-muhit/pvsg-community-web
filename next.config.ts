import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/((?!_next/static|_next/image|images|icon\\.svg).*)",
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
