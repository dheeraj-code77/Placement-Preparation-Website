import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // The PDF API reads the bundled Inter fonts from src/lib/pdf/fonts at
  // runtime. Trace them into the build so they are copied into the
  // standalone production output as well.
  outputFileTracingIncludes: {
    "/api/pdf": ["./src/lib/pdf/fonts/**/*"],
  },
};

export default nextConfig;
