import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      {
        source: "/work/lift-me-up",
        destination: "/work/van-raam",
        permanent: true,
      },
      {
        source: "/works/lift-me-up",
        destination: "/work/van-raam",
        permanent: true,
      },
      {
        source: "/works/industrial-xr-thesis",
        destination: "/work/van-raam",
        permanent: true,
      },
      {
        source: "/works/homemade-app",
        destination: "/work/homemade",
        permanent: true,
      },
      {
        source: "/works/homemade-chefs",
        destination: "/work/archive#homemade-chefs",
        permanent: true,
      },
      {
        source: "/works/axal-power",
        destination: "/work/axal-power",
        permanent: true,
      },
      {
        source: "/works/nadi-pulse",
        destination: "/work/nadi-pulse",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: false,
      },
      {
        source: "/services",
        destination: "/",
        permanent: false,
      },
      {
        source: "/services/:slug*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/industries",
        destination: "/",
        permanent: false,
      },
      {
        source: "/careers",
        destination: "/about",
        permanent: false,
      },
      {
        source: "/products/training",
        destination: "/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
