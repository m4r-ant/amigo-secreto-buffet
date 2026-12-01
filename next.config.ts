import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite probar el servidor local con 127.0.0.1 además de localhost.
  allowedDevOrigins: ["127.0.0.1"],
};

export default nextConfig;
