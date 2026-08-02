import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        // Si quieres restringir solo a tu carpeta específica:
        // pathname: "/dcdawwvx2/image/upload/**",
      },
    ]
  }
};

export default nextConfig;
