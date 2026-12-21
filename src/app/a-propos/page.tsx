import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { publisher, siteConfig } from "@/lib/site";

export const metadata = pageMetadata(
  "/a-propos/",
  "À propos",
  `Qui publie ${siteConfig.WEBSITE_NAME}, dans quel but et selon quels principes éditoriaux.`,
);

export default function AboutPage() {
  return (
    <PageShell
      title="À propos"
      intro={`${siteConfig.WEBSITE_NAME} est une publication d'information sur les paris sportifs en ligne autorisés en France.`}
    >
      <h2>Ce que fait ce site</h2>
      <p>
        Nous présentons des informations vérifiables sur un petit nombre d&apos;opérateurs de paris sportifs agréés par
        l&apos;Autorité nationale des jeux (ANJ)&nbsp;: identité de l&apos;opérateur, agrément, domaine officiel,
        conditions d&apos;utilisation et outils de protection des joueurs.
      </p>

      <h2>Ce que ce site ne fait pas</h2>
      <ul>
        <li>Il ne propose aucun jeu d&apos;argent, ne prend aucun pari et ne reçoit aucun dépôt.</li>
        <li>Il ne crée aucun compte de jeu et ne collecte aucune donnée d&apos;inscription pour le compte d&apos;un opérateur.</li>
        <li>Il ne présente ni casino en ligne, ni machines à sous, ni opérateur non agréé.</li>
        <li>Il n&apos;attribue ni note, ni classement, ni avis d&apos;utilisateurs.</li>
      </ul>

      <h2>Statut</h2>
      <p>
        Ce site est un éditeur d&apos;information. Il ne détient pas d&apos;agrément de l&apos;ANJ, qui n&apos;est
        délivré qu&apos;aux opérateurs de jeux, et ne se présente pas comme approuvé par l&apos;ANJ ni par aucune autre
        autorité ou entreprise.
      </p>

      <h2>Éditeur</h2>
      <p>
        Le site est publié par {publisher("PUBLISHER_NAME")} ({publisher("PUBLISHER_LEGAL_STATUS")}, établi en{" "}
        {publisher("COUNTRY_OF_ESTABLISHMENT")}). Directeur de la publication&nbsp;: {publisher("PUBLICATION_DIRECTOR")}.
        Les informations complètes figurent dans les <Link href="/mentions-legales/">mentions légales</Link>.
      </p>

      <h2>Sélection et rémunération</h2>
      <p>
        {siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS.length > 0
          ? "Ce site perçoit une rémunération pour des liens vers des opérateurs présentés, signalés par la mention « Lien rémunéré ». "
          : null}
        Les raisons de la sélection, la manière dont les informations sont vérifiées et l&apos;éventuelle influence
        d&apos;une rémunération sont expliquées dans notre <Link href="/methodologie/">méthodologie</Link>.
      </p>

      <h2>Signaler une erreur</h2>
      <p>
        Une information vous semble inexacte ou périmée&nbsp;? Écrivez-nous via la page <Link href="/contact/">contact</Link>.
        Les corrections sont traitées selon la procédure décrite dans la méthodologie.
      </p>
    </PageShell>
  );
}
