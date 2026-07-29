import { Container } from "@/components/layout/container";

export default function Loading() {
  return (
    <Container className="py-24" aria-busy="true" aria-label="Chargement de la page">
      <div className="h-4 w-28 animate-pulse rounded-full bg-ink/10" />
      <div className="mt-8 h-14 max-w-2xl animate-pulse rounded-2xl bg-ink/10" />
      <div className="mt-5 h-6 max-w-xl animate-pulse rounded-xl bg-ink/10" />
    </Container>
  );
}
