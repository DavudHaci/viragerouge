import Link from "next/link";
import type { Metadata } from "next";
import { OperatorCard } from "@/components/OperatorCard";
import {
  ANJ_EXCLUSION_URL,
  ANJ_REGISTER_URL,
  JIS,
  formatDateFr,
  hasCampaignLink,
  isSponsored,
  publishedOperators,
  relationshipSummary,
  siteConfig,
} from "@/lib/site";

const count = publishedOperators.length;
/** The headline gives the number of sites so that it does not read as a complete list. */
const NUMBER_WORDS = ["", "Un", "Deux", "Trois", "Quatre", "Cinq", "Six", "Sept", "Huit", "Neuf", "Dix"];
const countWord = `${NUMBER_WORDS[count] ?? count} ${count > 1 ? "sites" : "site"}`;

export const metadata: Metadata = {
  title: { absolute: `${countWord} de paris sportifs ${count > 1 ? "agréés" : "agréé"} en France | ${siteConfig.WEBSITE_NAME}` },
  alternates: { canonical: "/" },
};

const countLabel = count === 1 ? "un opérateur" : `${count} opérateurs`;
const lastVerified = publishedOperators.map((o) => o.lastVerified).sort().at(-1) ?? siteConfig.LAST_EDITORIAL_REVIEW;

function Section({ id, title, lead, children }: { id: string; title: string; lead?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
      <div className="grid gap-x-12 gap-y-3 border-t border-line pt-6 lg:grid-cols-[1fr_1.2fr]">
        <h2 id={id} className="text-4xl sm:text-6xl">
          {title}
        </h2>
        {lead ? <div className="max-w-xl self-end text-muted">{lead}</div> : null}
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

function CommercialDisclosure() {
  const relationships = siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS;
  let body: React.ReactNode;
  if (relationships.length > 0) {
    body = (
      <>
        <p>
          Ce site perçoit une rémunération pour les liens vers les opérateurs indiqués ci-dessous. Ces liens portent la
          mention «&nbsp;Lien rémunéré&nbsp;». L&apos;ordre d&apos;affichage n&apos;en dépend pas.
        </p>
        <ul className="mt-2 list-disc pl-5">
          {relationships.map((r) => (
            <li key={r.operatorSlug}>
              <span className="font-semibold text-text">
                {publishedOperators.find((o) => o.slug === r.operatorSlug)?.name ?? r.operatorSlug}
              </span>
              . {relationshipSummary(r)}
            </li>
          ))}
        </ul>
      </>
    );
  } else if (siteConfig.COMMERCIAL_RELATIONSHIPS_CONFIRMED) {
    body = (
      <p>
        Ce site ne perçoit actuellement aucune rémunération des opérateurs présentés. Les liens «&nbsp;Site
        officiel&nbsp;» mènent directement au site de l&apos;opérateur.
      </p>
    );
  } else {
    body = <p>[À compléter : ACTUAL_COMMERCIAL_RELATIONSHIPS et COMMERCIAL_RELATIONSHIPS_CONFIRMED]</p>;
  }
  return (
    <aside
      aria-labelledby="transparence"
      className="mx-auto mt-10 max-w-7xl px-4 sm:px-6"
    >
      <div className="border-l-4 border-red bg-ink-2 p-5 text-sm text-muted">
        <h2 id="transparence" className="mb-2 text-2xl text-text">
          Transparence commerciale
        </h2>
        {body}
        {publishedOperators.some(hasCampaignLink) ? (
          <p className="mt-2">
            Les liens «&nbsp;Site officiel&nbsp;» comportent des paramètres de campagne (utm), qui indiquent à
            l&apos;opérateur l&apos;origine de la visite. Ils sont identiques pour tous les visiteurs.
          </p>
        ) : null}
        <p className="mt-2">
          Les opérateurs sont présentés par ordre alphabétique. Aucune note ni aucun classement n&apos;est attribué.{" "}
          <Link href="/methodologie/" className="text-signal underline">
            Notre méthodologie
          </Link>
        </p>
      </div>
    </aside>
  );
}

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Comment savoir si un site de paris sportifs est autorisé en France ?",
    a: (
      <>
        Vérifiez que son nom de domaine en «&nbsp;.fr&nbsp;» apparaît dans la{" "}
        <a href={ANJ_REGISTER_URL} rel="noopener noreferrer">
          liste des opérateurs agréés publiée par l&apos;ANJ
        </a>
        , pour la catégorie «&nbsp;Paris sportifs&nbsp;». Un site absent de cette liste n&apos;est pas autorisé à
        proposer des paris en ligne aux joueurs situés en France.
      </>
    ),
  },
  {
    q: `Pourquoi ce guide ne présente-t-il ${count === 1 ? "qu'un opérateur" : `que ${countLabel}`} ?`,
    a: (
      <>
        Nous ne présentons que des opérateurs dont nous avons vérifié l&apos;agrément sur la liste de l&apos;ANJ. La
        date, le pays et le résultat des contrôles du lien vers leur site figurent sur chaque fiche.{" "}
        {publishedOperators.some(isSponsored)
          ? "Ce site est rémunéré pour les liens vers des opérateurs présentés. "
          : null}
        Cette sélection volontairement limitée ne constitue pas
        une comparaison de l&apos;ensemble du marché français.{" "}
        <Link href="/methodologie/">Voir la méthodologie</Link>.
      </>
    ),
  },
  {
    q: "Puis-je parier sur ce site ?",
    a: "Non. Ce site est une publication d'information. Il ne prend aucun pari, ne reçoit aucun dépôt et ne crée aucun compte de jeu. Toute opération de jeu se fait directement sur le site de l'opérateur agréé.",
  },
  {
    q: "Les casinos en ligne sont-ils autorisés en France ?",
    a: "Non. En ligne, seuls les paris sportifs, les paris hippiques et le poker peuvent être proposés par des opérateurs agréés par l'ANJ, ainsi que les jeux de loterie de la Française des Jeux. Les machines à sous, la roulette ou le blackjack en ligne ne sont pas autorisés, et ce site n'en fait pas la promotion.",
  },
  {
    q: "Que faire si je pense jouer de manière excessive ?",
    a: (
      <>
        Contactez Joueurs Info Service au <a href={JIS.phoneHref}>{JIS.phone}</a> (appel non surtaxé) ou sur{" "}
        <a href={JIS.url} rel="noopener noreferrer">
          joueurs-info-service.fr
        </a>
        . Vous pouvez aussi fixer des limites de dépôt et de mise auprès de votre opérateur, ou demander une
        interdiction volontaire de jeux auprès de l&apos;ANJ.
      </>
    ),
  },
  {
    q: "Comment demander une interdiction volontaire de jeux ?",
    a: (
      <>
        La demande se fait auprès de l&apos;ANJ, sur{" "}
        <a href={ANJ_EXCLUSION_URL} rel="noopener noreferrer">
          interdictiondejeux.anj.fr
        </a>
        . Elle s&apos;applique à tous les opérateurs de jeux en ligne agréés, aux casinos et aux clubs de jeux, pour une
        durée minimale de trois ans.
      </>
    ),
  },
];

export default function HomePage() {
  const sorted = [...publishedOperators].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  return (
    <>
      <section className="relative overflow-hidden bg-red">
        <div className="stripes absolute inset-0" aria-hidden="true" />
        <svg
          viewBox="0 0 600 600"
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute -bottom-24 -right-24 hidden h-[130%] text-ink md:block"
        >
          {[90, 170, 250, 330, 410, 490].map((r) => (
            <path
              key={r}
              d={`M${600 - r} 600 A${r} ${r} 0 0 1 600 ${600 - r}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="34"
            />
          ))}
        </svg>
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-20 sm:pt-20">
          <h1 className="max-w-3xl text-[3.4rem] leading-[0.92] sm:text-8xl">
            {countWord} de paris sportifs {count > 1 ? "agréés" : "agréé"} en France
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium">
            Pour chaque opérateur&nbsp;: la société, le domaine officiel, le numéro d&apos;agrément ANJ et les protections
            prévues pour les joueurs. Ni cote, ni bonus, ni classement.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#operateurs"
              className="slant-btn inline-flex min-h-12 items-center justify-center bg-ink px-7 font-semibold transition-colors hover:bg-text hover:text-ink"
            >
              Voir les opérateurs
            </Link>
            <Link
              href="/methodologie/"
              className="inline-flex min-h-12 items-center justify-center px-4 font-semibold underline"
            >
              Comment nous vérifions
            </Link>
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-ink-2">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 px-4 sm:px-6 lg:grid-cols-4">
          {[
            [String(count), count > 1 ? "opérateurs présentés" : "opérateur présenté"],
            [formatDateFr(lastVerified).replace(/ \d{4}$/, ""), "dernière vérification sur anj.fr"],
            ["18+", "paris interdits aux mineurs"],
            [JIS.phone, "aide gratuite et anonyme"],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end py-5">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="font-display text-3xl font-bold leading-none sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <CommercialDisclosure />

      <Section
        id="operateurs"
        title={count === 1 ? "L'opérateur présenté" : "Les opérateurs présentés"}
        lead={
          <p>
            Par ordre alphabétique. Il ne s&apos;agit pas d&apos;un comparatif exhaustif&nbsp;: d&apos;autres opérateurs
            sont agréés par l&apos;ANJ.
          </p>
        }
      >
        <div className="grid gap-4">
          {sorted.map((op) => (
            <OperatorCard key={op.slug} operator={op} />
          ))}
        </div>
        {sorted.some(isSponsored) ? (
          <p className="mt-4 text-sm text-muted">Les liens marqués «&nbsp;lien rémunéré&nbsp;» sont des liens commerciaux.</p>
        ) : null}
      </Section>

      <Section id="anj" title="Comprendre l'agrément ANJ">
        <div className="prose-fr max-w-3xl text-muted">
          <p>
            L&apos;Autorité nationale des jeux (ANJ) est l&apos;autorité administrative indépendante qui régule les jeux
            d&apos;argent et de hasard en France. Elle a succédé à l&apos;ARJEL en 2020.
          </p>
          <p>
            Depuis la loi du 12 mai 2010, trois activités de jeux en ligne peuvent être proposées par des opérateurs
            privés, à condition d&apos;avoir obtenu un agrément&nbsp;: les paris sportifs, les paris hippiques et le
            poker (appelé «&nbsp;jeux de cercle&nbsp;»). Chaque agrément porte sur une activité précise et sur un ou
            plusieurs noms de domaine en «&nbsp;.fr&nbsp;».
          </p>
          <p>
            Un opérateur peut donc être agréé pour le poker sans l&apos;être pour les paris sportifs, ou
            l&apos;inverse. Sur chaque fiche, nous indiquons les catégories inscrites sur la liste de l&apos;ANJ et
            précisons celle que nous présentons.
          </p>
          <p>
            <a href={ANJ_REGISTER_URL} rel="noopener noreferrer">
              Consulter la liste officielle des opérateurs agréés sur anj.fr
            </a>
          </p>
        </div>
      </Section>

      <Section
        id="comparaison"
        title="Informations comparées"
        lead={
          <p>Uniquement ce que l&apos;on peut vérifier auprès de l&apos;ANJ ou sur le site de l&apos;opérateur.</p>
        }
      >
        <div className="overflow-x-auto border border-line" role="region" aria-label="Tableau comparatif, défilable horizontalement" tabIndex={0}>
          <table className={`w-full border-collapse text-left text-sm ${count > 1 ? "min-w-[46rem]" : ""}`}>
            <caption className="sr-only">Informations réglementaires des opérateurs présentés</caption>
            <thead className="bg-red">
              <tr>
                <th scope="col" className="p-3 font-semibold text-text">
                  Critère
                </th>
                {sorted.map((op) => (
                  <th key={op.slug} scope="col" className="p-3 font-display text-2xl font-bold text-text">
                    {op.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ["Opérateur agréé", (o) => o.legalEntity],
                  ["Sites inscrits à l'ANJ", (o) => o.anjRegisteredSites.join(", ")],
                  ["Catégories agréées", (o) => o.anjCategories.join(", ")],
                  ["Catégorie présentée", (o) => o.authorisedCategory],
                  ["N° d'agrément paris sportifs", (o) => o.licenceReference.sportsBetting],
                  ["Dernière vérification", (o) => formatDateFr(o.lastVerified)],
                ] as [string, (o: (typeof sorted)[number]) => string][]
              ).map(([label, get]) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="p-3 align-top font-medium text-muted">
                    {label}
                  </th>
                  {sorted.map((op) => (
                    <td key={op.slug} className="p-3 align-top">
                      {get(op)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-14 font-display text-3xl font-bold">Ce qu&apos;il faut vérifier avant d&apos;ouvrir un compte</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {[
            [
              "Le nom de domaine",
              "L'adresse doit être exactement le domaine en .fr inscrit à l'ANJ. Méfiez-vous des sites aux noms proches ou en .com.",
            ],
            [
              "Les conditions générales",
              "Elles fixent les règles de retrait, de clôture de compte et de traitement des réclamations. Elles priment sur toute présentation commerciale.",
            ],
            [
              "Les conditions des offres",
              "Une offre de bienvenue est toujours soumise à conditions : montant minimum, type de pari concerné, délai. Lisez-les en entier.",
            ],
            [
              "Vos limites",
              "Fixez une limite de dépôt et de mise dès l'inscription. Ne pariez jamais de l'argent emprunté ou destiné à vos dépenses courantes.",
            ],
          ].map(([t, d]) => (
            <li key={t} className="border-t-2 border-line bg-card p-6">
              <p className="text-lg font-semibold text-text">{t}</p>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="jeu-responsable" title="Jeu responsable : où trouver de l'aide">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="stripes bg-red p-6">
            <p className="text-lg font-bold">Joueurs Info Service</p>
            <p className="mt-2 text-sm">Service public d&apos;information et d&apos;aide, gratuit et anonyme.</p>
            <p className="mt-4 font-display text-5xl font-bold leading-none">
              <a href={JIS.phoneHref}>{JIS.phone}</a>
            </p>
            <p className="mt-1 text-sm">Appel non surtaxé</p>
            <a href={JIS.url} rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold underline">
              joueurs-info-service.fr
            </a>
          </div>
          <div className="border-t-2 border-line bg-card p-6">
            <p className="text-lg font-bold">Les risques</p>
            <p className="mt-2 text-sm text-muted">
              Parier comporte un risque réel de perte d&apos;argent. Le jeu peut entraîner une dépendance, des dettes et
              des conflits familiaux. Le pari ne doit jamais être considéré comme une source de revenus.
            </p>
          </div>
          <div className="border-t-2 border-line bg-card p-6">
            <p className="text-lg font-bold">Protection des mineurs et interdiction de jeux</p>
            <p className="mt-2 text-sm text-muted">
              Les jeux d&apos;argent sont interdits aux moins de 18 ans. Toute personne peut demander à être interdite de
              jeux auprès de l&apos;ANJ.
            </p>
            <a href={ANJ_EXCLUSION_URL} rel="noopener noreferrer" className="mt-3 inline-block text-sm text-signal underline">
              interdictiondejeux.anj.fr
            </a>
          </div>
        </div>
        <p className="mt-4">
          <Link href="/jeu-responsable/" className="text-signal underline">
            Lire notre page complète sur le jeu responsable
          </Link>
        </p>
      </Section>

      <Section id="faq" title="Questions fréquentes">
        <div className="max-w-3xl divide-y divide-line border border-line bg-card">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="flex items-start justify-between gap-4 font-semibold">
                <span>{item.q}</span>
                <span aria-hidden="true" className="text-signal transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="prose-fr mt-3 text-sm text-muted">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
