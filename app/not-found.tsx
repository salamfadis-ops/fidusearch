import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center py-24">
      <Container className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-pine uppercase">
          Erreur 404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-ink">
          Cette page n’existe pas.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-ink-muted">
          Le lien est peut-être obsolète ou l’adresse contient une erreur.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Revenir à l’accueil</Link>
        </Button>
      </Container>
    </main>
  );
}
