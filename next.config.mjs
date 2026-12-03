/**
 * Export estático para GitHub Pages.
 * O site é publicado em https://<usuario>.github.io/<repo>, então usamos basePath.
 * Troque "polosul" se o nome do repositório for diferente.
 */
const repo = "polosul";
const isProd = process.env.NODE_ENV === "production";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  basePath: isProd ? `/${repo}` : "",
  assetPrefix: isProd ? `/${repo}/` : "",
  images: {
    // GitHub Pages não tem otimizador de imagens: servimos sem otimização.
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: isProd ? `/${repo}` : "",
  },
};

export default nextConfig;
