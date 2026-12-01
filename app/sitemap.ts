import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes = ["/", "/work/", "/about/", "/contact/", "/privacy/"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified,
    })
  );

  const chapterRoutes = siteConfig.chapters.map((chap) => ({
    url: `${baseUrl}/${chap.slug}/`,
    lastModified,
  }));

  const projectRoutes = projects.map((proj) => ({
    url: `${baseUrl}/${proj.chapter}/${proj.slug}/`,
    lastModified,
  }));

  return [...staticRoutes, ...chapterRoutes, ...projectRoutes];
}
