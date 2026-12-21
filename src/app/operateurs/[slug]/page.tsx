import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BrandMark } from "@/components/OperatorCard";
import { OperatorLink } from "@/components/OperatorLink";
import { pageMetadata } from "@/lib/metadata";
import { ANJ_EXCLUSION_URL, JIS, countryNameFr, formatDateFr, hasCampaignLink, isSponsored, publishedOperators, relationshipSummary, siteConfig } from "@/lib/site";
import type { VerificationStatus } from "@/lib/site";

export const dynamicParams = false;

const STATUS_LABELS: Record<VerificationStatus, string> = {
  PASS: "vérifié",
  FAIL: "échec",
  "MANUAL REVIEW REQUIRED": "vérification complémentaire requise",
};

export function generateStaticParams() {
  return publishedOperators.map((o) => ({ slug: o.slug }));
}

function getOperator(slug: string) {
  return publishedOperators.find((o) => o.slug === slug);
}

export async function generateMetadata(props: PageProps<"/operateurs/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const op = getOperator(slug);
  if (!op) return {};
  return pageMetadata(
    `/operateurs/${op.slug}/`,
    `${op.name} : agrément ANJ et informations`,
    `${op.name} (${op.officialDomain}) : opérateur ${op.legalEntity}, agrément ANJ, conditions, limites et protection des joueurs.`,
  );
}

function Block({ id, title, paragraphs }: { id: string; title: string; paragraphs: string[] }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </section>
  );
}

export default async function OperatorPage(props: PageProps<"/operateurs/[slug]">) {
  const { slug } = await props.params;
  const op = getOperator(slug);
  if (!op) notFound();
  const sponsored = isSponsored(op);
  const relationship = siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS.find((r) => r.operatorSlug === op.slug);

  return (
    <article>
      <header className="stripes bg-red">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <nav aria-label="Fil d'Ariane" className="text-sm font-medium">
            <Link href="/" className="underline">
              Accueil
            </Link>{" "}
            / <span aria-current="page">{op.name}</span>
          </nav>
          <h1 className="mt-6">
            <BrandMark operator={op} size="xl" />
            <span className="mt-3 block text-2xl sm:text-3xl">Paris sportifs sur {op.officialDomain}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg">{op.description}</p>
          <p className="mt-2 text-sm">Informations vérifiées le {formatDateFr(op.lastVerified)}.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <OperatorLink
              operator={op}
              className="slant-btn inline-flex min-h-12 items-center justify-center bg-ink px-7 py-2.5 font-semibold text-text transition-colors hover:bg-text hover:text-ink"
            >
              Site officiel ({op.officialDomain})
            </OperatorLink>
            {sponsored ? <span className="text-sm font-semibold">Contenu commercial — lien rémunéré</span> : null}
          </div>
        </div>
      </header>

      <div className="prose-fr mx-auto mt-2 max-w-3xl px-4 text-[1.0625rem] sm:px-6">
        <Block id="presentation" title="Présentation" paragraphs={op.sections.presentation} />
        <Block id="identite" title="Identité juridique" paragraphs={op.sections.legalIdentity} />

        <section aria-labelledby="agrement">
          <h2 id="agrement">Agrément ANJ</h2>
          <p>{op.anjRegisterCheck.evidence}</p>
          <p>
            Numéro d&apos;agrément paris sportifs&nbsp;:{" "}
            <span className="font-mono">{op.licenceReference.sportsBetting}</span>. {op.licenceReference.note}
          </p>
          <p>
            Vérification de la liste ANJ effectuée le {formatDateFr(op.anjRegisterCheck.date)}.{" "}
            <a href={op.regulatorySource} rel="noopener noreferrer">
              Consulter la liste des opérateurs agréés
            </a>
            .
          </p>
        </section>

        <Block id="activites" title="Activités autorisées" paragraphs={op.sections.authorisedActivities} />

        <section aria-labelledby="conditions">
          <h2 id="conditions">Conditions d&apos;utilisation</h2>
          {op.sections.terms.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {op.termsUrl ? (
            <p>
              <a href={op.termsUrl} rel="noopener noreferrer">
                Conditions générales publiées par l&apos;opérateur
              </a>
            </p>
          ) : null}
        </section>

        <section aria-labelledby="limites">
          <h2 id="limites">Limites et restrictions</h2>
          {op.sections.restrictions.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <ul>
            {op.limitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="protection">
          <h2 id="protection">Protection des joueurs</h2>
          {op.sections.playerProtection.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            Aide gratuite et anonyme&nbsp;: Joueurs Info Service, <a href={JIS.phoneHref}>{JIS.phone}</a> (appel non
            surtaxé), <a href={JIS.url} rel="noopener noreferrer">joueurs-info-service.fr</a>. Interdiction volontaire de
            jeux&nbsp;: <a href={ANJ_EXCLUSION_URL} rel="noopener noreferrer">interdictiondejeux.anj.fr</a>.
          </p>
        </section>

        <section aria-labelledby="sources">
          <h2 id="sources">Sources officielles</h2>
          <ul>
            {op.officialSources.map((s) => (
              <li key={s.url}>
                <a href={s.url} rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            Historique de vérification du lien vers le site de l&apos;opérateur&nbsp;:
          </p>
          <ul className="text-sm text-muted">
            {op.browserChecks.map((c, i) => (
              <li key={`${c.date}-${i}`}>
                {formatDateFr(c.date)} — pays du contrôle&nbsp;: {countryNameFr(c.testCountry)} — {STATUS_LABELS[c.result]} —{" "}
                {c.observation}
              </li>
            ))}
          </ul>
          {op.browserChecks.some((c) => c.testCountry === "FR") ? null : (
            <p className="text-sm text-muted">Aucun contrôle effectué depuis la France n&apos;est encore enregistré.</p>
          )}
        </section>

        <section aria-labelledby="transparence">
          <h2 id="transparence">Transparence commerciale</h2>
          {relationship ? (
            <p>
              Contenu commercial&nbsp;: ce site perçoit une rémunération pour le lien vers {op.name}.{" "}
              {relationshipSummary(relationship)} Les opérateurs sont affichés par ordre alphabétique, sans lien avec cette
              rémunération.
            </p>
          ) : siteConfig.COMMERCIAL_RELATIONSHIPS_CONFIRMED ? (
            <p>
              Ce site ne perçoit aucune rémunération de {op.legalEntity}. Le lien «&nbsp;Site officiel&nbsp;» mène
              directement à {op.officialUrl}.
            </p>
          ) : (
            <p>[À compléter : ACTUAL_COMMERCIAL_RELATIONSHIPS et COMMERCIAL_RELATIONSHIPS_CONFIRMED]</p>
          )}
          {hasCampaignLink(op) ? (
            <p>
              Ce lien comporte des paramètres de campagne (utm), qui indiquent à l&apos;opérateur l&apos;origine de la
              visite. Ils sont identiques pour tous les visiteurs.
            </p>
          ) : null}
          <p>
            Cette fiche est rédigée par notre rédaction. L&apos;opérateur ne la relit pas avant publication.{" "}
            <Link href="/methodologie/">Notre méthodologie</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
