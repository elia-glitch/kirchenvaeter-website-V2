import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Bilder aus dem public/bilder-Ordner werden automatisch optimiert
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
