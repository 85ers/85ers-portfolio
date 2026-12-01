import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://85ers.net/" }, { url: "https://85ers.net/privacy" }];
}
