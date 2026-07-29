"use client";

import { LazyMotion, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { Container } from "@/components/layout/container";
import { DiagnosticProgress } from "@/components/questionnaire/diagnostic-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ANALYSIS_STEPS } from "@/lib/questionnaire/experience";
import type { DiagnosticSubmissionPayload } from "@/lib/questionnaire/submission";
import { getActivityDomainLabel, getStageLabel } from "@/lib/result/presentation";
import type { DiagnosticEngineResult } from "@/types/diagnostic";

type DiagnosticAnalysisProps = {
  payload: DiagnosticSubmissionPayload;
  onComplete: (
    payload: DiagnosticSubmissionPayload,
    result: DiagnosticEngineResult,
  ) => void;
};

const loadMotionFeatures = () =>
  import("@/components/motion/dom-animation").then((module) => module.default);

function wait(duration: number) {
  return new Promise((resolve) => setTimeout(resolve, duration));
}

export function DiagnosticAnalysis({ payload, onComplete }: DiagnosticAnalysisProps) {
  const prefersReducedMotion = useReducedMotion();
  const [completedSteps, setCompletedSteps] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    let active = true;

    async function analyze() {
      setHasError(false);
      setCompletedSteps(0);

      try {
        const enginePromise = import("@/lib/diagnostic");
        const stepDurations = prefersReducedMotion
          ? ANALYSIS_STEPS.map(() => 45)
          : [460, 500, 520, 500, 520];

        for (const [index, duration] of stepDurations.entries()) {
          await wait(duration);
          if (!active) return;
          setCompletedSteps(index + 1);
        }

        const { runDiagnostic } = await enginePromise;
        const result = runDiagnostic(payload.answers);
        await wait(prefersReducedMotion ? 0 : 220);
        if (active) onComplete(payload, result);
      } catch {
        if (active) setHasError(true);
      }
    }

    void analyze();
    return () => {
      active = false;
    };
  }, [attempt, onComplete, payload, prefersReducedMotion]);

  const progress = 92 + (completedSteps / ANALYSIS_STEPS.length) * 8;

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <section
        aria-labelledby="analysis-title"
        className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden py-10 sm:py-14 lg:py-18"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[image:var(--ds-page-glow)]"
        />
        <Container size="md">
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-surface/95 shadow-xl backdrop-blur-sm">
            <div className="border-b border-border bg-surface-subtle/70 px-5 py-4 sm:px-8">
              <DiagnosticProgress activePhase={5} progress={progress} />
            </div>
            <div className="grid min-h-[35rem] items-center gap-8 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
              <div>
                <Badge variant="primary" size="lg" dot>
                  Analyse en cours
                </Badge>
                <h1
                  id="analysis-title"
                  className="mt-5 text-3xl leading-[1.08] font-semibold tracking-[-0.04em] text-foreground sm:text-4xl"
                >
                  Nous analysons votre projet.
                </h1>
                <p className="mt-4 text-base leading-7 text-muted-foreground">
                  Le moteur confronte vos réponses aux règles applicables pour construire
                  une feuille de route cohérente et priorisée.
                </p>
                <dl className="mt-6 flex flex-wrap gap-2">
                  <div className="rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs">
                    <dt className="sr-only">Activité</dt>
                    <dd>{getActivityDomainLabel(payload.answers.activityDomain)}</dd>
                  </div>
                  <div className="rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs">
                    <dt className="sr-only">Canton</dt>
                    <dd>{payload.answers.canton}</dd>
                  </div>
                  <div className="rounded-full border border-border bg-surface-subtle px-3 py-1.5 text-xs">
                    <dt className="sr-only">Objectif</dt>
                    <dd>{getStageLabel(payload.answers.stage)}</dd>
                  </div>
                </dl>
              </div>

              <div
                className="rounded-xl border border-border bg-surface-subtle p-5 shadow-sm sm:p-6"
                aria-live="polite"
                aria-busy={!hasError}
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  Analyse de votre activité…
                </p>
                <ol className="mt-5 space-y-3">
                  {ANALYSIS_STEPS.map((step, index) => {
                    const complete = index < completedSteps;
                    const active = index === completedSteps && !hasError;

                    return (
                      <li key={step} className="flex min-h-10 items-center gap-3 text-sm">
                        <m.span
                          aria-hidden="true"
                          initial={false}
                          animate={{ scale: complete ? 1 : 0.92 }}
                          className={`flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                            complete
                              ? "border-success/20 bg-success-soft text-success-foreground"
                              : active
                                ? "border-primary/20 bg-brand-soft text-primary"
                                : "border-border bg-surface text-muted-foreground"
                          }`}
                        >
                          {complete ? "✓" : index + 1}
                        </m.span>
                        <span
                          className={
                            complete || active
                              ? "font-medium text-foreground"
                              : "text-muted-foreground"
                          }
                        >
                          {step}
                        </span>
                        {active ? (
                          <span
                            aria-label="En cours"
                            className="ml-auto size-2 animate-pulse rounded-full bg-primary"
                          />
                        ) : null}
                      </li>
                    );
                  })}
                </ol>
                {hasError ? (
                  <div className="mt-5 border-t border-border pt-5" role="alert">
                    <p className="text-sm text-danger">
                      L’analyse n’a pas pu être finalisée dans cette session.
                    </p>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="mt-3"
                      onClick={() => setAttempt((value) => value + 1)}
                    >
                      Réessayer
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </LazyMotion>
  );
}
