import Link from "next/link";
import { LogoMark } from "./Logo";
import { AgeBadge } from "./Header";
import { ANJ_EXCLUSION_URL, ANJ_REGISTER_URL, JIS, publishedOperators, publisher, siteConfig } from "@/lib/site";

const LEGAL_LINKS = [
  { href: "/mentions-legales/", label: "Mentions légales" },
  { href: "/politique-de-confidentialite/", label: "Politique de confidentialité" },
  { href: "/conditions-utilisation/", label: "Conditions d'utilisation" },
  { href: "/methodologie/", label: "Méthodologie" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t-4 border-red bg-ink-2">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <p className="border-l-4 border-red bg-card p-5 text-base font-semibold leading-relaxed text-text">
          Tous les liens sortants de ce site vers des opérateurs de jeux renvoient exclusivement vers des opérateurs
          agréés par l&apos;Autorité nationale des jeux (ANJ) pour les paris sportifs en ligne en France, sur leur nom
          de domaine en «&nbsp;.fr&nbsp;» déclaré à l&apos;ANJ.{" "}
          <a href={ANJ_REGISTER_URL} rel="noopener noreferrer" className="text-signal underline">
            Consulter la liste officielle des opérateurs agréés
          </a>
          .
        </p>

        <h2 className="mt-8 text-2xl">Opérateurs présentés</h2>
        <ul className="mt-3 grid gap-3 text-sm text-muted md:grid-cols-3">
          {publishedOperators.map((op) => (
            <li key={op.slug}>
              <span className="font-semibold text-text">{op.legalEntity}</span> ({op.officialDomain})
              <br />
              Agrément ANJ paris sportifs n°&nbsp;{op.licenceReference.sportsBetting}
              {op.licenceReference.status === "PASS" ? null : " (numéro affiché par l'opérateur)"}
            </li>
          ))}
        </ul>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-8 w-8" />
              <span className="font-display text-2xl font-bold">{siteConfig.WEBSITE_NAME}</span>
            </div>
            <p className="mt-3 text-sm text-muted">
              Site éditorial d&apos;information publié par {publisher("PUBLISHER_NAME")}. Ce site n&apos;est pas un
              opérateur de jeux : il ne prend aucun pari, ne reçoit aucun dépôt et n&apos;ouvre aucun compte de jeu. Il
              ne détient pas d&apos;agrément ANJ, délivré aux seuls opérateurs de jeux.
              {siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS.length > 0
          ? " Il perçoit une rémunération pour des liens vers des opérateurs présentés, signalés par la mention « Lien rémunéré »."
          : null}
            </p>
          </div>

          <div>
            <h2 className="text-2xl">Informations</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-muted underline-offset-4 hover:text-text hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl">Aide aux joueurs</h2>
            <div className="mt-3 flex items-start gap-3 text-sm text-muted">
              <AgeBadge />
              <p>
                Les jeux d&apos;argent sont interdits aux mineurs. Besoin d&apos;aide&nbsp;? Joueurs Info Service&nbsp;:{" "}
                <a href={JIS.phoneHref} className="font-semibold text-text underline">
                  {JIS.phone}
                </a>{" "}
                (appel non surtaxé) ou{" "}
                <a href={JIS.url} rel="noopener noreferrer" className="text-text underline">
                  joueurs-info-service.fr
                </a>
                . Interdiction volontaire de jeux&nbsp;:{" "}
                <a href={ANJ_EXCLUSION_URL} rel="noopener noreferrer" className="text-text underline">
                  interdictiondejeux.anj.fr
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-xs text-muted">
          © {new Date().getUTCFullYear()} {publisher("PUBLISHER_NAME")} — Responsable du traitement des données&nbsp;:{" "}
          {publisher("DATA_CONTROLLER")} (voir la{" "}
          <Link href="/politique-de-confidentialite/" className="underline">
            politique de confidentialité
          </Link>
          ). Les noms et marques des opérateurs appartiennent à leurs titulaires respectifs.
        </p>
      </div>
    </footer>
  );
}
