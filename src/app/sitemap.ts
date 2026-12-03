import type { MetadataRoute } from "next";
import { storeConfig } from "@/config/store.config";
import { produtosSeed } from "@/data/produtos";
import { departamentos } from "@/data/departamentos";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = storeConfig.url;
  const agora = new Date();

  const estaticas: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: agora, changeFrequency: "daily", priority: 1 },
    {
      url: `${base}/catalogo`,
      lastModified: agora,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/contato`,
      lastModified: agora,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const deps: MetadataRoute.Sitemap = departamentos.map((d) => ({
    url: `${base}/categoria/${d.id}`,
    lastModified: agora,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const produtos: MetadataRoute.Sitemap = produtosSeed
    .filter((p) => p.ativo)
    .map((p) => ({
      url: `${base}/produto/${p.slug}`,
      lastModified: agora,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  return [...estaticas, ...deps, ...produtos];
}
