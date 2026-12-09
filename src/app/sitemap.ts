import type { MetadataRoute } from "next";
import { locations, regionOrder, site } from "@/data/site-data";
import { locationPath, regionPath } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...regionOrder.map((r) => ({ url: `${site.url}${regionPath(r)}`, lastModified: now, priority: 0.8 })),
    ...locations.filter((l) => !l.noindex).map((l) => ({ url: `${site.url}${locationPath(l)}`, lastModified: now, priority: 0.7 })),
  ];
}
