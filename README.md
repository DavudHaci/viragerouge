# Virage Rouge

Site éditorial en français (fr-FR) présentant des informations factuelles sur des opérateurs de paris sportifs agréés par l'ANJ. Le site ne prend aucun pari, ne reçoit aucun dépôt et n'ouvre aucun compte.

Stack : Next.js 16 (App Router, export statique), TypeScript, Tailwind CSS 4. Aucune base de données, aucun service tiers, aucun cookie. Polices hébergées localement.

## Commandes

```bash
npm install
npm run dev                # développement
npm run build              # prévisualisation statique dans out/ (noindex, mentions « [À compléter] » visibles)
npm run audit:links        # audit des liens (après npm run build) → audit/ et OPERATOR_LINK_AUDIT.md
npm run check:prelaunch    # liste des points bloquants
npm run build:production   # build de production, refusé tant que des points bloquants subsistent
npm run lint
npm run typecheck
npm test                   # règles : étiquetage commercial, statut des liens, points bloquants
npm start                  # sert out/ sur http://localhost:3000 (python3 requis)
```

Node.js 20.9 ou supérieur.

## Fichiers clés

| Fichier | Rôle |
| --- | --- |
| `config/site.config.json` | Configuration éditeur centrale. `null` = information non fournie : bloque la production. |
| `src/data/operators.json` | Fichier opérateurs unique : identité, domaines, URL officielle et commerciale séparées, preuves de vérification, contenu des fiches. |
| `src/lib/rules.mjs` | Règles partagées par le site et les scripts : choix du lien, validation des URL commerciales et des UTM, points bloquants de production. |
| `src/components/RegulatoryWarning.tsx` | Message de mise en garde des communications commerciales en ligne (arrêté du 11 juillet 2023, annexe, 2°). Texte et format non modifiables. |
| `src/components/OperatorLink.tsx` | Unique composant de lien vers un opérateur : `<a href>` direct, `rel="sponsored noopener noreferrer"` si et seulement si une relation commerciale est déclarée, avec ou sans URL de suivi. |
| `config/manual-link-checks.json` | Contrôles faits par une personne depuis la France pour les pages de conditions générales et les liens de référence. |
| `scripts/rules.test.mjs` | Tests des règles (`npm test`). |
| `scripts/check-operator-links.mjs` | Audit des destinations. |
| `scripts/prelaunch-check.mjs` | Contrôle bloquant avant le build de production. |

## Publier un opérateur

1. Vérifier sa présence sur la [liste ANJ](https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees) pour « Paris sportifs ».
2. Renseigner l'entrée dans `src/data/operators.json` avec des informations vérifiées uniquement (aucun moyen de paiement, délai, bonus ou horaire non vérifié).
3. Tester l'URL dans un navigateur depuis la France et consigner le résultat dans `browserChecks`.
4. `npm run build && npm run audit:links`.
5. Passer `published: true`. La page `/operateurs/<slug>` n'est générée que pour les opérateurs publiés.

## Logo du Gouvernement

`public/gouvernement.webp` vient de Wikimedia Commons (Gouvernement_français.svg), et non d'un envoi officiel. À n'utiliser que dans le cartouche de mise en garde. À remplacer par le fichier du Service d'information du Gouvernement s'il est obtenu.

## Déploiement sur Vercel

`vercel.json` lance `build:production` pour l'environnement Production, donc le contrôle bloquant s'applique aussi sur Vercel, et `build` (noindex) pour les prévisualisations.

- Offre **Pro** obligatoire : les conditions de Vercel réservent l'offre Hobby à un usage personnel ou non commercial, et la durée de conservation des journaux publiée sur le site (un jour) correspond à l'offre Pro.
- Ne pas activer Vercel Web Analytics, Speed Insights ni la Toolbar en production : la politique de confidentialité annonce l'absence de mesure d'audience.
- `HOSTING_PHONE` : Vercel ne publie pas de numéro sur ses pages officielles. Demander le numéro au support ; ne pas reprendre un numéro trouvé sur un annuaire.

## Vérification des liens depuis la France

Une personne présente en France (sans VPN) ouvre chaque URL dans un navigateur et fait une capture d'écran, à placer dans `audit/evidence/`. Le contrôle se consigne avec `testCountry: "FR"`, `result` et `evidence` : dans `browserChecks` pour la page officielle d'un opérateur, dans `config/manual-link-checks.json` pour les autres pages.

Un PASS de moins de 30 jours, avec capture, remplace les signaux qui disent seulement que le script n'a pas pu voir la page (403, 429, protection anti-robots, blocage géographique, page JavaScript, test hors de France). Il ne remplace jamais une vraie erreur : mauvais domaine, certificat invalide, 404, page parking.

## Champs conditionnels de `config/site.config.json`

| Champ | Quand |
| --- | --- |
| `PUBLISHER_TYPE` | Toujours : `company`, `sole_trader` ou `individual`. |
| `PUBLISHER_REGISTRATION` | Société ou entrepreneur individuel. |
| `PUBLISHER_SHARE_CAPITAL` | Société. |
| `PUBLISHER_VAT_NUMBER`, `EDITORIAL_MANAGER`, `DPO_CONTACT` | S'ils existent. |
| `PUBLISHER_PHONE`, `HOSTING_PHONE` | Non bloquants, par choix de l'éditeur (21 décembre 2026). La LCEN les prévoit pour les sites professionnels ; la ligne apparaît dès que la valeur est renseignée. |
| `EU_REPRESENTATIVE` | Éditeur hors EEE, si l'article 27 du RGPD s'applique. |
| `DATA_TRANSFERS_OUTSIDE_EEA` | Toujours : phrase complète publiée telle quelle, y compris s'il n'y a aucun transfert. |
| `USES_ANALYTICS_OR_ADS_TAGS` | Toujours. `true` bloque la publication : la politique de confidentialité et le recueil du consentement sont à faire d'abord. |

## Liens commerciaux

Les trois opérateurs publiés sont déclarés rémunérés (déclaration de l'éditeur, 21 décembre 2026). Mode de rémunération : CPA. `partner` est facultatif (réseau d'affiliation, si l'opérateur ne paie pas directement). L'éditeur conserve les contrats ; `commercialRelationship` (`src/data/operators.json`) n'est requis que pour utiliser une `commercialUrl`.

`campaignUrl` contient l'URL officielle suivie uniquement de paramètres UTM standard. Elle est utilisée sans relation commerciale déclarée, car des UTM ne prouvent aucune relation ; toute rémunération doit être déclarée à part.

Les URL officielles (`officialUrl`) et commerciales (`commercialUrl`) sont distinctes. Une URL commerciale n'est utilisée que si :

- elle est en HTTPS sur le domaine enregistré de l'opérateur ;
- `commercialRelationship` est documenté (partenaire, type, justificatif, date) ;
- ses paramètres sont des UTM standard (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_id`, `utm_term`) ou figurent dans `commercialRelationship.allowedParameters` ;
- la relation figure dans `ACTUAL_COMMERCIAL_RELATIONSHIPS`.

Sinon, l'URL officielle est utilisée. Ne jamais inventer d'identifiant d'affiliation.

## État actuel

`npm run check:prelaunch` liste les points bloquants. Les vérifications de liens depuis la France restent à faire : elles sont signalées en avertissement, sans bloquer le déploiement, et doivent être faites avant toute campagne publicitaire. Un lien réellement cassé (404, mauvais domaine, certificat invalide) bloque toujours.
