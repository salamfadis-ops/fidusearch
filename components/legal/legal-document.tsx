import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";

export function LegalDocument({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main id="main-content" className="py-12 sm:py-18 lg:py-24">
      <Container size="md">
        <Link
          href="/"
          className="text-sm font-medium text-primary hover:text-primary-hover"
        >
          ← Retour à l’accueil
        </Link>
        <header className="mt-8 max-w-3xl">
          <Badge variant="primary" size="lg">
            {eyebrow}
          </Badge>
          <h1 className="mt-5 text-3xl leading-tight font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
            {description}
          </p>
        </header>
        <div className="mt-10 space-y-5">{children}</div>
      </Container>
    </main>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
}

export function TodoValue({ children }: { children: ReactNode }) {
  return (
    <span className="inline rounded-sm bg-warning-soft px-1.5 py-0.5 font-medium text-warning-foreground">
      {children}
    </span>
  );
}
