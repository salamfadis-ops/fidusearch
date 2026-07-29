"use client";

import { LazyMotion, m, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

import { useDiagnosticSession } from "@/components/diagnostic/diagnostic-provider";
import { DiagnosticBookingForm } from "@/components/forms/diagnostic-booking-form";
import { Container } from "@/components/layout/container";
import {
  Alerts,
  DocumentsChecklist,
  ProjectSummary,
  ReportItemCollection,
  Roadmap,
  ScoreCard,
  Strengths,
} from "@/components/result/report-sections";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { bookingFormContent } from "@/lib/booking/content";
import type { DiagnosticLeadSubmissionPayload } from "@/lib/booking/submission";
import {
  formatMoney,
  formatMoneyRange,
  printDiagnosticReport,
} from "@/lib/result/actions";
import { resultContent } from "@/lib/result/content";

const sectionMotion = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const loadMotionFeatures = () =>
  import("@/components/motion/dom-animation").then((module) => module.default);

function EmptyResult() {
  return (
    <section className="relative isolate py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-80 bg-[image:var(--ds-page-glow)]"
      />
      <Container size="sm">
        <div className="rounded-2xl border border-border bg-surface p-7 text-center shadow-lg sm:p-12">
          <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-brand-soft text-2xl text-brand-soft-foreground">
            ↺
          </div>
          <p className="mt-6 text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            {resultContent.empty.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl leading-tight font-semibold tracking-[-0.035em] sm:text-4xl">
            {resultContent.empty.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
            {resultContent.empty.description}
          </p>
          <Button asChild size="lg" className="mt-7">
            <Link href="/diagnostic">{resultContent.empty.action}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function DiagnosticResult() {
  const { session } = useDiagnosticSession();
  const prefersReducedMotion = useReducedMotion();
  const [preparedDocuments, setPreparedDocuments] = useState<Record<string, boolean>>({});
  const [leadSubmission, setLeadSubmission] =
    useState<DiagnosticLeadSubmissionPayload | null>(null);

  if (!session) return <EmptyResult />;

  const diagnosticSession = session;
  const { analysis, answers, report } = session;
  const recurringBudget = analysis.budget.recurringMonthly
    ? formatMoneyRange(analysis.budget.recurringMonthly)
    : resultContent.map.noRecurring;
  const capital = analysis.budget.capitalRequirement
    ? formatMoney(analysis.budget.capitalRequirement.minimumPaidIn)
    : null;
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const };
  const motionProps = {
    initial: prefersReducedMotion ? false : ("hidden" as const),
    whileInView: "visible" as const,
    viewport: { once: true, amount: 0.08 },
    variants: sectionMotion,
    transition,
  };

  function handleReportAction() {
    if (!leadSubmission) {
      document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    printDiagnosticReport(diagnosticSession, leadSubmission.contact);
  }

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <section className="relative isolate overflow-hidden py-10 sm:py-14 lg:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[image:var(--ds-page-glow)]"
        />
        <Container size="lg">
          <m.header
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={sectionMotion}
            transition={transition}
            className="max-w-4xl"
          >
            <Badge variant="success" size="lg" dot>
              {resultContent.badge}
            </Badge>
            <h1 className="mt-5 text-3xl leading-[1.06] font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
              {resultContent.title(answers.contact.firstName)}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {resultContent.description}
            </p>
          </m.header>

          <m.div
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            variants={sectionMotion}
            transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.05 }}
            className="mt-9"
          >
            <ProjectSummary answers={answers} report={report} />
          </m.div>

          <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[0.78fr_1.22fr]">
            <m.div
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
              variants={sectionMotion}
              transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.09 }}
            >
              <ScoreCard report={report} />
            </m.div>

            <m.section
              aria-labelledby="result-map-title"
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
              variants={sectionMotion}
              transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.13 }}
              className="relative overflow-hidden rounded-2xl border border-primary/15 bg-primary p-6 text-primary-foreground shadow-xl sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 size-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/8 blur-2xl"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold tracking-[0.14em] text-white/70 uppercase">
                    {resultContent.map.eyebrow}
                  </p>
                  <Badge className="border-white/15 bg-white/10 text-white" size="sm">
                    {
                      resultContent.map.confidence[
                        analysis.recommendedLegalForm.confidence
                      ]
                    }
                  </Badge>
                </div>
                <h2
                  id="result-map-title"
                  className="mt-3 max-w-xl text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl"
                >
                  {resultContent.map.title}
                </h2>
                <dl className="mt-7 grid gap-px overflow-hidden rounded-xl bg-white/12 sm:grid-cols-2">
                  {[
                    {
                      label: resultContent.map.legalForm,
                      value: report.legalFormRecommendations.primary.label,
                    },
                    {
                      label: resultContent.map.budget,
                      value: formatMoneyRange(analysis.budget.setup),
                    },
                    { label: resultContent.map.recurring, value: recurringBudget },
                    { label: resultContent.map.timeline, value: analysis.timeline.label },
                    ...(capital
                      ? [{ label: resultContent.map.capital, value: capital }]
                      : []),
                  ].map((metric) => (
                    <div key={metric.label} className="bg-primary-hover/65 p-4 sm:p-5">
                      <dt className="text-xs text-white/65">{metric.label}</dt>
                      <dd className="mt-1.5 text-base leading-6 font-semibold text-white">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 space-y-2.5 text-sm leading-6 text-white/78">
                  {report.legalFormRecommendations.primary.reasons.map((reason) => (
                    <li key={reason} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-brand-300">
                        ✓
                      </span>
                      {reason}
                    </li>
                  ))}
                </ul>
                {report.legalFormRecommendations.alternatives.length ? (
                  <div className="mt-6 border-t border-white/12 pt-5">
                    <p className="text-xs text-white/60">Alternatives à comparer</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {report.legalFormRecommendations.alternatives.map((alternative) => (
                        <span
                          key={alternative.code}
                          className="rounded-full border border-white/15 bg-white/8 px-3 py-1.5 text-xs text-white/85"
                        >
                          {alternative.label}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </m.section>
          </div>

          <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
            <m.div {...motionProps}>
              <Strengths strengths={report.analysis.strengths} />
            </m.div>
            <m.div {...motionProps}>
              <Alerts alerts={report.alerts} />
            </m.div>
          </div>

          <m.div {...motionProps} className="mt-5">
            <Roadmap items={report.roadmap} />
          </m.div>

          <m.div {...motionProps} className="mt-5">
            <DocumentsChecklist
              documents={report.documents}
              preparedDocuments={preparedDocuments}
              onChange={(id, checked) =>
                setPreparedDocuments((current) => ({ ...current, [id]: checked }))
              }
            />
          </m.div>

          <m.div {...motionProps} className="mt-5">
            <ReportItemCollection
              items={report.obligations}
              eyebrow={resultContent.obligations.eyebrow}
              title={resultContent.obligations.title}
              description={resultContent.obligations.description}
            />
          </m.div>

          <m.div {...motionProps} className="mt-5">
            <ReportItemCollection
              items={report.recommendations}
              eyebrow={resultContent.recommendations.eyebrow}
              title={resultContent.recommendations.title}
              description={resultContent.recommendations.description}
            />
          </m.div>

          <m.section
            id="report-actions"
            aria-labelledby="result-cta-title"
            {...motionProps}
            className="mt-5 overflow-hidden rounded-2xl border border-primary/15 bg-brand-950 p-6 text-white shadow-xl sm:p-8"
          >
            <div className="grid items-center gap-7 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-brand-300 uppercase">
                  {resultContent.cta.eyebrow}
                </p>
                <h2
                  id="result-cta-title"
                  className="mt-3 max-w-2xl text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl"
                >
                  {resultContent.cta.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/68">
                  {resultContent.cta.description}
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:min-w-72">
                <Button
                  size="lg"
                  className="w-full bg-white text-brand-950 hover:bg-brand-50"
                  onClick={handleReportAction}
                >
                  <span aria-hidden="true">↓</span>
                  {leadSubmission
                    ? resultContent.cta.download
                    : resultContent.cta.completeDetails}
                </Button>
                <p className="text-center text-[0.6875rem] text-white/55">
                  {resultContent.cta.downloadHint}
                </p>
                <Button asChild size="lg" variant="secondary" className="w-full">
                  <a href="#reservation">{resultContent.cta.booking}</a>
                </Button>
                <p className="text-center text-[0.6875rem] text-white/55">
                  {resultContent.cta.bookingHint}
                </p>
              </div>
            </div>
            <p className="mt-7 border-t border-white/10 pt-5 text-xs leading-5 text-white/50">
              <strong className="font-semibold text-white/70">
                {resultContent.disclaimerLabel} :
              </strong>{" "}
              {report.disclaimer}
            </p>
          </m.section>

          <m.section
            id="reservation"
            aria-labelledby="booking-form-title"
            {...motionProps}
            className="mt-5 scroll-mt-24 overflow-hidden rounded-2xl border border-primary/15 bg-brand-soft p-5 shadow-lg sm:p-8 lg:p-10"
          >
            <div className="grid items-start gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
              <header className="lg:sticky lg:top-24">
                <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  {bookingFormContent.eyebrow}
                </p>
                <h2
                  id="booking-form-title"
                  className="mt-3 max-w-lg text-3xl leading-tight font-semibold tracking-[-0.04em] text-foreground sm:text-4xl"
                >
                  {bookingFormContent.title}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                  {bookingFormContent.description}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-foreground">
                  {bookingFormContent.reassurance.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="flex size-5 items-center justify-center rounded-full bg-success text-[0.625rem] font-bold text-white"
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </header>
              <div className="space-y-4">
                <DiagnosticBookingForm
                  diagnosticSession={diagnosticSession}
                  defaultValues={{
                    firstName: answers.contact.firstName,
                    email: answers.contact.email,
                    canton: answers.canton,
                  }}
                  onSubmit={setLeadSubmission}
                />
                {leadSubmission ? (
                  <div className="rounded-2xl border border-primary/15 bg-surface p-5 shadow-lg sm:p-7">
                    <p className="text-sm font-semibold text-foreground">
                      Votre rapport A4 est prêt.
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Utilisez la boîte de dialogue d’impression pour l’enregistrer en
                      PDF.
                    </p>
                    <Button
                      size="lg"
                      className="mt-4 w-full"
                      onClick={() =>
                        printDiagnosticReport(diagnosticSession, leadSubmission.contact)
                      }
                    >
                      {resultContent.cta.download}
                    </Button>
                  </div>
                ) : null}
              </div>
            </div>
          </m.section>
        </Container>
      </section>
    </LazyMotion>
  );
}
