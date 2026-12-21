import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { pageMetadata } from "@/lib/metadata";
import { ANJ_REGISTER_URL, publishedOperators, siteConfig } from "@/lib/site";

export const metadata = pageMetadata(
  "/methodologie/",
  "Méthodologie",
  "Comment les opérateurs sont sélectionnés, comment les informations et les liens sont vérifiés, et comment les erreurs sont corrigées.",
);

export default function MethodologyPage() {
  const relationships = siteConfig.ACTUAL_COMMERCIAL_RELATIONSHIPS;
  return (
    <PageShell
      title="Méthodologie"
      intro="Comment nous choisissons les opérateurs présentés, comment nous vérifions les informations et comment nous corrigeons les erreurs."
    >
      <h2>Critères de sélection</h2>
      <p>Un opérateur n&apos;est publié que si toutes les conditions suivantes sont réunies&nbsp;:</p>
      <ul>
        <li>
          il figure, pour la catégorie «&nbsp;Paris sportifs&nbsp;», sur la{" "}
          <a href={ANJ_REGISTER_URL} rel="noopener noreferrer">
            liste des opérateurs agréés de l&apos;ANJ
          </a>{" "}
          à la date de vérification&nbsp;;
        </li>
        <li>le lien publié pointe vers son nom de domaine en «&nbsp;.fr&nbsp;» déclaré à l&apos;ANJ&nbsp;;</li>
        <li>
          ce lien a été contrôlé&nbsp;: la date, le pays et le résultat de chaque contrôle figurent sur la fiche de
          l&apos;opérateur&nbsp;;
        </li>
        <li>nous disposons d&apos;informations suffisantes et vérifiables pour rédiger une fiche utile.</li>
      </ul>
      <p>
        La sélection est volontairement limitée ({publishedOperators.length}{" "}
        {publishedOperators.length > 1 ? "opérateurs" : "opérateur"} à ce jour). Elle ne prétend pas couvrir
        l&apos;ensemble du marché français. Un opérateur agréé peut ne pas figurer ici simplement parce que nous ne
        l&apos;avons pas encore vérifié.
      </p>

      <h2>Rémunération et ordre d&apos;affichage</h2>
      {relationships.length > 0 ? (
        <p>
          Ce site perçoit une rémunération pour des liens vers des opérateurs présentés. Elle est signalée avant la liste
          des opérateurs, sur chaque fiche et sur chaque lien concerné. Elle ne dispense jamais un opérateur des critères
          ci-dessus.
        </p>
      ) : siteConfig.COMMERCIAL_RELATIONSHIPS_CONFIRMED ? (
        <p>
          Ce site ne perçoit actuellement aucune rémunération des opérateurs présentés. Si cela change, la relation sera
          indiquée avant la liste des opérateurs, sur la fiche concernée et sur chaque lien rémunéré (attribut
          «&nbsp;sponsored&nbsp;»).
        </p>
      ) : (
        <p>[À compléter : ACTUAL_COMMERCIAL_RELATIONSHIPS et COMMERCIAL_RELATIONSHIPS_CONFIRMED]</p>
      )}
      <p>
        Les opérateurs sont affichés par ordre alphabétique. Nous n&apos;attribuons aucune note et ne publions aucun
        classement.
      </p>

      <h2>Vérification des informations</h2>
      <ul>
        <li>
          <strong>Agrément</strong>&nbsp;: contrôle de la liste publiée par l&apos;ANJ (dénomination de l&apos;opérateur,
          noms de domaine, catégories). La date du contrôle figure sur chaque fiche.
        </li>
        <li>
          <strong>Numéro d&apos;agrément</strong>&nbsp;: la liste publique de l&apos;ANJ ne le mentionne pas. Nous citons la
          décision de l&apos;ANJ quand nous l&apos;avons consultée, sinon le numéro affiché par l&apos;opérateur. Chaque
          fiche précise la source.
        </li>
        <li>
          <strong>Liens</strong>&nbsp;: chaque lien vers un opérateur est un lien direct, visible dans le code de la page,
          sans redirection intermédiaire. Il est contrôlé par un script (code de réponse, redirections, certificat,
          domaine final) puis dans un navigateur ordinaire. Un contrôle fait hors de France ne prouve pas l&apos;accès
          depuis la France&nbsp;: la fiche indique toujours le pays du contrôle.
        </li>
        <li>
          <strong>Contenu</strong>&nbsp;: nous ne publions ni moyens de paiement, ni délais de retrait, ni horaires de
          service client, ni offres promotionnelles, sauf vérification directe et datée.
        </li>
      </ul>

      <h2>Mises à jour et corrections</h2>
      <p>
        La date de dernière vérification figure sur chaque fiche. Une fiche est aussi revue lorsqu&apos;un changement
        nous est signalé. En cas d&apos;erreur,
        nous corrigeons la fiche, mettons à jour la date de vérification et, si l&apos;erreur concernait
        l&apos;agrément ou le lien officiel, nous suspendons la fiche le temps de la vérification. Pour signaler une
        erreur&nbsp;: <Link href="/contact/">page contact</Link>.
      </p>

      <h2>Indépendance éditoriale</h2>
      <p>
        Les fiches sont rédigées par l&apos;éditeur du site. Les opérateurs ne les valident pas avant publication.
      </p>
    </PageShell>
  );
}
