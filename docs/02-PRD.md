# PRD — Marketplace Rak Group

**Product Requirements Document** · v1.0 · 04/12/2026
Responsable produit : *à définir* · Parties prenantes : direction Rak Group, managers des marques Rak'Essence, Rak Hair et Mo Sandale, logistique, SAV, marketing.

---

## 1. Vision produit

> **« L'allure de la tête aux pieds, en une seule commande. »**

Rak Group lance une marketplace qui réunit ses trois marques (Rak'Essence, Rak Hair et Mo Sandale) dans une seule maison. La cliente navigue dans trois univers distincts, mais elle n'a **qu'un compte, qu'un panier et qu'un paiement**. Le produit doit faciliter la composition d'un look complet tout en apportant, pour chaque marque, le niveau de détail et de conseil propre à son métier.

## 2. Problème à résoudre

| Problème actuel | Conséquence | Réponse produit |
|---|---|---|
| Les marques sont vendues séparément (réseaux sociaux, boutiques, sites distincts) | Plusieurs comptes, plusieurs paiements, plusieurs frais de port | Compte unique, panier unique, paiement unique |
| Les informations produits sont incomplètes (longueur, densité, pointure) | Hésitation, erreurs d'achat, retours | Fiches structurées par marque, guides et conseils |
| Pas de vente croisée entre les marques | Panier moyen faible | « Composer mon look », suggestions croisées, remise look complet |
| Le SAV est dispersé | Insatisfaction, charge pour l'équipe | Centre d'aide unique, retours en ligne, suivi depuis le compte |

## 3. Objectifs et métriques

| Objectif | KPI principal | Cible à 12 mois |
|---|---|---|
| Vendre plus par commande | Panier moyen | +25 % |
| Développer la vente croisée | % de commandes avec ≥ 2 marques | ≥ 20 % |
| Convertir | Taux de conversion | ≥ 2,5 % |
| Réduire les erreurs d'achat | Taux de retour pour mauvaise taille (Mo Sandale) | < 8 % |
| Fidéliser | Taux de réachat à 6 mois | ≥ 30 % |
| Bien servir | CSAT SAV | ≥ 4,5 / 5 |

**Métriques garde-fous** : temps de chargement mobile (LCP < 2,5 s), taux d'abandon du tunnel de commande (< 65 %), taux d'échec de paiement (< 3 %).

## 4. Personas

1. **Aïcha (28 ans, l'active)** : achète sur mobile pendant ses pauses. Veut réassortir son parfum et sa brume rapidement.
2. **Mireille (35 ans, l'événement)** : prépare un mariage. Veut une perruque, un parfum et des sandales de soirée livrés à temps, avec conseils.
3. **Sarah (22 ans, la curieuse)** : découvre via TikTok et Instagram. Achète les packs découverte et les séries limitées.
4. **Nadia (45 ans, l'offrante)** : offre des coffrets. Veut un emballage cadeau, un message et une livraison à une autre adresse.

## 5. Parcours clés

```mermaid
flowchart LR
    A["Accueil maison"] --> B{"Choix"}
    B --> C["Univers Rak'Essence"]
    B --> D["Univers Rak Hair"]
    B --> E["Univers Mo Sandale"]
    B --> F["Composer mon look"]
    C --> G["Fiche produit"]
    D --> G
    E --> G
    F --> H["Panier unique"]
    G -->|"Complétez le look"| G
    G --> H
    H --> I["Checkout : livraison et paiement unique"]
    I --> J["Confirmation et suivi"]
    J --> K["Compte : commandes, SAV, retours"]
```

## 6. Périmètre et priorisation (MoSCoW)

### Epic 1 — Navigation multi-marques
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| NAV-01 | En tant que visiteuse, je veux voir les trois univers dès l'accueil afin de comprendre l'offre du groupe. | Must | Les trois marques sont visibles au-dessus de la ligne de flottaison (mobile et desktop) ; chaque bloc renvoie vers son univers. |
| NAV-02 | En tant que visiteuse, je veux un espace dédié par marque avec son identité. | Must | Bannière, couleur d'accent, présentation, catégories et best-sellers propres à la marque. |
| NAV-03 | En tant que visiteuse, je veux rechercher sur les trois marques à la fois. | Must | Suggestions dès 2 caractères, résultats groupés par marque, tolérance aux fautes de frappe. |
| NAV-04 | En tant que visiteuse, je veux filtrer selon des critères propres à la marque. | Must | Rak'Essence : famille olfactive, type, contenance. Rak Hair : texture, longueur, densité, type de cheveux. Mo Sandale : pointure, style, matière. |
| NAV-05 | En tant que visiteuse, je veux voir les nouveautés et les séries limitées. | Should | Badges « Nouveau » et « Série limitée » ; filtre dédié. |

### Epic 2 — Fiches produits
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| PDP-01 | En tant que cliente Rak'Essence, je veux connaître les notes olfactives et choisir la contenance. | Must | Pyramide tête / cœur / fond affichée ; le prix change selon la contenance sélectionnée. |
| PDP-02 | En tant que cliente Rak Hair, je veux connaître précisément la longueur, la densité et la texture. | Must | Longueur en pouces et en cm ; densité en % ; texture et type de cheveux ; le prix change selon la combinaison longueur × densité. |
| PDP-03 | En tant que cliente Rak Hair, je veux demander un conseil personnalisé. | Must | Bouton « Conseil personnalisé » ouvrant un formulaire (photo facultative, occasion, texture souhaitée) ou WhatsApp ; réponse sous 24 h ouvrées. |
| PDP-04 | En tant que cliente Mo Sandale, je veux choisir ma pointure en étant sûre de moi. | Must | Grille de pointures avec disponibilité ; guide des pointures (cm → EU / UK / US) ; indication « taille normalement / petit / grand ». |
| PDP-05 | En tant que cliente, je veux être alertée du retour en stock d'une variante épuisée. | Should | Saisie de l'e-mail sur la variante épuisée ; e-mail envoyé au réassort. |
| PDP-06 | En tant que cliente, je veux des suggestions des autres marques pour compléter mon look. | Must | Bloc « Complétez le look » avec au moins un produit de chacune des deux autres marques. |
| PDP-07 | En tant que cliente, je veux lire des avis vérifiés. | Should | Note moyenne, nombre d'avis, filtre par note ; badge « Achat vérifié ». |
| PDP-08 | En tant que cliente Mo Sandale, je veux savoir combien de paires restent dans une série limitée. | Should | Compteur de stock restant si < 20 ; numérotation de la série. |

### Epic 3 — Composer mon look
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| LOOK-01 | En tant que cliente, je veux composer un look tête / sillage / pieds en trois étapes. | Must | Sélection d'un produit par marque ; aperçu et total en temps réel ; ajout du look complet au panier en un clic. |
| LOOK-02 | En tant que cliente, je veux bénéficier d'une remise si mon panier contient les trois marques. | Must | Remise paramétrable en back-office (−10 % par défaut), appliquée automatiquement et affichée dans le panier. |
| LOOK-03 | En tant que cliente, je veux m'inspirer de looks prêts à porter (Mariage, Soirée, Quotidien). | Could | Looks créés en back-office, ajoutables au panier en un clic. |

### Epic 4 — Panier et checkout unique
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| CART-01 | En tant que cliente, je veux un seul panier pour les trois marques. | Must | Les articles sont groupés par marque ; les quantités et variantes sont modifiables ; le panier est persistant (invitée : 30 jours ; connectée : synchronisé entre appareils). |
| CART-02 | En tant que cliente, je veux connaître le montant restant pour la livraison offerte. | Should | Barre de progression avec le montant restant. |
| CART-03 | En tant que cliente, je veux appliquer un code promo ou une carte cadeau. | Must | Validation instantanée, message d'erreur clair, cumul selon les règles définies. |
| CHK-01 | En tant que cliente, je veux payer l'ensemble en une seule transaction. | Must | Un seul paiement ; une seule confirmation ; ventilation automatique du CA par marque en back-office. |
| CHK-02 | En tant que cliente, je veux commander sans créer de compte. | Must | Commande invitée possible ; proposition de création de compte après le paiement. |
| CHK-03 | En tant que cliente, je veux choisir mon mode de livraison. | Must | Domicile, express, point relais (carte), retrait en boutique ; prix et délai affichés. |
| CHK-04 | En tant que cliente, je veux payer par carte, PayPal, wallet ou Mobile Money. | Must (carte, PayPal) / Should (Mobile Money, 3×) | 3-D Secure ; gestion des échecs avec nouvelle tentative possible sans perte du panier. |
| CHK-05 | En tant qu'offrante, je veux un emballage cadeau et un message. | Should | Option payante ou gratuite paramétrable ; message de 250 caractères maximum ; prix masqués sur le bon de livraison. |

### Epic 5 — Compte unique
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| ACC-01 | En tant que cliente, je veux un compte unique pour les trois marques. | Must | Inscription par e-mail, Google ou Apple ; un seul historique de commandes toutes marques confondues. |
| ACC-02 | En tant que cliente, je veux suivre mes commandes. | Must | Timeline des statuts (payée, en préparation, expédiée, livrée), lien de suivi du transporteur, facture PDF. |
| ACC-03 | En tant que cliente, je veux renseigner mon profil beauté. | Should | Familles olfactives, texture et longueur de cheveux, pointure ; utilisé pour présélectionner les variantes et personnaliser les recommandations. |
| ACC-04 | En tant que cliente, je veux gérer mes favoris et mes adresses. | Must | Ajout et suppression de favoris depuis la liste et la fiche produit ; plusieurs adresses avec une adresse par défaut. |
| ACC-05 | En tant que cliente, je veux cumuler des points de fidélité. | Could | 1 € = 1 point ; paliers ; conversion en bon d'achat. |

### Epic 6 — Après-vente
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| SAV-01 | En tant que cliente, je veux demander un retour ou un échange en ligne. | Must | Sélection des articles et du motif ; étiquette de retour générée ; règles par marque (hygiène pour Rak Hair et Rak'Essence). |
| SAV-02 | En tant que cliente Mo Sandale, je veux échanger ma pointure gratuitement. | Should | Échange de taille sans frais ; réservation de la nouvelle pointure à la création de la demande. |
| SAV-03 | En tant que cliente, je veux contacter le service client facilement. | Must | Chat ou WhatsApp, formulaire, FAQ par marque ; tickets visibles dans le compte. |

### Epic 7 — Back-office
| ID | User story | Priorité | Critères d'acceptation |
|---|---|---|---|
| BO-01 | En tant que manager de marque, je gère uniquement le catalogue de ma marque. | Must | Permissions par marque ; attributs spécifiques obligatoires selon la marque. |
| BO-02 | En tant qu'administrateur groupe, je vois les ventes globales et par marque. | Must | Tableau de bord : CA, commandes, panier moyen, % de commandes multi-marques, top produits. |
| BO-03 | En tant que logisticien, je prépare une commande multi-marques en une seule expédition. | Must | Bon de préparation unique ; expédition partielle possible. |
| BO-04 | En tant que marketeur, je crée des promotions par marque ou pour le groupe. | Must | Codes, remises automatiques, remise look complet, ventes flash planifiées. |
| BO-05 | En tant que SAV, je traite les retours et les remboursements. | Must | Workflow : demande → validation → réception → remboursement ou avoir. |

## 7. Modèle de données (simplifié)

```mermaid
erDiagram
    BRAND ||--o{ PRODUCT : possede
    PRODUCT ||--o{ VARIANT : decline
    PRODUCT ||--o{ ATTRIBUTE_VALUE : decrit
    CUSTOMER ||--o{ ORDER : passe
    CUSTOMER ||--|| BEAUTY_PROFILE : a
    CUSTOMER ||--o{ ADDRESS : possede
    ORDER ||--o{ ORDER_LINE : contient
    ORDER_LINE }o--|| VARIANT : reference
    ORDER ||--|| PAYMENT : regle
    ORDER ||--o{ SHIPMENT : expedie
    ORDER ||--o{ RETURN_REQUEST : genere
    BRAND {
        string id
        string name
        string accent_color
    }
    VARIANT {
        string sku
        decimal price
        int stock
        string option_1
        string option_2
    }
    ORDER_LINE {
        int qty
        decimal unit_price
        string brand_id
    }
```

**Attributs spécifiques par marque**

| Marque | Options de variante | Attributs descriptifs |
|---|---|---|
| Rak'Essence | Contenance (2 ml, 10 ml, 30 ml, 50 ml, 100 ml, 200 ml) | Type, concentration, famille olfactive, notes de tête, de cœur et de fond, tenue, sillage |
| Rak Hair | Longueur (8"–30") × Densité (130 %, 150 %, 180 %, 250 %) | Texture, type de cheveux, lace, couleur, tour de tête, possibilité de coloration |
| Mo Sandale | Pointure (35–43) × Coloris | Matière du dessus, matière de la semelle, hauteur de talon, largeur, chaussant, série limitée (n°, quantité) |

## 8. Règles métier

1. **Remise look complet** : déclenchée si le panier contient au moins un article de chaque marque ; elle s'applique au sous-total hors frais de port et ne se cumule pas avec les codes promo de type « % » (paramétrable).
2. **Livraison offerte** dès 60 € d'achat (seuil paramétrable), toutes marques confondues.
3. **Une commande = un paiement = un numéro de commande**, même si l'expédition est scindée.
4. **Retours** : 30 jours pour Mo Sandale ; 14 jours pour Rak'Essence et Rak Hair, produit scellé et non utilisé uniquement.
5. **Séries limitées** : 2 paires maximum par cliente et par série.
6. **Stock** : réservation du stock à la validation du paiement ; libération après 15 minutes en cas d'échec.

## 9. Exigences non fonctionnelles

| Catégorie | Exigence |
|---|---|
| Performance | LCP < 2,5 s, INP < 200 ms sur mobile 4G |
| Accessibilité | WCAG 2.1 AA (contrastes, navigation au clavier, alternatives textuelles) |
| Sécurité | PCI-DSS (paiement délégué), OWASP Top 10, 2FA en back-office |
| RGPD | Consentements granulaires, export et suppression des données |
| SEO | Balisage schema.org Product, URL par marque, rendu côté serveur |
| Disponibilité | 99,9 %, tests de charge ×10 avant les ventes flash |

## 10. Plan de livraison

| Release | Contenu | Objectif |
|---|---|---|
| **MVP (mois 5)** | Tous les « Must » : univers de marque, fiches spécialisées, composer mon look (LOOK-01, LOOK-02), panier et checkout unique, carte et PayPal, compte, retours, back-office | Lancement commercial |
| **V1.1 (mois 6–7)** | « Should » : Mobile Money, paiement en 3×, avis, alertes de stock, profil beauté, emballage cadeau, échange de pointure | Conversion et fidélisation |
| **V2 (mois 9+)** | « Could » : fidélité à paliers, looks prêts à porter, essayage virtuel (AR) pour perruques et parfums (quiz olfactif), multidevise, application mobile | Différenciation |

## 11. Risques et mitigations

| Risque | Impact | Probabilité | Mitigation |
|---|---|---|---|
| Fiches produits incomplètes au lancement | Élevé | Moyenne | Attributs obligatoires en back-office ; shooting photo planifié dès la phase de cadrage |
| Retours élevés sur les pointures | Moyen | Élevée | Guide des pointures, avis sur le chaussant, échange gratuit |
| Dilution de l'identité des marques | Moyen | Moyenne | Design system avec accents par marque, univers dédiés |
| Pic de trafic lors des séries limitées | Élevé | Moyenne | CDN, file d'attente virtuelle, tests de charge |
| Disponibilité du Mobile Money selon les pays | Moyen | Moyenne | Agrégateur de paiement multi-opérateurs, déploiement progressif |

## 12. Questions ouvertes

- Quels marchés et quelle devise au lancement (EUR, FCFA, les deux) ?
- Stock et logistique communs ou séparés par marque ?
- Faut-il intégrer des boutiques physiques (click & collect, stock en magasin) ?
- Quel canal privilégier pour le conseil capillaire (WhatsApp, visio, chat) ?
- Faut-il anticiper l'ouverture à d'autres marques ou à des vendeurs tiers ?

## 13. Annexe — Maquette

Une maquette HTML interactive accompagne ce PRD : [`maquette/index.html`](../maquette/index.html). Elle illustre l'accueil, les trois univers, les fiches produits spécialisées, « Composer mon look », le panier unique, le checkout et l'espace client.
