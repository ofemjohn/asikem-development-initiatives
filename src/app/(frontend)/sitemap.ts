import type { MetadataRoute } from "next";
import { getServices } from "@/lib/cms";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/about", "/what-we-do", "/gallery", "/get-help", "/get-involved", "/contact"];
  const services = await getServices().catch(() => []);
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, priority: p ? 0.7 : 1 })),
    ...services.map((s) => ({ url: `${site.url}/what-we-do/${s.slug}`, priority: 0.5 })),
  ];
}
