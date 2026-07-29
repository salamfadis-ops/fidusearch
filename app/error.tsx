"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid flex-1 place-items-center px-6 py-24 text-center">
      <div className="max-w-lg">
        <p className="text-sm font-semibold tracking-[0.2em] text-pine uppercase">
          Erreur inattendue
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-ink">
          Un problème est survenu.
        </h1>
        <p className="mt-4 text-base leading-7 text-ink-muted">
          Vous pouvez réessayer. Si le problème persiste, revenez dans quelques instants.
        </p>
        <Button className="mt-8" onClick={reset}>
          Réessayer
        </Button>
      </div>
    </main>
  );
}
