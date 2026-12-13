import type { NextConfig } from "next";
import { courseAliasRedirects } from "./lib/course-aliases";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.guestplaygolf.com",
          },
        ],
        destination: "https://guestplaygolf.com/:path*",
        permanent: true,
      },
      ...courseAliasRedirects,
    ];
  },
};

export default nextConfig;
