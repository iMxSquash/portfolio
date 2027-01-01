import type { MetadataRoute } from "next";
import { getVisibleProjectSlugs } from "@/lib/projects";
import { projectPath, SITE_URL } from "@/lib/seo";

/** Rendered per request: with a daily `revalidate`, production kept serving the build-time file for weeks and missed new projects. */
export const dynamic = "force-dynamic";

/**
 * The portfolio itself lives on a single route (the OS shell, see `page.tsx`),
 * and `/admin` is intentionally excluded (see robots.ts). Every visible project
 * has its own page here (`/projets/[slug]`). Project sites are left out, even
 * on `*.elwen.dev`: each host declares its own pages in its own sitemap.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getVisibleProjectSlugs();
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    ...slugs.map((slug) => ({
      url: `${SITE_URL}${projectPath(slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
