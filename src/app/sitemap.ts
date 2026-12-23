import type { MetadataRoute } from "next";
import { readDb } from "@/lib/db";
import { CATEGORIES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://evlia.lk";
  const db = readDb();

  const staticRoutes = [
    "",
    "/shop",
    "/ai-studio",
    "/request",
    "/track-order",
    "/about",
    "/size-guide",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/shipping-returns",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const collectionRoutes = CATEGORIES.map((c) => ({
    url: `${baseUrl}/collections/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = db.products.map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
