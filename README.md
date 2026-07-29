# Fidusearch

Socle technique de Fidusearch, une plateforme suisse de mise en relation avec des
fiduciaires. Cette étape contient uniquement l’infrastructure du projet et aucune logique
métier.

## Prérequis

- Node.js 20.9 ou supérieur
- pnpm 10
- PostgreSQL

## Installation

```bash
pnpm install
Copy-Item .env.example .env
pnpm dev
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

## Commandes

| Commande           | Usage                                            |
| ------------------ | ------------------------------------------------ |
| `pnpm dev`         | Lance le serveur de développement avec Turbopack |
| `pnpm build`       | Produit un build de production                   |
| `pnpm check`       | Exécute ESLint, TypeScript et Prettier           |
| `pnpm db:generate` | Génère le client Prisma                          |
| `pnpm db:migrate`  | Crée et applique une migration en développement  |
| `pnpm db:studio`   | Ouvre Prisma Studio                              |

## Principes d’architecture

- Les composants React sont des Server Components par défaut.
- `app/` orchestre le routage et les conventions Next.js.
- `components/` sépare les primitives UI, la mise en page et les sections de page.
- `lib/` contient uniquement l’infrastructure partagée et les utilitaires sans rendu.
- `hooks/` accueillera les hooks client réutilisables lorsqu’un besoin réel apparaîtra.
- `types/` accueillera les types transverses ; les types locaux restent près de leur usage.
- `prisma/` contient le schéma et, plus tard, les migrations versionnées.
- L’alias `@/*` est la seule racine d’import interne.

## Design System

Les tokens de couleurs, typographie, espacement, radius et ombres sont centralisés dans
`styles/tokens.css`. Les primitives réutilisables sont exportées depuis `components/ui` et les
composants de structure depuis `components/layout`.

Les conventions, variantes et exemples d’utilisation sont détaillés dans
[`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).

## Variables d’environnement

Copier `.env.example` vers `.env`, puis adapter les valeurs locales. Les secrets ne doivent
jamais être préfixés par `NEXT_PUBLIC_` ni être versionnés.
