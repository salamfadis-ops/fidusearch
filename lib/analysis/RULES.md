# Règles du moteur d’analyse Fidusearch

Version des règles : `1.0.0`

## Contrat et limites

Le moteur analyse uniquement `stage`, `canton`, `legalForm`, `activity`, `teamSize`, `services` et `timeline`. Le prénom et l’e-mail ne sont jamais utilisés. Toutes les fonctions sont pures : aucun accès réseau, base de données, stockage, horloge ou génération aléatoire.

Les résultats sont indicatifs. Ils servent à préparer une discussion avec un professionnel et ne remplacent pas un conseil juridique, fiscal ou financier. Le moteur n’interprète pas librement le texte de l’activité : seule sa longueur intervient dans le score. Cela évite des décisions fragiles basées sur des mots-clés.

Le canton personnalise la checklist et les prochaines étapes, mais ne modifie pas encore le score, le budget, le délai ou la forme recommandée. Les services dupliqués sont supprimés avant chaque calcul. Les fonctions ne modifient jamais l’objet reçu.

## 1. Score de maturité et de clarté

Le score total est la somme de cinq composantes, pour un maximum de 100 points.

| Composante       | Règle                                        |                       Points |
| ---------------- | -------------------------------------------- | ---------------------------: |
| Maturité         | Idée / Prêt à créer / Entreprise active      |          10 / 25 / 30 sur 30 |
| Clarté juridique | Indécis / Autre / Forme définie              |           5 / 10 / 20 sur 20 |
| Horizon          | Exploration / 3–6 mois / 1–3 mois / ≤ 1 mois |      5 / 12 / 16 / 20 sur 20 |
| Besoins définis  | Aucun besoin précis, puis 1, 2, 3 ou ≥ 4     | 6 / 10 / 14 / 17 / 20 sur 20 |
| Description      | < 40 / 40–99 / ≥ 100 caractères              |            4 / 7 / 10 sur 10 |

`guidance` signifie que l’utilisateur veut être guidé : ce choix ne compte pas comme un besoin métier précis. Un horizon inconnu reçoit 5 points. Les niveaux sont : moins de 40 « exploration », 40–59 « cadrage », 60–79 « prêt », 80–100 « prioritaire ». Les deux composantes ayant le meilleur taux de complétion sont retournées comme raisons principales.

## 2. Forme juridique recommandée

Pour une entreprise active, le moteur ne recommande jamais automatiquement une transformation. Il recommande de maintenir la forme connue, sous réserve de revue. Une forme `other` déclenche une revue experte sans recommandation automatique.

Pour un projet de création, les règles sont appliquées dans cet ordre :

1. Une SA déjà envisagée reste recommandée. La confiance devient élevée avec au moins trois fondateurs et un besoin de business plan ou financement.
2. Une raison individuelle déjà envisagée est recommandée si le fondateur est seul.
3. Une Sàrl déjà envisagée reste recommandée.
4. Pour un utilisateur sans choix compatible déjà arrêté, au moins trois fondateurs avec un besoin de financement conduisent à une SA.
5. Les autres projets à plusieurs fondateurs ou avec un besoin employeur conduisent à une Sàrl.
6. À défaut, un projet solo sans besoin employeur ou financement conduit à une raison individuelle.

Chaque résultat contient un niveau de confiance, les raisons et une alternative. La recommandation ne tient pas compte du secteur, du chiffre d’affaires, du capital disponible ou du risque opérationnel, car ces informations ne figurent pas dans le questionnaire.

## 3. Budget

Tous les montants sont en CHF, hors TVA, arrondis aux CHF 50. La fourchette de mise en place est : budget de base de la forme + suppléments des services + supplément lié à l’équipe.

### Base d’une création

| Forme               | Minimum | Maximum |
| ------------------- | ------: | ------: |
| Raison individuelle |     500 |   1’200 |
| Sàrl                |   2’200 |   4’000 |
| SA                  |   3’500 |   6’500 |

Suppléments de création : choix juridique 200–600 ; business plan 1’200–3’000 ; comptabilité 300–800 ; fiscalité 250–700 ; assurances et salaires 350–900 ; accompagnement global 500–1’200. La constitution est incluse dans la base.

| Fondateurs | Supplément initial | Supplément mensuel si service récurrent |
| ---------- | -----------------: | --------------------------------------: |
| 1          |                  0 |                                       0 |
| 2          |            100–300 |                                 100–250 |
| 3          |            200–500 |                                 200–500 |
| 4 ou plus  |          400–1’000 |                                 400–900 |

### Base d’une entreprise active

La reprise du dossier coûte 500–1’200 pour une raison individuelle, 700–1’600 pour une Sàrl, 1’000–2’500 pour une SA, 800–2’000 pour une association ou fondation et 1’000–2’500 pour une autre structure.

Suppléments de reprise : comptabilité 250–700 ; fiscalité 200–500 ; salaires 300–900 ; TVA 150–400 ; digitalisation 800–2’500 ; conseil 400–1’200 ; cadrage global 300–800.

| Équipe active | Supplément initial | Supplément mensuel si service récurrent |
| ------------- | -----------------: | --------------------------------------: |
| 1 personne    |                  0 |                                       0 |
| 2–5           |            200–600 |                                 100–300 |
| 6–20          |          600–1’500 |                               400–1’200 |
| Plus de 20    |        1’500–4’000 |                             1’200–3’000 |

### Prestations mensuelles

| Création               | Minimum/mois | Maximum/mois |
| ---------------------- | -----------: | -----------: |
| Comptabilité           |          180 |          450 |
| Fiscalité              |           60 |          160 |
| Assurances et salaires |           80 |          220 |

| Entreprise active  | Minimum/mois | Maximum/mois |
| ------------------ | -----------: | -----------: |
| Comptabilité       |          250 |          650 |
| Fiscalité          |           80 |          220 |
| Salaires           |           80 |          150 |
| TVA                |           60 |          160 |
| Conseil de gestion |          200 |          600 |

Une estimation mensuelle est retournée uniquement si un service récurrent est sélectionné. Elle additionne tous les tarifs mensuels sélectionnés puis ajoute une seule fois le supplément de complexité de l’équipe. Les services non récurrents n’ajoutent aucun montant mensuel.

Le capital social est séparé des honoraires : Sàrl, CHF 20’000 entièrement libérés ; SA, CHF 100’000 dont au moins CHF 50’000 libérés. Aucun capital n’est affiché pour une entreprise déjà active.

## 4. Délai

Base de création : raison individuelle 1–2 semaines, Sàrl 3–5 semaines, SA 4–7 semaines. Une reprise de dossier existant part de 1–3 semaines.

Les majorations sont cumulatives : stade idée +2–4 semaines ; business plan +2–4 ; cinq services ou plus +1–2 ; digitalisation d’une entreprise active +1–3 ; équipe de quatre fondateurs ou plus ou de plus de 20 collaborateurs +1–2. Sans majoration, le moteur suppose un dossier complet et des interlocuteurs disponibles. Le délai déclaré par l’utilisateur influence le score, mais ne réduit jamais le délai opérationnel estimé.

## 5. Documents

Toute création demande : identités des fondateurs, preuve de siège, variantes de nom et description du but. Une Sàrl ou SA ajoute : répartition du capital, statuts, attestation de consignation et signatures légalisées. Une raison individuelle ajoute les preuves d’activité AVS et, de façon conditionnelle, la demande au registre du commerce.

Toute reprise demande : extrait du registre, comptes et balance, export comptable et contrats en cours. Les besoins ajoutent ensuite : prévisions pour un business plan ; documents fiscaux pour la fiscalité ; contrats et données salariales pour salaires ou assurances ; décomptes TVA pour TVA ou comptabilité d’une entreprise active. Les documents sont dédupliqués par identifiant.

## 6. Prochaines étapes

Une entreprise active suit cet ordre : audit du mandat actuel, dossier de reprise, validation de la structure, comparaison des fiduciaires, transfert du mandat.

Une création suit cet ordre : validation de la forme, validation du nom et du siège, collecte des documents, constitution de la société ou affiliation AVS selon la forme, choix de la fiduciaire, mise en place administrative.

Les étapes sont numérotées après application des conditions et classées `now`, `next` ou `later`.
