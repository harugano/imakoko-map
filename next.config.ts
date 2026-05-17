import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repoName = process.env.GITHUB_REPO_NAME || "imakoko-map";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // GitHub Pages ではリポジトリ名がサブパスになる
  basePath: isProd ? `/${repoName}` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
