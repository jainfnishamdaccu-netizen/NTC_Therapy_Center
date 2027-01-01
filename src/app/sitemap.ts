import type { MetadataRoute } from "next";
import { clinicInfo } from "@/data/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/training",
    "/contact",
    "/hijama-cupping-therapy-tamil-book-dr-zainab-nisha",
    "/salt-the-hidden-healer-uppu-tamil-naturopathy-book",
  ];

  return routes.map((route) => ({
    url: `${clinicInfo.domain}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
