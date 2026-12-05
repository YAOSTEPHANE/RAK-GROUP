# Cahier des charges — Marketplace Rak Group

> **Rak Group, l'allure de la tête aux pieds.**
> Une seule maison, trois univers. Un compte unique, un seul panier, un seul paiement.

| Élément | Valeur |
|---|---|
| Projet | Création de la marketplace e-commerce Rak Group |
| Maître d'ouvrage | Rak Group |
| Marques concernées | Rak'Essence · Rak Hair · Mo Sandale |
| Version du document | 1.0 |
| Date | 04/12/2026 |
| Statut | Proposition — à valider |

---

## 1. Contexte

Rak Group réunit trois marques qui accompagnent chaque femme dans son quotidien comme dans ses grandes occasions : **se parfumer, se coiffer, se chausser**. Chaque marque a son univers et son savoir-faire, mais toutes partagent la même exigence :

- des produits choisis avec soin ;
- des informations claires ;
- un service attentif, de la commande jusqu'à l'après-vente.

| Marque | Univers | Gamme |
|---|---|---|
| **Rak'Essence** | Se parfumer | Parfums, brumes, huiles parfumées, coffrets cadeaux, packs découverte, formats nomades (sac / maison) |
| **Rak Hair** | Se coiffer | Perruques, mèches, closures, soins capillaires, conseils personnalisés |
| **Mo Sandale** | Se chausser | Sandales, chaussures lifestyle, séries limitées, guide des pointures |

Aujourd'hui, l'enjeu est de rassembler ces trois marques dans **une plateforme unique** qui conserve l'identité de chacune tout en offrant une expérience d'achat commune.

## 2. Objectifs du projet

### 2.1 Objectifs business
1. **Augmenter le panier moyen** grâce à la vente croisée entre les trois marques (« composez votre look complet »).
2. **Mutualiser** l'acquisition, la logistique, le paiement et le service client.
3. **Fidéliser** la clientèle avec un compte unique et un programme de fidélité commun.
4. **Valoriser** chaque marque grâce à des espaces dédiés (univers, codes visuels, contenus).

### 2.2 Objectifs utilisateurs
- Trouver rapidement le bon produit grâce à des fiches complètes et précises.
- Composer un look complet (parfum + coiffure + chaussures) en **une seule commande**.
- Payer une seule fois, suivre sa commande et être accompagnée après l'achat.

### 2.3 Indicateurs de succès (12 mois après lancement)
| Indicateur | Cible |
|---|---|
| Taux de conversion global | ≥ 2,5 % |
| Commandes multi-marques | ≥ 20 % des commandes |
| Panier moyen | + 25 % par rapport aux ventes mono-marque |
| Taux de retour Mo Sandale (taille) | < 8 % |
| Satisfaction SAV (CSAT) | ≥ 4,5 / 5 |
| Clientes avec compte créé | ≥ 60 % des acheteuses |

## 3. Cibles

| Persona | Profil | Besoins clés |
|---|---|---|
| **Aïcha, 28 ans — l'active** | Salariée, achète surtout sur mobile | Rapidité, formats pratiques, réassort facile, livraison fiable |
| **Mireille, 35 ans — l'événement** | Prépare un mariage ou une cérémonie | Look complet, conseils, délais garantis, coffrets |
| **Sarah, 22 ans — la curieuse** | Étudiante, suit les tendances sur les réseaux | Packs découverte, séries limitées, prix accessibles, avis |
| **Nadia, 45 ans — l'offrante** | Achète pour offrir | Coffrets, emballage cadeau, message personnalisé, carte cadeau |

## 4. Périmètre fonctionnel

### 4.1 Front-office (site client)

#### A. Navigation et découverte
- Page d'accueil « maison » présentant les trois univers et la promesse « de la tête aux pieds ».
- **Espace dédié par marque** (bannière, histoire, codes couleurs, best-sellers, nouveautés).
- Menu principal : Rak'Essence · Rak Hair · Mo Sandale · Composer mon look · Coffrets & cadeaux · Offres.
- Recherche globale avec suggestions instantanées (produits, marques, catégories, conseils).
- Filtres communs (prix, marque, nouveauté, promotion, disponibilité) et **filtres propres à chaque marque** (voir 4.1.B).
- Tri : pertinence, nouveautés, prix croissant ou décroissant, meilleures ventes, mieux notés.

#### B. Fiches produits spécialisées

| Marque | Attributs obligatoires | Fonctions spécifiques |
|---|---|---|
| **Rak'Essence** | Type (parfum, brume, huile), concentration, famille olfactive, notes de tête, de cœur et de fond, contenance, tenue, sillage | Choix de la contenance (avec prix par variante), pyramide olfactive, packs découverte, option « offrir » |
| **Rak Hair** | **Longueur** (pouces et cm), **densité** (%), **texture** (lisse, body wave, deep wave, kinky curly…), type de cheveux (naturel / synthétique), type de lace, couleur, tour de tête | Sélecteur longueur × densité avec prix dynamique, **demande de conseil personnalisé** (formulaire, WhatsApp, visio), guide d'entretien |
| **Mo Sandale** | **Pointure** (EU, avec équivalences UK / US), largeur, matière (dessus, semelle), hauteur de talon, coloris | **Guide des pointures** interactif (mesure du pied en cm), disponibilité par pointure, **séries limitées** (numérotation, stock restant), alerte retour en stock |

Commun à toutes les fiches : galerie photo et vidéo avec zoom, prix et promotion, disponibilité, délai de livraison estimé, avis vérifiés, questions-réponses, **suggestions « Complétez le look »** issues des deux autres marques.

#### C. Composer mon look
- Parcours guidé en trois étapes : **Tête** (Rak Hair), **Sillage** (Rak'Essence), **Pieds** (Mo Sandale).
- Récapitulatif visuel et ajout du look complet au panier en un clic.
- Remise « Look complet » paramétrable (exemple : −10 % dès qu'un article de chaque marque est présent dans le panier).
- Looks prêts à porter proposés par l'équipe (Mariage, Soirée, Quotidien, Vacances).

#### D. Panier et commande
- **Panier unique** multi-marques, regroupé visuellement par marque.
- Modification des variantes, des quantités, sauvegarde pour plus tard.
- Codes promo, cartes cadeaux, points de fidélité.
- Seuil de livraison offerte avec barre de progression.
- **Tunnel de commande unique** : identification (ou commande invitée) → livraison → paiement → confirmation.
- Modes de livraison : domicile standard, express, point relais, retrait en boutique (si applicable).
- Option emballage cadeau et message personnalisé.

#### E. Paiement
- **Un seul paiement** pour l'ensemble du panier.
- Moyens : carte bancaire (3-D Secure), PayPal, Apple Pay / Google Pay, paiement en 3 ou 4 fois ; **Mobile Money** (Orange Money, Wave, MTN…) selon les marchés ciblés.
- Ventilation comptable automatique du chiffre d'affaires par marque (back-office).

#### F. Compte client unique
- Inscription et connexion (e-mail, Google, Apple), mot de passe oublié.
- Tableau de bord : commandes, suivi, factures, adresses, moyens de paiement enregistrés (tokenisés).
- **Profil beauté** : familles olfactives préférées, type et texture de cheveux, pointure habituelle, pour personnaliser les recommandations.
- Liste de favoris, alertes de retour en stock, programme de fidélité.
- Gestion des consentements (RGPD) et suppression du compte.

#### G. Service client et après-vente
- Centre d'aide (FAQ par marque), chat ou WhatsApp, formulaire de contact.
- **Demande de retour ou d'échange en ligne** (changement de pointure sans frais pour Mo Sandale).
- Politique d'hygiène claire pour Rak Hair et Rak'Essence (produits descellés non repris).
- Suivi des tickets SAV depuis le compte client.
- E-mails et SMS transactionnels : confirmation, expédition, livraison, demande d'avis.

#### H. Contenus et marketing
- Blog et conseils : routines capillaires, choisir son parfum, entretenir ses sandales.
- Newsletter et segmentation par marque ou intérêt.
- Pages éditoriales : à propos, nos engagements, boutiques, presse.
- Ventes privées, séries limitées avec compte à rebours, codes influenceuses.

### 4.2 Back-office (administration)

| Module | Fonctionnalités |
|---|---|
| **Catalogue** | Gestion des produits par marque, attributs spécifiques par famille, variantes (contenance, longueur × densité, pointure × coloris), médias, SEO, import et export CSV |
| **Stocks** | Stock par variante, seuils d'alerte, gestion des séries limitées, précommandes |
| **Commandes** | Vue globale et filtrée par marque, statuts, préparation, expédition partielle, remboursement |
| **Promotions** | Codes promo, remises par marque, remise « look complet », bundles, ventes flash |
| **Clientes (CRM)** | Fiches clientes, historique, profil beauté, segments, fidélité |
| **SAV** | Tickets, retours et échanges, motifs, avoirs |
| **Contenus** | Pages, bannières par marque, blog, looks prêts à porter |
| **Reporting** | CA global et par marque, panier moyen, ventes croisées, conversion, taux de retour |
| **Rôles et droits** | Super-admin groupe, manager marque (accès restreint à sa marque), logistique, SAV, marketing |

### 4.3 Hors périmètre (V1)
- Ouverture de la marketplace à des vendeurs tiers.
- Application mobile native (le site sera conçu en PWA « mobile-first »).
- Essayage virtuel en réalité augmentée (envisagé pour la V2).

## 5. Exigences non fonctionnelles

| Domaine | Exigences |
|---|---|
| **Responsive** | Conception mobile-first ; compatibilité avec les deux dernières versions de Chrome, Safari, Firefox et Edge, iOS ≥ 15, Android ≥ 10 |
| **Performance** | LCP < 2,5 s, INP < 200 ms, CLS < 0,1 sur mobile 4G ; images WebP/AVIF ; CDN |
| **Disponibilité** | 99,9 % ; montée en charge lors des ventes flash (×10 trafic) |
| **SEO** | URL propres par marque (`/rak-essence/…`, `/rak-hair/…`, `/mo-sandale/…`), balisage schema.org Product/Offer/Review, sitemap, balises canoniques |
| **Accessibilité** | Conformité RGAA 4.1 / WCAG 2.1 niveau AA |
| **Sécurité** | HTTPS, conformité PCI-DSS déléguée au prestataire de paiement, protection contre les attaques OWASP Top 10, 2FA en back-office, sauvegardes quotidiennes |
| **RGPD** | Bandeau de consentement, registre des traitements, droit d'accès et d'effacement, hébergement des données dans l'UE ou conforme |
| **Multilingue / multidevise** | Français en V1 ; architecture prête pour l'anglais et une autre devise (FCFA par exemple) |
| **Analytics** | GA4 ou équivalent respectueux de la vie privée, suivi e-commerce complet, pixels publicitaires sous consentement |

## 6. Architecture technique recommandée

| Couche | Recommandation | Alternatives |
|---|---|---|
| Moteur e-commerce | Plateforme headless gérant plusieurs marques et un panier unique (Shopify Plus, Medusa.js ou Sylius) | WooCommerce multisite (moins adapté) |
| Front-end | Next.js (React) en PWA, rendu hybride SSR/ISR | Nuxt (Vue) |
| CMS éditorial | Headless CMS (Strapi, Sanity) pour les univers de marque et le blog | CMS natif de la plateforme |
| Recherche | Algolia ou Meilisearch (filtres à facettes par marque) | Recherche native |
| Paiement | Stripe ou Adyen (+ PayPal) ; agrégateur Mobile Money (CinetPay, PayDunya…) selon les marchés | — |
| Logistique | Connecteurs transporteurs (Colissimo, Mondial Relay, DHL…) et outil de gestion des retours | — |
| CRM et e-mailing | Klaviyo ou Brevo | — |
| Hébergement | Vercel ou équivalent avec CDN, base de données managée | — |

> Le choix final de la plateforme se fera après l'atelier de cadrage technique (volumétrie, budget, marchés).

## 7. Identité visuelle et UX

- **Maison Rak Group** : élégance, chaleur et clarté. Fond ivoire, typographie serif pour les titres, doré discret.
- **Trois sous-univers** reconnaissables par une couleur d'accent :
  - Rak'Essence : prune profonde (sensorialité) ;
  - Rak Hair : caramel ou bronze (chaleur, matière) ;
  - Mo Sandale : vert émeraude (fraîcheur, mouvement).
- Fil conducteur « de la tête aux pieds » : composition verticale tête → sillage → pieds.
- Photographie : femmes réelles et diverses, lumière naturelle, packshots sur fond neutre.
- Micro-interactions sobres ; aucune information critique cachée (prix, délais, frais affichés tôt).

## 8. Livrables attendus

1. Ateliers de cadrage et spécifications détaillées (PRD validé).
2. Maquettes UX (wireframes) puis UI haute fidélité (mobile et desktop).
3. Charte graphique digitale et design system.
4. Site front-office et back-office développés, testés et documentés.
5. Reprise du catalogue initial (environ 150 produits) et des clientes existantes, si applicable.
6. Formation des équipes (marques, logistique, SAV).
7. Documentation technique et guide d'administration.
8. Garantie de 3 mois et contrat de maintenance (TMA).

## 9. Planning prévisionnel

| Phase | Durée | Contenu |
|---|---|---|
| 1. Cadrage | 3 semaines | Ateliers, PRD, choix de la plateforme |
| 2. UX/UI | 4 semaines | Wireframes, maquettes, tests utilisateurs |
| 3. Développement MVP | 10 semaines | Catalogue, panier unique, paiement, compte, back-office |
| 4. Contenus et catalogue | En parallèle | Photos, fiches produits, textes de marque |
| 5. Recette | 3 semaines | Tests fonctionnels, performance, sécurité, accessibilité |
| 6. Lancement | 1 semaine | Mise en production, campagne de lancement |
| 7. V1.1 / V2 | Après le lancement | Fidélité avancée, essayage virtuel, multidevise |

**Durée totale estimée jusqu'au lancement : environ 5 mois.**

## 10. Critères de recette

- 100 % des user stories « Must » du PRD validées.
- Aucun bug bloquant ou majeur ouvert au moment de la mise en production.
- Parcours complet multi-marques (une perruque, un parfum et une sandale) payé en une seule transaction, avec ventilation correcte par marque en back-office.
- Scores Lighthouse mobile ≥ 85 (performance) et ≥ 95 (accessibilité, SEO).
- Tests de paiement validés pour chaque moyen de paiement.
- Audit de sécurité sans vulnérabilité critique.

## 11. Hypothèses et questions ouvertes

| # | Question | Hypothèse retenue |
|---|---|---|
| 1 | Quels sont les marchés et la devise ? | France / Europe en euros ; Afrique de l'Ouest (FCFA, Mobile Money) à confirmer |
| 2 | Les trois marques ont-elles un stock et un entrepôt communs ? | Entrepôt commun, une seule expédition par commande |
| 3 | Existe-t-il des boutiques physiques ? | Oui, à confirmer (retrait en boutique, click & collect) |
| 4 | Quel ERP ou outil de caisse existe déjà ? | À intégrer par API si existant |
| 5 | Quel est le volume du catalogue au lancement ? | Environ 150 références (50 par marque) |
| 6 | Quelle politique de retour pour les perruques ? | Retour accepté uniquement si le produit est non porté et le scellé intact |
| 7 | Quel est le budget ? | À définir après le cadrage |
