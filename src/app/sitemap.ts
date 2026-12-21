import type { MetadataRoute } from "next";
import { publishedOperators, siteConfig, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const PAGES = [
  "/",
  "/methodologie/",
  "/jeu-responsable/",
  "/a-propos/",
  "/contact/",
  "/mentions-legales/",
  "/politique-de-confidentialite/",
  "/conditions-utilisation/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((p) => ({ url: `${siteUrl}${p}`, lastModified: siteConfig.LAST_EDITORIAL_REVIEW })),
    ...publishedOperators.map((o) => ({
      url: `${siteUrl}/operateurs/${o.slug}/`,
      lastModified: o.lastVerified,
    })),
  ];
}
