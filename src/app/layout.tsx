import type { Metadata, Viewport } from "next";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/roboto/700.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RegulatoryWarning } from "@/components/RegulatoryWarning";
import { PreviewNotice } from "@/components/PageShell";
import { isProduction, siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Paris sportifs autorisés en France | ${siteConfig.WEBSITE_NAME}`,
    template: `%s | ${siteConfig.WEBSITE_NAME}`,
  },
  description:
    "Opérateurs de paris sportifs agréés par l'ANJ : domaine officiel, numéro d'agrément, conditions et aide aux joueurs.",
  applicationName: siteConfig.WEBSITE_NAME,
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr-FR" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenu"
          className="sr-only z-[60] bg-red px-4 py-2 font-semibold text-text focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Aller au contenu
        </a>
        <Header />
        <PreviewNotice />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <RegulatoryWarning />
      </body>
    </html>
  );
}
