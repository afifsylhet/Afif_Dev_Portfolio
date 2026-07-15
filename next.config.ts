import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next-auth + bcrypt must stay on the Node.js runtime bundle
  serverExternalPackages: ["next-auth", "bcryptjs"],
};

export default nextConfig;
