import type { MetadataRoute } from "next";
import { projects, site } from "@/content/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/experience", "/certificates", "/contact", ...projects.map((p) => p.study ?? `/work/${p.slug}`)].map((path) => ({ url: site.url + path }));
}
