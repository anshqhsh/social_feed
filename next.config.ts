import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
  // Turbopack이 mocks/data 디렉토리의 JSON 파일을 모듈로 인식하지 않도록 설정
  experimental: {
    turbo: {
      rules: {
        "*.json": {
          loaders: [],
          as: "*.json",
        },
      },
    },
  },
};

export default nextConfig;
