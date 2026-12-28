import type { NextConfig } from "next"
const config: NextConfig = {
  devIndicators: false,
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || "",
}
export default config
