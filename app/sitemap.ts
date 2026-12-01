import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const paths = [
  "/",
  "/car-wash-manjeri",
  "/interior-car-cleaning-manjeri",
  "/services",
  "/protection",
  "/styling",
  "/gallery",
  "/about",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path, index) => ({
    url: path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: index < 3 ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.includes("car-wash") ? 0.9 : 0.7,
  }));
}
