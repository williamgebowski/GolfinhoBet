import type { NextConfig } from "next";

const repoName = "GolfinhoBet"; // usado depois por quem for publicar no GitHub Pages
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // basePath será ajustado pelo usuário na hora de publicar (ex.: "/GolfinhoBet"). Deixe comentado:
  // basePath: `/${repoName}`,
  experimental: { optimizeCss: true }
};
export default nextConfig;
