/**
 * Export estático. Gera a pasta `out/` com arquivos prontos para upload
 * em qualquer hospedagem (Netlify, Vercel, Hostinger, S3, GitHub Pages...).
 *
 * URL / basePath:
 * - Padrão: VAZIO. Serve o site na RAIZ do domínio (seudominio.com/).
 *   É o caso de upload direto da pasta out/ para a hospedagem.
 * - Em subpasta (ex: GitHub Pages em /polosul): defina a variável de ambiente
 *   BASE_PATH="/polosul" antes do build. O workflow do Pages já faz isso.
 */
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  images: {
    // Hospedagem estática não tem otimizador de imagens: servimos sem otimização.
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
