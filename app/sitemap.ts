import type { MetadataRoute } from "next";

const baseUrl = "https://medieval-smp.vercel.app";

const routes = [
  "",
  "/about",
  "/join",
  "/rules",
  "/kingdoms",
  "/gallery",
  "/events",
  "/guides",
  "/lore",
  "/staff",
  "/news",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/changelog",
  "/dashboard",
  "/search",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
