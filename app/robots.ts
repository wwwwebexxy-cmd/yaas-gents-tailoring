import { MetadataRoute } from "next";
import { brand } from "../data/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(brand.websiteUrl ? { sitemap: new URL("/sitemap.xml", brand.websiteUrl).toString() } : {}),
  };
}
