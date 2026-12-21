import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { isBlank } from "@/lib/rules.mjs";
import { publisher, siteConfig } from "@/lib/site";

export const metadata = pageMetadata(
  "/politique-de-confidentialite/",
  "Politique de confidentialité",
  "Données traitées lors de la consultation du site, finalités, durées de conservation et droits des personnes.",
);

export default function PrivacyPage() {
  return (
    <PageShell
      title="Politique de confidentialité"
      intro="Ce site est conçu pour traiter le moins de données personnelles possible. Cette page décrit précisément ce qui est traité."
    >
      <h2>Responsable du traitement</h2>
      <p>
        {publisher("DATA_CONTROLLER")} — contact&nbsp;: {publisher("CONTACT_EMAIL")}, {publisher("PUBLISHER_ADDRESS")}.
      </p>
      {!isBlank(siteConfig.DPO_CONTACT) ? <p>Délégué à la protection des données&nbsp;: {siteConfig.DPO_CONTACT}.</p> : null}
      {!isBlank(siteConfig.EU_REPRESENTATIVE) ? (
        <p>Représentant dans l&apos;Union européenne&nbsp;: {siteConfig.EU_REPRESENTATIVE}.</p>
      ) : null}

      <h2>Ce que le site ne fait pas</h2>
      <ul>
        <li>Il ne dépose aucun cookie et n&apos;utilise aucun autre traceur (stockage local, pixel, empreinte).</li>
        <li>Il n&apos;utilise aucun outil de mesure d&apos;audience ni aucune régie publicitaire.</li>
        <li>Il ne charge aucune ressource depuis un service tiers&nbsp;: polices et images sont hébergées sur le site.</li>
        <li>Il ne contient aucun formulaire et ne crée aucun compte utilisateur.</li>
      </ul>
      <p>
        Pour cette raison, aucun bandeau de consentement aux cookies n&apos;est affiché. Si cette situation change, la
        présente politique sera mise à jour et votre consentement sera demandé avant tout dépôt de traceur non
        essentiel, conformément aux recommandations de la CNIL.
      </p>

      <h2>Journaux techniques du serveur</h2>
      <p>
        Comme tout site web, chaque consultation génère des journaux techniques chez notre hébergeur{" "}
        ({publisher("HOSTING_PROVIDER")}). Ils contiennent notamment l&apos;adresse IP, la date et l&apos;heure de la
        requête, la page demandée, le code de réponse et l&apos;identifiant du navigateur (user agent). L&apos;adresse de
        la page demandée peut comporter des paramètres, par exemple un identifiant de clic publicitaire (gclid) ou des
        paramètres de campagne (utm) si vous arrivez depuis une annonce. Le site ne lit pas ces paramètres et ne les
        utilise pas. L&apos;adresse IP est une donnée personnelle.
      </p>
      <ul>
        <li>Finalités&nbsp;: fonctionnement du site, sécurité, détection et prévention des abus.</li>
        <li>Base légale&nbsp;: intérêt légitime de l&apos;éditeur à assurer la sécurité du site (article 6.1.f du RGPD).</li>
        <li>Durée de conservation&nbsp;: {publisher("SERVER_LOG_RETENTION")}.</li>
        <li>Destinataire&nbsp;: l&apos;hébergeur, qui agit comme sous-traitant pour ces journaux et comme responsable de
          traitement pour certaines données techniques qu&apos;il génère lui-même.</li>
        <li>Lieu de traitement&nbsp;: {publisher("HOSTING_DATA_LOCATION")}.</li>
      </ul>

      <h2>Messages envoyés par courriel</h2>
      <p>
        Si vous nous écrivez à {publisher("CONTACT_EMAIL")}, nous traitons votre adresse et le contenu de votre message
        uniquement pour vous répondre et, le cas échéant, corriger une information publiée. Base légale&nbsp;: intérêt
        légitime à répondre aux demandes. Destinataire&nbsp;: notre prestataire de messagerie,{" "}
        {publisher("EMAIL_PROVIDER")}. Durée de conservation&nbsp;:{" "}
        {publisher("CONTACT_DATA_RETENTION")}.
      </p>

      <h2>Transferts hors de l&apos;Espace économique européen</h2>
      <p>{publisher("DATA_TRANSFERS_OUTSIDE_EEA")}</p>

      <h2>Liens vers les sites des opérateurs</h2>
      <p>
        Les liens «&nbsp;Site officiel&nbsp;» mènent directement au site de l&apos;opérateur. Ils peuvent comporter des
        paramètres de campagne (utm), identiques pour tous les visiteurs, qui ne vous identifient pas. Nous ne transmettons
        aucune donnée vous concernant à l&apos;opérateur, et nos liens sont configurés pour ne pas transmettre
        l&apos;adresse de la page d&apos;origine. Une fois sur le site de l&apos;opérateur, c&apos;est sa propre
        politique de confidentialité qui s&apos;applique.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et
        d&apos;opposition concernant vos données. Pour les exercer, écrivez à {publisher("CONTACT_EMAIL")}. Vous pouvez
        également introduire une réclamation auprès de la CNIL (
        <a href="https://www.cnil.fr/" rel="noopener noreferrer">
          www.cnil.fr
        </a>
        ).
      </p>
    </PageShell>
  );
}
