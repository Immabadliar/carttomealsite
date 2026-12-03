import type {NextConfig} from "next";
import path from "node:path";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  turbopack: {root: path.resolve(__dirname)},
};

export default config;
