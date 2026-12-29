import type { MetadataRoute } from "next";
import { clinicInfo } from "@/data/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/training", "/contact"];

  return routes.map((route) => ({
    url: `${clinicInfo.domain}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
