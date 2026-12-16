import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [90] }, // 90: no 75 padrão o AVIF borrava detalhes das fotos
};

export default nextConfig;
