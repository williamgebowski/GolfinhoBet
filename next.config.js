const repoName = "GolfinhoBet"; // usado depois por quem for publicar no GitHub Pages

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // basePath será ajustado pelo usuário na hora de publicar (ex.: "/GolfinhoBet"). Deixe comentado:
  // basePath: `/${repoName}`
};

export default nextConfig;
