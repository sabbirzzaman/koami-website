import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/support", "/privacy", "/terms"].map((path) => ({
    url: `https://koami.app${path}`,
  }));
}
