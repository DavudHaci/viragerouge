import Link from "next/link";
import type { Operator } from "@/lib/site";
import { formatDateFr, isSponsored } from "@/lib/site";
import { OperatorLink, primaryButton, secondaryButton } from "./OperatorLink";

export function BrandMark({ operator, size = "lg" }: { operator: Operator; size?: "lg" | "xl" }) {
  const text = size === "xl" ? "text-6xl sm:text-8xl" : "text-5xl sm:text-6xl";
  if (operator.logoPath) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={operator.logoPath} alt={operator.name} className="h-16 w-auto sm:h-20" />
    );
  }
  return <span className={`${text} font-display font-bold leading-none text-text`}>{operator.name}</span>;
}

/** Ligne de tableau d'affichage : marque à gauche, faits au centre, liens à droite. */
export function OperatorCard({ operator }: { operator: Operator }) {
  const sponsored = isSponsored(operator);
  const facts: [string, React.ReactNode][] = [
    ["Opérateur agréé", operator.legalEntity],
    ["Domaine officiel", operator.officialDomain],
    ["Catégorie présentée", operator.authorisedCategory],
    ["Agrément ANJ", operator.licenceReference.sportsBetting],
  ];

  return (
    <article
      className="grid bg-card lg:grid-cols-[19rem_minmax(0,1fr)_15rem]"
      aria-labelledby={`op-${operator.slug}`}
    >
      <div className="stripes flex flex-col justify-center gap-3 bg-red px-6 py-8 slant-r lg:pr-14">
        <h3 id={`op-${operator.slug}`} className="m-0">
          <BrandMark operator={operator} />
        </h3>
        <p className="text-sm font-semibold">Agréé par l&apos;ANJ</p>
        {sponsored ? <p className="w-fit bg-ink px-2 py-0.5 text-xs font-semibold">Lien rémunéré</p> : null}
      </div>

      <div className="flex flex-col justify-center gap-5 px-6 py-6">
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-semibold text-text">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm text-muted">
          18+. Offres soumises aux conditions de l&apos;opérateur. Vérifié le {formatDateFr(operator.lastVerified)} sur{" "}
          <a href={operator.regulatorySource} rel="noopener noreferrer" className="text-signal underline">
            anj.fr
          </a>
          .
        </p>
      </div>

      <div className="flex flex-col justify-center gap-3 px-6 pb-6 lg:py-6 lg:pl-0">
        <Link href={`/operateurs/${operator.slug}/`} className={primaryButton}>
          Voir la fiche<span className="sr-only"> de {operator.name}</span>
        </Link>
        <OperatorLink operator={operator} className={secondaryButton}>
          Site officiel<span className="sr-only"> de {operator.name}</span>
        </OperatorLink>
      </div>
    </article>
  );
}
