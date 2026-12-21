import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { JIS, publisher, siteConfig } from "@/lib/site";
import { isBlank } from "@/lib/rules.mjs";

export const metadata = pageMetadata(
  "/contact/",
  "Contact",
  "Contacter l'éditeur pour signaler une erreur, demander une correction ou exercer vos droits.",
);

export default function ContactPage() {
  const email = siteConfig.CONTACT_EMAIL;
  return (
    <PageShell
      title="Contact"
      intro="Pour signaler une information inexacte, demander une correction ou exercer vos droits sur vos données."
    >
      <h2>Écrire à l&apos;éditeur</h2>
      <p>
        Courriel&nbsp;:{" "}
        {isBlank(email) ? publisher("CONTACT_EMAIL") : <a href={`mailto:${email}`}>{email}</a>}
        <br />
        Adresse postale&nbsp;: {publisher("PUBLISHER_ADDRESS")}
      </p>
      <p>
        Pour une demande de correction, indiquez la page concernée, l&apos;information en cause et, si possible, une
        source officielle.
      </p>

      <h2>Ce que nous ne pouvons pas traiter</h2>
      <p>
        Nous ne sommes pas un opérateur de jeux&nbsp;: nous n&apos;avons accès à aucun compte joueur et ne pouvons pas
        intervenir sur un pari, un dépôt ou un retrait. Pour ces demandes, contactez directement le service client de
        votre opérateur.
      </p>

      <h2>Besoin d&apos;aide face au jeu&nbsp;?</h2>
      <p>
        Joueurs Info Service répond gratuitement et anonymement au <a href={JIS.phoneHref}>{JIS.phone}</a> (appel non
        surtaxé) et sur{" "}
        <a href={JIS.url} rel="noopener noreferrer">
          joueurs-info-service.fr
        </a>
        .
      </p>
    </PageShell>
  );
}
