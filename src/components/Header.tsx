import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/#operateurs", label: "Opérateurs" },
  { href: "/#comparaison", label: "Comparaison" },
  { href: "/methodologie/", label: "Méthodologie" },
  { href: "/jeu-responsable/", label: "Jeu responsable" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];

export function AgeBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-9 shrink-0 items-center justify-center bg-text px-2 font-display text-lg font-bold leading-none text-ink ${className}`}
      role="img"
      aria-label="Réservé aux personnes majeures (18 ans et plus)"
    >
      18+
    </span>
  );
}

export function Header() {
  return (
    <header className="border-b-4 border-red bg-ink">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-4 py-3 sm:px-6">
        <Logo />
        <AgeBadge className="lg:order-last" />
        <nav aria-label="Navigation principale" className="w-full lg:ml-auto lg:w-auto">
          <ul className="-mx-2 flex flex-wrap items-center">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-block px-2 py-2 text-[0.9375rem] font-medium text-muted decoration-red decoration-2 underline-offset-8 hover:text-text hover:underline sm:px-3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
