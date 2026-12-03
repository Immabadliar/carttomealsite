import type {NextConfig} from "next";
import path from "node:path";

const pagesExport = process.env.GITHUB_PAGES_EXPORT === "1";
const config: NextConfig = {
  ...(pagesExport ? {output: "export", trailingSlash: true, images: {unoptimized: true}} : {}),
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  turbopack: {root: path.resolve(__dirname)},
};

export default config;
