import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { publisher, siteConfig } from "@/lib/site";

export const metadata = pageMetadata(
  "/conditions-utilisation/",
  "Conditions d'utilisation",
  "Conditions d'utilisation du site d'information sur les paris sportifs autorisés en France.",
);

export default function TermsPage() {
  return (
    <PageShell title="Conditions d'utilisation">
      <h2>Objet</h2>
      <p>
        Les présentes conditions encadrent l&apos;utilisation de {siteConfig.WEBSITE_NAME}, site d&apos;information édité
        par {publisher("PUBLISHER_NAME")}. En consultant le site, vous acceptez ces conditions.
      </p>

      <h2>Public concerné</h2>
      <p>
        Le site traite de jeux d&apos;argent. Il s&apos;adresse exclusivement aux personnes majeures. Les jeux
        d&apos;argent sont interdits aux mineurs.
      </p>

      <h2>Nature du service</h2>
      <p>
        Le site fournit des informations générales sur des opérateurs de paris sportifs agréés en France. Il ne propose
        aucun jeu, ne prend aucun pari, ne reçoit aucun dépôt et n&apos;ouvre aucun compte. Les informations publiées ne
        constituent ni un conseil de pari, ni un conseil financier.
        {siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS.length > 0
          ? " Il perçoit une rémunération pour des liens vers des opérateurs présentés, signalés par la mention « Lien rémunéré »."
          : null}
      </p>

      <h2>Exactitude des informations</h2>
      <p>
        Les informations sont vérifiées à la date indiquée sur chaque page. Les conditions des opérateurs pouvant
        évoluer, seules les informations publiées par l&apos;opérateur et par l&apos;ANJ font foi. Pour signaler une
        erreur, utilisez la <Link href="/contact/">page contact</Link>.
      </p>

      <h2>Liens externes</h2>
      <p>
        Le site contient des liens directs vers les sites officiels d&apos;opérateurs agréés et vers des sources
        publiques (ANJ, Joueurs Info Service, CNIL). L&apos;utilisation des sites des opérateurs est régie par leurs
        propres conditions générales. L&apos;éditeur n&apos;est pas responsable de leur contenu.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les contenus originaux du site sont protégés. Toute reproduction substantielle sans autorisation de
        l&apos;éditeur est interdite. Les marques des opérateurs appartiennent à leurs titulaires.
      </p>

      <h2>Modification</h2>
      <p>
        L&apos;éditeur peut modifier ces conditions. La date de dernière mise à jour figure en haut de cette page.
      </p>

      <h2>Droit applicable</h2>
      <p>Les présentes conditions sont soumises au droit français.</p>
    </PageShell>
  );
}
