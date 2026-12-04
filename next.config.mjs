/**
 * Deploy na Vercel (Next.js com servidor). Sem export estático e sem basePath:
 * o site é servido na raiz do domínio.
 *
 * O painel admin (rota /admin) é só para uso LOCAL (npm run dev): ele grava
 * src/data/produtos.json pela API route /api/admin/produtos, que só funciona em
 * desenvolvimento. Esses arquivos ficam no .gitignore e não vão para a Vercel.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
