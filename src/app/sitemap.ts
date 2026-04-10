import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const paths = [
  "",
  "/a-propos",
  "/projets",
  "/designs",
  "/services",
  "/cv",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  return paths.map((path) => ({
    url: path === "" ? `${base}/` : `${base}${path}`,
    lastModified: new Date(),
  }));
}
