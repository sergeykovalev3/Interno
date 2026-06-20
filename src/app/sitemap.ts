import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getAllArticleSlugs } from "@/data/articles";
import { getAllProjectSlugs } from "@/data/projects";
import { getAllServiceSlugs } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = ["", "/about", "/services", "/projects", "/pricing"];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified,
  }));

  const servicePages: MetadataRoute.Sitemap = getAllServiceSlugs().map(
    (slug) => ({
      url: `${siteConfig.url}/services/${slug}`,
      lastModified,
    }),
  );

  const projectPages: MetadataRoute.Sitemap = getAllProjectSlugs().map(
    (slug) => ({
      url: `${siteConfig.url}/projects/${slug}`,
      lastModified,
    }),
  );

  const articlePages: MetadataRoute.Sitemap = getAllArticleSlugs().map(
    (slug) => ({
      url: `${siteConfig.url}/articles/${slug}`,
      lastModified,
    }),
  );

  return [...staticPages, ...servicePages, ...projectPages, ...articlePages];
}
