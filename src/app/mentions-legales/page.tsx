import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { isBlank } from "@/lib/rules.mjs";
import { publisher, siteConfig, siteUrl } from "@/lib/site";

export const metadata = pageMetadata(
  "/mentions-legales/",
  "Mentions légales",
  "Éditeur, directeur de la publication et hébergeur du site.",
);

export default function LegalNoticePage() {
  return (
    <PageShell title="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>
        Site&nbsp;: {siteConfig.WEBSITE_NAME} ({siteUrl.replace(/^https?:\/\//, "")})
        <br />
        Éditeur&nbsp;: {publisher("PUBLISHER_NAME")}
        {siteConfig.PUBLISHER_TYPE === "sole_trader" && siteConfig.COUNTRY_OF_ESTABLISHMENT === "France"
          ? ", entrepreneur individuel (EI)"
          : null}
        <br />
        Forme juridique&nbsp;: {publisher("PUBLISHER_LEGAL_STATUS")}
        {siteConfig.PUBLISHER_TYPE !== "individual" ? (
          <>
            <br />
            Immatriculation&nbsp;: {publisher("PUBLISHER_REGISTRATION")}
          </>
        ) : null}
        {siteConfig.PUBLISHER_TYPE === "company" ? (
          <>
            <br />
            Capital social&nbsp;: {publisher("PUBLISHER_SHARE_CAPITAL")}
          </>
        ) : null}
        {!isBlank(siteConfig.PUBLISHER_VAT_NUMBER) ? (
          <>
            <br />
            Numéro de TVA&nbsp;: {siteConfig.PUBLISHER_VAT_NUMBER}
          </>
        ) : null}
        <br />
        Pays d&apos;établissement&nbsp;: {publisher("COUNTRY_OF_ESTABLISHMENT")}
        <br />
        Adresse&nbsp;: {publisher("PUBLISHER_ADDRESS")}
        {!isBlank(siteConfig.PUBLISHER_PHONE) ? (
          <>
            <br />
            Téléphone&nbsp;: {siteConfig.PUBLISHER_PHONE}
          </>
        ) : null}
        <br />
        Courriel&nbsp;: {publisher("CONTACT_EMAIL")}
      </p>

      <h2>Directeur de la publication</h2>
      <p>
        {publisher("PUBLICATION_DIRECTOR")}
        {!isBlank(siteConfig.EDITORIAL_MANAGER) ? (
          <>
            <br />
            Responsable de la rédaction&nbsp;: {siteConfig.EDITORIAL_MANAGER}
          </>
        ) : null}
      </p>

      <h2>Hébergeur</h2>
      <p>
        {publisher("HOSTING_PROVIDER")}
        <br />
        Adresse&nbsp;: {publisher("HOSTING_ADDRESS")}
        {!isBlank(siteConfig.HOSTING_PHONE) ? (
          <>
            <br />
            Téléphone&nbsp;: {siteConfig.HOSTING_PHONE}
          </>
        ) : null}
      </p>

      <h2>Nature du site</h2>
      <p>
        Ce site est une publication d&apos;information. Il n&apos;est pas un opérateur de jeux d&apos;argent et de
        hasard&nbsp;: il ne propose aucun jeu, ne prend aucun pari et ne reçoit ni mise ni
        dépôt de joueurs. Il ne détient pas
        d&apos;agrément de l&apos;Autorité nationale des jeux.
        {siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS.length > 0
          ? " Il perçoit une rémunération pour des liens vers des opérateurs présentés, signalés par la mention « Lien rémunéré »."
          : null}
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, la charte graphique et le logo de {siteConfig.WEBSITE_NAME} sont la propriété de l&apos;éditeur. Les
        noms et marques des opérateurs cités appartiennent à leurs titulaires respectifs et ne sont utilisés que pour les
        identifier. Aucun logo d&apos;opérateur n&apos;est reproduit sans autorisation.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Voir la <Link href="/politique-de-confidentialite/">politique de confidentialité</Link>.
      </p>
    </PageShell>
  );
}
