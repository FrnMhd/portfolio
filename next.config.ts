import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/raw",
        has: [
          {
            type: "header",
            key: "user-agent",
            value: ".*(curl|Curl|CURL|wget|Wget|HTTPie|httpie|PowerShell).*",
          },
        ],
        destination: "/api/cli",
      },
      {
        source: "/cli",
        destination: "/api/cli",
      },
      {
        source: "/raw",
        destination: "/plain.html",
      },
      {
        source: "/plain",
        destination: "/plain.html",
      },
    ];
  },
};

export default nextConfig;
