# Règles du diagnostic Business Start 360

Ce document décrit le moteur `3.0.0`. Les règles suisses sont rattachées à des sources
officielles dans `data/sources.ts`, avec leur date de vérification. Le moteur produit une
orientation et non une décision juridique individuelle.

## Principes

- Une bibliothèque contient les textes métier ; le moteur ne contient que la sélection,
  le tri, la déduplication et l’assemblage.
- Chaque entrée déclare sa condition, sa priorité, son ordre, sa justification, son
  importance, le risque évité et ses sources.
- Le moteur n’infère jamais le chiffre d’affaires, le salaire, le capital disponible, le
  but non lucratif précis ou une autorisation professionnelle absents du questionnaire.
- Les exigences cantonales et communales doivent être confirmées séparément.

## Questions conditionnelles

- `plansEmployees` est visible pour `activityDomain = artisan`.
- `salesScope` est visible pour `activityDomain = commerce`.
- `permitsStatus` est visible pour `activityDomain = regulated`.
- `keepEmployment` est visible pour `employmentStatus = salaried`.
- Une réponse devenue invisible est supprimée avant validation et analyse.

## Faits dérivés

`contextEngine.ts` calcule une seule fois les signaux utilisés par toutes les
bibliothèques : création ou entreprise active, plusieurs personnes, personnel actuel ou
prévu, ventes internationales, activité réglementée, actifs physiques, exposition
numérique et transition depuis un emploi salarié.

Le signal `hasEmployees` repose sur une embauche déclarée, un besoin de paie/assurances
sociales ou une équipe active supérieure à une personne. Le rapport le présente comme un
signal à confirmer, car le questionnaire ne distingue pas toujours associés et salariés.

## Recommandation des formes juridiques

Chaque forme additionne les points de ses règles déclaratives :

- entreprise individuelle : projet solo, artisanat ou services, sans personnel ; pénalité
  en cas de plusieurs porteurs, d’employés ou d’activité réglementée ;
- Sàrl : plusieurs personnes, personnel, domaine avec responsabilité opérationnelle ou
  ventes internationales ;
- SA : équipe importante, besoin de financement ou dimension internationale ;
- association : uniquement lorsqu’elle est explicitement déclarée, car le questionnaire
  ne permet pas de prouver un but idéal.

La première forme est la recommandation principale. Les formes positives situées à huit
points ou moins de la première sont retournées comme alternatives. Tous les candidats et
leur score restent disponibles pour audit.

## Bibliothèques

- `data/procedures.ts` : AVS, caisse de compensation, capital, statuts, notaire,
  registre du commerce, TVA, assurances, comptabilité et compte bancaire.
- `data/documents.ts` : identité, siège, nom, objet, statuts, capital, diplômes,
  autorisations, emploi, financement et flux internationaux.
- `data/insurances.ts` : RC professionnelle, perte de gain, LAA, LPP, protection
  juridique, inventaire et cyber.
- `data/vigilancePoints.ts` : TVA, structure, responsabilité, RC, revenu, comptabilité,
  autorisations, international, emploi salarié et association.
- `data/recommendations.ts` : actions sectorielles artisan, commerce, services,
  réglementé, employeur, cyber et transition professionnelle.

## Priorités et ordre

L’ordre de tri est `URGENT`, `IMPORTANT`, puis `OPTIMISATION`. À priorité égale, l’ordre
conseillé de la bibliothèque est utilisé. La feuille de route renumérote ensuite les
démarches sélectionnées de 1 à N.

## Score de maturité

Le calcul du Sprint 2 reste déterministe et plafonné à 100 :

| Composante                 | Maximum |
| -------------------------- | ------: |
| Maturité du projet         |      20 |
| Clarté juridique           |      15 |
| Définition de l’activité   |      15 |
| Calendrier                 |      10 |
| Précision des besoins      |      10 |
| Préparation opérationnelle |      15 |
| Maîtrise des vigilances    |      15 |

Niveaux : 0–40 `Projet à structurer`, 41–70 `Projet en préparation`, 71–90
`Projet bien préparé`, 91–100 `Projet prêt au lancement`.

## Sources principales

- SECO / Portail PME : formes juridiques, création, comptabilité et assurances.
- Administration fédérale des contributions : assujettissement TVA.
- Centre d’information AVS/AI : statut indépendant et LPP.
- Suva : assurance-accidents LAA.

Les URL exactes et la date de contrôle figurent dans `data/sources.ts` et sont incluses
dans chaque rapport selon les recommandations effectivement sélectionnées.
