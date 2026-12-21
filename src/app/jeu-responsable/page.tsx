import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { ANJ_EXCLUSION_URL, JIS } from "@/lib/site";

export const metadata = pageMetadata(
  "/jeu-responsable/",
  "Jeu responsable",
  "Risques des paris sportifs, protection des mineurs, outils de modération, interdiction volontaire de jeux et aide de Joueurs Info Service.",
);

export default function ResponsibleGamblingPage() {
  return (
    <PageShell
      title="Jeu responsable"
      intro="Parier doit rester un loisir ponctuel. Cette page rappelle les risques, les protections prévues par la loi et les services d'aide."
    >
      <div className="border-l-4 border-red bg-card p-6">
        <p className="m-0 font-bold">Joueurs Info Service — aide gratuite et anonyme</p>
        <p className="m-0 mt-2 font-display text-5xl font-bold leading-none">
          <a href={JIS.phoneHref}>
            {JIS.phone}
          </a>
        </p>
        <p className="m-0 text-sm text-muted">Appel non surtaxé</p>
        <p className="m-0 mt-2">
          <a href={JIS.url} rel="noopener noreferrer">
            www.joueurs-info-service.fr
          </a>
        </p>
      </div>

      <h2>Les risques</h2>
      <ul>
        <li>
          <strong>Pertes d&apos;argent</strong>&nbsp;: les cotes intègrent la marge de l&apos;opérateur. Sur la durée,
          l&apos;espérance de gain est donc négative pour le parieur.
        </li>
        <li>
          <strong>Addiction</strong>&nbsp;: le jeu peut devenir compulsif. Les signes d&apos;alerte sont notamment le
          fait de miser plus pour «&nbsp;se refaire&nbsp;», de cacher ses pertes, d&apos;emprunter pour jouer ou de
          négliger ses proches et son travail.
        </li>
        <li>
          <strong>Conséquences familiales et sociales</strong>&nbsp;: dettes, tensions et isolement peuvent toucher
          l&apos;entourage du joueur.
        </li>
      </ul>

      <h2>Protection des mineurs</h2>
      <p>
        Les jeux d&apos;argent sont interdits aux moins de 18 ans, y compris en ligne. Les opérateurs agréés doivent
        vérifier l&apos;âge et l&apos;identité des joueurs. Les parents peuvent installer un contrôle parental sur les
        appareils utilisés par leurs enfants et ne jamais partager leurs identifiants de compte de jeu.
      </p>

      <h2>Les outils de modération</h2>
      <p>
        Les opérateurs agréés en France doivent proposer à leurs clients des outils pour encadrer leur pratique, comme
        des limites de dépôt et de mise ou l&apos;exclusion temporaire de leur compte. Fixez ces limites dès
        l&apos;inscription, à froid, plutôt qu&apos;après une perte.
      </p>

      <h2>L&apos;interdiction volontaire de jeux</h2>
      <p>
        Toute personne peut demander à être interdite de jeux auprès de l&apos;ANJ. L&apos;interdiction s&apos;applique
        aux sites de jeux et de paris en ligne agréés, aux casinos et aux clubs de jeux, et à certains points de vente
        avec compte joueur. Elle est prononcée pour une durée minimale de trois ans.
      </p>
      <p>
        <a href={ANJ_EXCLUSION_URL} rel="noopener noreferrer">
          Demander une interdiction volontaire de jeux (interdictiondejeux.anj.fr)
        </a>
      </p>

      <h2>Quelques repères</h2>
      <ul>
        <li>Décidez à l&apos;avance d&apos;un budget que vous pouvez perdre sans conséquence.</li>
        <li>Ne cherchez jamais à récupérer une perte en misant davantage.</li>
        <li>Ne pariez pas sous l&apos;effet de l&apos;alcool, de la fatigue ou d&apos;une émotion forte.</li>
        <li>Faites des pauses et comptez le temps passé à parier.</li>
        <li>Parlez-en à un proche ou à Joueurs Info Service si le jeu devient une source d&apos;inquiétude.</li>
      </ul>
    </PageShell>
  );
}
