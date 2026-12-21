import type { Metadata } from "next";
import { siteConfig } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${siteConfig.WEBSITE_NAME}`,
      description,
      url: path,
      siteName: siteConfig.WEBSITE_NAME,
      locale: "fr_FR",
      type: "website",
    },
  };
}
