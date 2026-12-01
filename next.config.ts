import type { NextConfig } from "next";

const imageKitEndpointValue = process.env["IMAGEKIT_URL_ENDPOINT"];
const imageKitEndpoint = imageKitEndpointValue ? new URL(imageKitEndpointValue) : null;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: imageKitEndpoint
      ? [
          {
            protocol: imageKitEndpoint.protocol.slice(0, -1) as "http" | "https",
            hostname: imageKitEndpoint.hostname,
            port: imageKitEndpoint.port,
            pathname: `${imageKitEndpoint.pathname.replace(/\/+$/, "")}/**`,
          },
        ]
      : [],
  },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
