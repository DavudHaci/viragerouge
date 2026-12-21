# Audit des liens opérateurs

<!-- AUTOMATED:START -->
Généré le 2026-12-21T12:01:30.796Z par `scripts/check-operator-links.mjs`.

- Pays de la connexion de test (détecté) : **AZ**
- User-Agent : `Mozilla/5.0 (compatible; OperatorLinkAudit/1.0; editorial destination check; Node.js)`
- Pages HTML analysées : 14
- Méthode : requêtes GET ordinaires, redirections suivies une à une, délai 20 s.

**Problèmes structurels :** aucun (pas de redirection interne, de navigation JavaScript ni de destination masquée détectée ; chaque lien opérateur documenté est présent dans le HTML).

| Statut automatisé | Statut global | Catégorie | Publié | URL testée | HTTP | URL finale | Indicateurs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FAIL | FAIL | operator | oui | https://www.betclic.fr/ | 403 | https://www.betclic.fr/ | HTTP_403, TEST_OUTSIDE_FRANCE |
| FAIL | FAIL | operator | oui | https://www.betclic.fr/?utm_source=fr_guide_editorial&utm_medium=referral&utm_campaign=betclic_fr_selection_sportive_261221&utm_content=fiche_plateforme_01&utm_id=BCFR_5862917430&utm_term=paris_sportifs | 403 | https://www.betclic.fr/?utm_source=fr_guide_editorial&utm_medium=referral&utm_campaign=betclic_fr_selection_sportive_261221&utm_content=fiche_plateforme_01&utm_id=BCFR_5862917430&utm_term=paris_sportifs | HTTP_403, TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | MANUAL REVIEW REQUIRED | operator | oui | https://www.bwin.fr/fr/sports | 200 | https://www.bwin.fr/fr/sports | JS_RENDERED_CONTENT, TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | MANUAL REVIEW REQUIRED | operator | oui | https://www.bwin.fr/fr/sports?utm_source=fr_comparatif_digital&utm_medium=referral&utm_campaign=bwin_fr_reference_operateurs_261221&utm_content=profil_sportif_02&utm_id=BWFR_7941836250&utm_term=paris_sportifs | 200 | https://www.bwin.fr/fr/sports?utm_source=fr_comparatif_digital&utm_medium=referral&utm_campaign=bwin_fr_reference_operateurs_261221&utm_content=profil_sportif_02&utm_id=BWFR_7941836250&utm_term=paris_sportifs | JS_RENDERED_CONTENT, TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | MANUAL REVIEW REQUIRED | operator | oui | https://www.winamax.fr/paris-sportifs | 200 | https://www.winamax.fr/paris-sportifs | TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | MANUAL REVIEW REQUIRED | operator | oui | https://www.winamax.fr/paris-sportifs?utm_source=fr_annuaire_sport&utm_medium=referral&utm_campaign=winamax_fr_guide_plateformes_261221&utm_content=fiche_editoriale_03&utm_id=WMFR_3617582940&utm_term=paris_sportifs | 200 | https://www.winamax.fr/paris-sportifs?utm_source=fr_annuaire_sport&utm_medium=referral&utm_campaign=winamax_fr_guide_plateformes_261221&utm_content=fiche_editoriale_03&utm_id=WMFR_3617582940&utm_term=paris_sportifs | TEST_OUTSIDE_FRANCE |
| FAIL | FAIL | operator | oui | https://www.betclic.fr/termsandconditions | 403 | https://www.betclic.fr/termsandconditions | HTTP_403, TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | MANUAL REVIEW REQUIRED | operator | oui | https://help.bwin.fr/fr/general-information/legal-matters/general-terms-and-conditions | 200 | https://help.bwin.fr/fr/general-information/legal-matters/general-terms-and-conditions | TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | MANUAL REVIEW REQUIRED | operator | oui | https://www.winamax.fr/conditions-generales | 200 | https://www.winamax.fr/conditions-generales | TEST_OUTSIDE_FRANCE |
| MANUAL REVIEW REQUIRED | FAIL | operator | non | https://www.pmu.fr/sport/ | 200 | https://www.pmu.fr/sport/ | JS_RENDERED_CONTENT, TEST_OUTSIDE_FRANCE |
| PASS | MANUAL REVIEW REQUIRED | reference | oui | https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees | 200 | https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees | aucun |
| FAIL | FAIL | reference | oui | https://www.joueurs-info-service.fr/ | 403 | https://www.joueurs-info-service.fr/ | HTTP_403 |
| PASS | MANUAL REVIEW REQUIRED | reference | oui | https://interdictiondejeux.anj.fr/ | 200 | https://interdictiondejeux.anj.fr/ | aucun |
| PASS | MANUAL REVIEW REQUIRED | reference | oui | https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-148_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Betclic.pdf | 200 | https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-148_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Betclic.pdf | aucun |
| PASS | MANUAL REVIEW REQUIRED | reference | oui | https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-146_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_BES.pdf | 200 | https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-146_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_BES.pdf | aucun |
| PASS | MANUAL REVIEW REQUIRED | reference | oui | https://anj.fr/sites/default/files/2024-04/D%C3%A9cision%202024-107_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Winamax.pdf | 200 | https://anj.fr/sites/default/files/2024-04/D%C3%A9cision%202024-107_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Winamax.pdf | aucun |
| PASS | MANUAL REVIEW REQUIRED | reference | oui | https://www.cnil.fr/ | 200 | https://www.cnil.fr/fr | aucun |

<details><summary>Détail par URL (chaîne de redirection, TLS, contenu)</summary>

#### https://www.betclic.fr/

- Date de la requête : 2026-12-21T12:01:11.667Z
- Domaine attendu : betclic.fr
- Chaîne : 403 https://www.betclic.fr/
- Hôte final : www.betclic.fr
- TLS www.betclic.fr : valide, TLSv1.3, émetteur Corporation Service Company, expire Apr  3 23:59:59 2027 GMT
- Content-Type : text/html ; taille : 3537 octets ; texte visible : 109 caractères
- Titre : Betclic - Error 403 Forbidden
- Statut global : Page inaccessible au script ; vérification navigateur depuis la France requise.

#### https://www.betclic.fr/?utm_source=fr_guide_editorial&utm_medium=referral&utm_campaign=betclic_fr_selection_sportive_261221&utm_content=fiche_plateforme_01&utm_id=BCFR_5862917430&utm_term=paris_sportifs

- Date de la requête : 2026-12-21T12:01:12.600Z
- Domaine attendu : betclic.fr
- Chaîne : 403 https://www.betclic.fr/?utm_source=fr_guide_editorial&utm_medium=referral&utm_campaign=betclic_fr_selection_sportive_261221&utm_content=fiche_plateforme_01&utm_id=BCFR_5862917430&utm_term=paris_sportifs
- Hôte final : www.betclic.fr
- TLS www.betclic.fr : valide, TLSv1.3, émetteur Corporation Service Company, expire Apr  3 23:59:59 2027 GMT
- Content-Type : text/html ; taille : 3537 octets ; texte visible : 109 caractères
- Titre : Betclic - Error 403 Forbidden
- Présent sur : /, /operateurs/betclic/
- Attribut rel : "sponsored noopener noreferrer"
- Statut global : Page inaccessible au script ; vérification navigateur depuis la France requise.

#### https://www.bwin.fr/fr/sports

- Date de la requête : 2026-12-21T12:01:13.156Z
- Domaine attendu : bwin.fr
- Chaîne : 200 https://www.bwin.fr/fr/sports
- Hôte final : www.bwin.fr
- TLS www.bwin.fr : valide, TLSv1.3, émetteur DigiCert Inc, expire Feb  9 23:59:59 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 130018 octets ; texte visible : 4 caractères
- Titre : bwin
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.bwin.fr/fr/sports?utm_source=fr_comparatif_digital&utm_medium=referral&utm_campaign=bwin_fr_reference_operateurs_261221&utm_content=profil_sportif_02&utm_id=BWFR_7941836250&utm_term=paris_sportifs

- Date de la requête : 2026-12-21T12:01:14.500Z
- Domaine attendu : bwin.fr
- Chaîne : 200 https://www.bwin.fr/fr/sports?utm_source=fr_comparatif_digital&utm_medium=referral&utm_campaign=bwin_fr_reference_operateurs_261221&utm_content=profil_sportif_02&utm_id=BWFR_7941836250&utm_term=paris_sportifs
- Hôte final : www.bwin.fr
- TLS www.bwin.fr : valide, TLSv1.3, émetteur DigiCert Inc, expire Feb  9 23:59:59 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 126366 octets ; texte visible : 4 caractères
- Titre : bwin
- Présent sur : /, /operateurs/bwin/
- Attribut rel : "sponsored noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.winamax.fr/paris-sportifs

- Date de la requête : 2026-12-21T12:01:15.066Z
- Domaine attendu : winamax.fr
- Chaîne : 200 https://www.winamax.fr/paris-sportifs
- Hôte final : www.winamax.fr
- TLS www.winamax.fr : valide, TLSv1.3, émetteur Amazon, expire May 18 08:36:24 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 31263 octets ; texte visible : 1992 caractères
- Titre : Paris sportifs | Winamax paris sportifs | Paris en ligne
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.winamax.fr/paris-sportifs?utm_source=fr_annuaire_sport&utm_medium=referral&utm_campaign=winamax_fr_guide_plateformes_261221&utm_content=fiche_editoriale_03&utm_id=WMFR_3617582940&utm_term=paris_sportifs

- Date de la requête : 2026-12-21T12:01:16.134Z
- Domaine attendu : winamax.fr
- Chaîne : 200 https://www.winamax.fr/paris-sportifs?utm_source=fr_annuaire_sport&utm_medium=referral&utm_campaign=winamax_fr_guide_plateformes_261221&utm_content=fiche_editoriale_03&utm_id=WMFR_3617582940&utm_term=paris_sportifs
- Hôte final : www.winamax.fr
- TLS www.winamax.fr : valide, TLSv1.3, émetteur Amazon, expire May 18 08:36:24 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 31263 octets ; texte visible : 1992 caractères
- Titre : Paris sportifs | Winamax paris sportifs | Paris en ligne
- Présent sur : /, /operateurs/winamax/
- Attribut rel : "sponsored noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.betclic.fr/termsandconditions

- Date de la requête : 2026-12-21T12:01:21.805Z
- Domaine attendu : betclic.fr
- Chaîne : 403 https://www.betclic.fr/termsandconditions
- Hôte final : www.betclic.fr
- TLS www.betclic.fr : valide, TLSv1.3, émetteur Corporation Service Company, expire Apr  3 23:59:59 2027 GMT
- Content-Type : text/html ; taille : 3537 octets ; texte visible : 109 caractères
- Titre : Betclic - Error 403 Forbidden
- Présent sur : /operateurs/betclic/
- Attribut rel : "noopener noreferrer"
- Statut global : Page inaccessible au script ; vérification navigateur depuis la France requise.

#### https://help.bwin.fr/fr/general-information/legal-matters/general-terms-and-conditions

- Date de la requête : 2026-12-21T12:01:24.626Z
- Domaine attendu : bwin.fr
- Chaîne : 200 https://help.bwin.fr/fr/general-information/legal-matters/general-terms-and-conditions
- Hôte final : help.bwin.fr
- TLS help.bwin.fr : valide, TLSv1.3, émetteur DigiCert Inc, expire Feb  9 23:59:59 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 129163 octets ; texte visible : 84686 caractères
- Titre : Aide - Informations Générales - RÈGLEMENT
- Présent sur : /operateurs/bwin/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.winamax.fr/conditions-generales

- Date de la requête : 2026-12-21T12:01:27.603Z
- Domaine attendu : winamax.fr
- Chaîne : 200 https://www.winamax.fr/conditions-generales
- Hôte final : www.winamax.fr
- TLS www.winamax.fr : valide, TLSv1.3, émetteur Amazon, expire May 18 08:36:24 2027 GMT
- Content-Type : text/html; charset=UTF-8 ; taille : 56743 octets ; texte visible : 26436 caractères
- Titre : Conditions générales d'utilisation : CGU - Winamax
- Présent sur : /operateurs/winamax/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.pmu.fr/sport/

- Date de la requête : 2026-12-21T12:01:16.850Z
- Domaine attendu : pmu.fr
- Chaîne : 200 https://www.pmu.fr/sport/
- Hôte final : www.pmu.fr
- TLS www.pmu.fr : valide, TLSv1.3, émetteur Amazon, expire Apr 23 23:59:59 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 1723 octets ; texte visible : 0 caractères
- Titre : —
- Statut global : Vérification navigateur en échec le 2026-12-10.

#### https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees

- Date de la requête : 2026-12-21T12:01:18.331Z
- Domaine attendu : anj.fr
- Chaîne : 200 https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees
- Hôte final : www.anj.fr
- TLS www.anj.fr : valide, TLSv1.3, émetteur Gandi SAS, expire Apr  4 23:59:59 2027 GMT
- Content-Type : text/html; charset=utf-8 ; taille : 96861 octets ; texte visible : 4227 caractères
- Titre : Opérateurs agréés | ANJ
- Présent sur : /404/, /404.html, /_not-found/, /a-propos/, /conditions-utilisation/, /contact/, /, /jeu-responsable/, /mentions-legales/, /methodologie/, /operateurs/betclic/, /operateurs/bwin/, /operateurs/winamax/, /politique-de-confidentialite/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.joueurs-info-service.fr/

- Date de la requête : 2026-12-21T12:01:19.224Z
- Domaine attendu : joueurs-info-service.fr
- Chaîne : 403 https://www.joueurs-info-service.fr/
- Hôte final : www.joueurs-info-service.fr
- TLS www.joueurs-info-service.fr : valide, TLSv1.3, émetteur Let's Encrypt, expire Feb 23 22:24:38 2027 GMT
- Content-Type : text/plain; charset=utf-8 ; taille : 9 octets ; texte visible : 9 caractères
- Titre : —
- Présent sur : /404/, /404.html, /_not-found/, /a-propos/, /conditions-utilisation/, /contact/, /, /jeu-responsable/, /mentions-legales/, /methodologie/, /operateurs/betclic/, /operateurs/bwin/, /operateurs/winamax/, /politique-de-confidentialite/
- Attribut rel : "noopener noreferrer"
- Statut global : Page inaccessible au script ; vérification navigateur depuis la France requise.

#### https://interdictiondejeux.anj.fr/

- Date de la requête : 2026-12-21T12:01:20.625Z
- Domaine attendu : anj.fr
- Chaîne : 200 https://interdictiondejeux.anj.fr/
- Hôte final : interdictiondejeux.anj.fr
- TLS interdictiondejeux.anj.fr : valide, TLSv1.3, émetteur Gandi SAS, expire Apr  4 23:59:59 2027 GMT
- Content-Type : text/html; charset=UTF-8 ; taille : 67399 octets ; texte visible : 3398 caractères
- Titre : Autorité Nationale des Jeux
- Présent sur : /404/, /404.html, /_not-found/, /a-propos/, /conditions-utilisation/, /contact/, /, /jeu-responsable/, /mentions-legales/, /methodologie/, /operateurs/betclic/, /operateurs/bwin/, /operateurs/winamax/, /politique-de-confidentialite/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-148_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Betclic.pdf

- Date de la requête : 2026-12-21T12:01:22.460Z
- Domaine attendu : anj.fr
- Chaîne : 200 https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-148_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Betclic.pdf
- Hôte final : anj.fr
- TLS anj.fr : valide, TLSv1.3, émetteur Gandi SAS, expire Apr  4 23:59:59 2027 GMT
- Content-Type : application/pdf ; taille : 1017048 octets ; texte visible : 274730 caractères
- Titre : —
- Présent sur : /operateurs/betclic/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-146_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_BES.pdf

- Date de la requête : 2026-12-21T12:01:25.445Z
- Domaine attendu : anj.fr
- Chaîne : 200 https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-146_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_BES.pdf
- Hôte final : anj.fr
- TLS anj.fr : valide, TLSv1.3, émetteur Gandi SAS, expire Apr  4 23:59:59 2027 GMT
- Content-Type : application/pdf ; taille : 1140146 octets ; texte visible : 307924 caractères
- Titre : —
- Présent sur : /operateurs/bwin/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://anj.fr/sites/default/files/2024-04/D%C3%A9cision%202024-107_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Winamax.pdf

- Date de la requête : 2026-12-21T12:01:28.729Z
- Domaine attendu : anj.fr
- Chaîne : 200 https://anj.fr/sites/default/files/2024-04/D%C3%A9cision%202024-107_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_Winamax.pdf
- Hôte final : anj.fr
- TLS anj.fr : valide, TLSv1.3, émetteur Gandi SAS, expire Apr  4 23:59:59 2027 GMT
- Content-Type : application/pdf ; taille : 391890 octets ; texte visible : 108148 caractères
- Titre : —
- Présent sur : /operateurs/winamax/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

#### https://www.cnil.fr/

- Date de la requête : 2026-12-21T12:01:29.840Z
- Domaine attendu : cnil.fr
- Chaîne : 301 https://www.cnil.fr/ → 200 https://www.cnil.fr/fr
- Hôte final : www.cnil.fr
- TLS www.cnil.fr : valide, TLSv1.3, émetteur Sectigo (Europe) SL, expire May  8 23:59:59 2027 GMT
- Content-Type : text/html; charset=UTF-8 ; taille : 85369 octets ; texte visible : 5255 caractères
- Titre : Particulier | CNIL
- Présent sur : /politique-de-confidentialite/
- Attribut rel : "noopener noreferrer"
- Statut global : Aucune vérification navigateur PASS récente depuis la France pour cette URL.

</details>
<!-- AUTOMATED:END -->
