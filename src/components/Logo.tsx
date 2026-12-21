import Link from "next/link";
import { siteConfig } from "@/lib/site";

/** Deux rangs d'un virage de stade, vus du dessus. Sert aussi de favicon. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path d="M10 0H64L54 64H0Z" fill="#C8102E" />
      <path d="M16 50C16 30 30 16 50 16" fill="none" stroke="#fff" strokeWidth="6" />
      <path d="M31 50C31 39 39 31 50 31" fill="none" stroke="#fff" strokeWidth="6" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${siteConfig.WEBSITE_NAME} — accueil`}>
      <LogoMark />
      <span className="font-display text-[1.75rem] font-bold leading-none">{siteConfig.WEBSITE_NAME}</span>
    </Link>
  );
}
