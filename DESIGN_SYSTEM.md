# Fidusearch Design System

Ce document définit les fondations visuelles et les règles d’utilisation des composants
partagés. Le système privilégie une esthétique précise et discrète, des contrastes lisibles
et une composition simple inspirée des meilleurs produits SaaS.

## Principes

1. Utiliser les tokens sémantiques (`primary`, `surface`, `danger`) dans les composants ; les
   valeurs de palette (`brand-700`, `neutral-200`) sont réservées aux exceptions graphiques.
2. Garder les composants serveur par défaut. Ajouter `"use client"` uniquement au niveau qui
   gère réellement un état ou une interaction.
3. Composer les primitives plutôt que multiplier les options spécifiques à un écran.
4. Conserver les libellés, erreurs et relations ARIA explicites dans les formulaires.
5. Utiliser les exports publics de `@/components/ui` et `@/components/layout`.

## Couleurs

Les valeurs sources sont dans `styles/tokens.css`. Les deux thèmes exposent les mêmes tokens
sémantiques.

### Palette de marque

| Token       | Valeur claire | Usage                         |
| ----------- | ------------- | ----------------------------- |
| `brand-50`  | `#eef9f4`     | Fond de marque très léger     |
| `brand-100` | `#d9f1e5`     | Badges et sélections          |
| `brand-300` | `#7dccae`     | Accents sur fond sombre       |
| `brand-500` | `#238e6b`     | Éléments graphiques           |
| `brand-700` | `#155c49`     | Action principale             |
| `brand-800` | `#174d3f`     | Survol de l’action principale |
| `brand-950` | `#0a241e`     | Fond de marque profond        |

### Tokens sémantiques

| Famille  | Tokens principaux                                                    |
| -------- | -------------------------------------------------------------------- |
| Surfaces | `background`, `surface`, `surface-raised`, `surface-subtle`, `muted` |
| Texte    | `foreground`, `muted-foreground`, `primary-foreground`               |
| Contours | `border`, `border-strong`, `input`, `ring`                           |
| Marque   | `primary`, `primary-hover`, `primary-active`, `brand-soft`           |
| États    | `info`, `success`, `warning`, `danger` et leurs variantes `-soft`    |

Le thème sombre s’active en ajoutant la classe `dark` sur un élément parent, idéalement
`<html>`.

## Typographie

- **Geist Sans** : interface, titres et contenu.
- **Geist Mono** : données techniques, identifiants et code.
- Échelle de titres : `heading-4`, `heading-3`, `heading-2`, `heading-1`, `display`.
- Les titres utilisent un interlettrage resserré et `text-balance`.
- Les paragraphes utilisent `text-pretty` et une hauteur de ligne généreuse.

Les composants `Heading`, `Text`, `Eyebrow` et `InlineCode` appliquent cette échelle avec une
sémantique HTML configurable.

## Espacement

L’unité Tailwind reste fondée sur 4 px. Les espaces structurels utilisent des tokens fluides :

| Token        | Usage                           |
| ------------ | ------------------------------- |
| `gutter`     | Marges horizontales responsives |
| `section-sm` | Section compacte                |
| `section-md` | Section standard                |
| `section-lg` | Section éditoriale ou marketing |

À l’intérieur d’un composant, privilégier `gap` à l’ajout de marges successives.

## Radius et ombres

- Radius : `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `full`.
- Ombres : `xs`, `sm`, `md`, `lg`, `xl`, `focus`.
- Les boutons et contrôles utilisent `sm` ou `md`.
- Les cards utilisent `xl` ; les CTA utilisent `2xl` ou `3xl`.
- Les ombres changent automatiquement avec le thème sombre.

## Composants

| Composant          | Rôle                      | Variantes principales                                                   |
| ------------------ | ------------------------- | ----------------------------------------------------------------------- |
| `Button`           | Actions et liens d’action | `primary`, `secondary`, `outline`, `ghost`, `destructive`, `link`       |
| `Badge`            | Statut ou catégorie       | `neutral`, `primary`, `success`, `warning`, `danger`, `info`, `outline` |
| `Card`             | Groupe de contenu         | `default`, `elevated`, `subtle`, `outline`                              |
| `Input`            | Contrôle texte natif      | `sm`, `md`, `lg` via `controlSize`                                      |
| `Textarea`         | Saisie multiligne         | Redimensionnement vertical natif                                        |
| `Select`           | Sélection native          | `sm`, `md`, `lg` via `controlSize`                                      |
| `Checkbox`         | Choix booléen natif       | États checked, disabled et invalid                                      |
| `Field`            | Structure de formulaire   | `vertical`, `horizontal`                                                |
| `Cta`              | Bloc d’appel à l’action   | `default`, `brand`, `dark`, `subtle`                                    |
| `SectionContainer` | Section responsive        | Espacements `none`, `sm`, `md`, `lg`                                    |
| `Separator`        | Séparation visuelle       | Horizontale ou verticale                                                |
| `Spinner`          | Progression indéterminée  | `xs`, `sm`, `md`, `lg`                                                  |

Chaque primitive expose un attribut `data-slot`. Cela permet aux composants composites et aux
futurs thèmes de cibler leurs sous-parties sans dépendre de la structure DOM.

## Utilisation

```tsx
import {
  SectionContainer,
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from "@/components/layout";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

export function Example() {
  return (
    <SectionContainer tone="muted">
      <SectionHeader>
        <SectionTitle>Un titre de section</SectionTitle>
        <SectionDescription>Une description courte et lisible.</SectionDescription>
      </SectionHeader>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Un bloc composable</CardTitle>
        </CardHeader>
        <CardContent>
          <Button>Continuer</Button>
        </CardContent>
      </Card>
    </SectionContainer>
  );
}
```

### Champ accessible

```tsx
import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components/ui";

<Field>
  <FieldLabel htmlFor="example">Libellé</FieldLabel>
  <Input
    id="example"
    aria-describedby="example-description example-error"
    aria-invalid={Boolean(error)}
  />
  <FieldDescription id="example-description">Texte d’aide.</FieldDescription>
  <FieldError id="example-error">{error}</FieldError>
</Field>;
```

`React Hook Form` et Zod restent responsables de l’état et de la validation. Les primitives ne
couplent pas le Design System à une stratégie de formulaire particulière.
