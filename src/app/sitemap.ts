import type { MetadataRoute } from "next";
import { projects, site } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...projects.flatMap((p) => p.study ?? [])].map((path) => ({ url: site.url + path }));
}
