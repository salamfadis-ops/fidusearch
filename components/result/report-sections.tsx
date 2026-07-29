import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { resultContent } from "@/lib/result/content";
import {
  getActivityDomainLabel,
  getAlertLevel,
  getStageLabel,
  getTimelineLabel,
} from "@/lib/result/presentation";
import { cn } from "@/lib/utils";
import type { CompletedQuestionnaireAnswers } from "@/types/questionnaire";
import type {
  DiagnosticReport,
  ReportAlertLevel,
  ReportItem,
  ReportPriority,
} from "@/types/report";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 text-xl leading-tight font-semibold tracking-[-0.025em] text-foreground sm:text-2xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PriorityBadge({ priority }: { priority: ReportPriority }) {
  const variants = {
    urgent: "danger",
    important: "warning",
    optimization: "primary",
  } as const;

  return (
    <Badge variant={variants[priority]} size="sm">
      {resultContent.priorities.labels[priority]}
    </Badge>
  );
}

function AlertBadge({ level }: { level: ReportAlertLevel }) {
  const variants = {
    information: "info",
    attention: "warning",
    important: "warning",
    urgent: "danger",
  } as const;

  return (
    <Badge variant={variants[level]} size="sm">
      {resultContent.alerts.labels[level]}
    </Badge>
  );
}

export function ProjectSummary({
  answers,
  report,
}: {
  answers: CompletedQuestionnaireAnswers;
  report: DiagnosticReport;
}) {
  const facts = [
    { label: resultContent.summary.objective, value: getStageLabel(answers.stage) },
    {
      label: resultContent.summary.activity,
      value: getActivityDomainLabel(answers.activityDomain),
    },
    { label: resultContent.summary.canton, value: answers.canton },
    {
      label: resultContent.summary.legalForm,
      value: report.legalFormRecommendations.primary.label,
    },
    {
      label: resultContent.summary.timeline,
      value: getTimelineLabel(answers.timeline),
    },
  ];

  return (
    <section
      aria-labelledby="project-summary-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8"
    >
      <SectionHeading
        id="project-summary-title"
        eyebrow={resultContent.summary.eyebrow}
        title={resultContent.summary.title}
        description={resultContent.summary.description}
      />
      <dl className="mt-6 grid gap-px overflow-hidden rounded-xl bg-border sm:grid-cols-2 lg:grid-cols-5">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-surface-subtle p-4">
            <dt className="text-xs text-muted-foreground">{fact.label}</dt>
            <dd className="mt-1.5 text-sm leading-5 font-semibold text-foreground">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 rounded-lg border border-border bg-surface-subtle p-4">
        <p className="text-xs font-medium text-muted-foreground">
          {resultContent.summary.declaredActivity}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-foreground">{answers.activity}</p>
      </div>
    </section>
  );
}

export function ScoreCard({ report }: { report: DiagnosticReport }) {
  const score = report.score;

  return (
    <section
      aria-labelledby="score-title"
      className="rounded-2xl border border-border/80 bg-surface p-6 shadow-lg sm:p-8"
    >
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            {resultContent.score.eyebrow}
          </p>
          <h2 id="score-title" className="mt-2 text-lg font-semibold tracking-[-0.02em]">
            {resultContent.score.title}
          </h2>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
            {resultContent.score.description}
          </p>
        </div>
        <div
          role="meter"
          aria-label={`${resultContent.score.title} : ${score.score} sur 100`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={score.score}
          className="grid size-24 shrink-0 place-items-center rounded-full p-2 shadow-sm sm:size-28"
          style={{
            background: `conic-gradient(var(--ds-primary) ${score.score}%, var(--ds-muted) 0)`,
          }}
        >
          <div className="grid size-full place-items-center rounded-full bg-surface text-center">
            <span className="text-2xl leading-none font-semibold tracking-[-0.04em] sm:text-3xl">
              {score.score}
            </span>
            <span className="-mt-4 text-[0.625rem] text-muted-foreground uppercase">
              {resultContent.score.outOf}
            </span>
          </div>
        </div>
      </div>
      <Badge variant="primary" className="mt-5">
        {score.label}
      </Badge>
      <div className="mt-5 rounded-lg border border-primary/10 bg-brand-soft p-4">
        <p className="text-xs font-semibold text-brand-soft-foreground">
          {resultContent.score.why}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-brand-soft-foreground">
          {score.explanation}
        </p>
      </div>
      <div className="mt-6 space-y-3.5">
        {score.components.map((component) => {
          const percentage = Math.round((component.points / component.maximum) * 100);

          return (
            <div key={component.id}>
              <div className="mb-1.5 flex justify-between gap-4 text-xs">
                <span className="text-muted-foreground">{component.label}</span>
                <span className="font-medium text-foreground">
                  {component.points}/{component.maximum}
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-500 ease-standard"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {report.analysis.attentionPoints.length ? (
        <div className="mt-6 border-t border-border pt-5">
          <p className="text-xs font-semibold text-foreground">
            {resultContent.score.improve}
          </p>
          <ul className="mt-2 space-y-2 text-sm leading-6 text-muted-foreground">
            {report.analysis.attentionPoints.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="text-primary">
                  →
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export function Strengths({ strengths }: { strengths: string[] }) {
  const items = strengths.length ? strengths : [resultContent.strengths.empty];

  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8">
      <SectionHeading
        id="alerts-title"
        eyebrow={resultContent.strengths.eyebrow}
        title={resultContent.strengths.title}
      />
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-foreground">
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-[0.625rem] font-bold text-success-foreground"
            >
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Alerts({ alerts }: { alerts: ReportItem[] }) {
  return (
    <section
      aria-labelledby="alerts-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8"
    >
      <SectionHeading
        id="roadmap-title"
        eyebrow={resultContent.alerts.eyebrow}
        title={resultContent.alerts.title}
        description={resultContent.alerts.description}
      />
      {alerts.length ? (
        <ul className="mt-6 space-y-3">
          {alerts.map((alert) => {
            const level = getAlertLevel(alert);

            return (
              <li
                key={alert.id}
                className={cn(
                  "rounded-lg border p-4",
                  level === "urgent"
                    ? "border-danger/20 bg-danger-soft"
                    : level === "information"
                      ? "border-info/20 bg-info-soft"
                      : "border-warning/20 bg-warning-soft",
                )}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <AlertBadge level={level} />
                  <h3 className="text-sm font-semibold text-foreground">{alert.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-foreground/80">
                  {alert.description}
                </p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">
                  <strong className="font-semibold text-foreground">
                    {resultContent.alerts.risk} :
                  </strong>{" "}
                  {alert.riskAvoided}
                </p>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-5 text-sm leading-6 text-muted-foreground">
          {resultContent.alerts.empty}
        </p>
      )}
    </section>
  );
}

export function Roadmap({ items }: { items: ReportItem[] }) {
  return (
    <section
      aria-labelledby="roadmap-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8"
    >
      <SectionHeading
        eyebrow={resultContent.roadmap.eyebrow}
        title={resultContent.roadmap.title}
        description={resultContent.roadmap.description}
      />
      <ol className="mt-7 ml-4 border-l border-border">
        {items.map((item) => (
          <li key={item.id} className="relative pb-8 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-4 flex size-8 items-center justify-center rounded-full border-4 border-surface bg-primary font-mono text-xs font-semibold text-primary-foreground"
            >
              {item.order}
            </span>
            <p className="text-xs font-semibold tracking-[0.1em] text-primary uppercase">
              {resultContent.roadmap.step(item.order)}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <PriorityBadge priority={item.priority} />
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span>
                <strong className="font-semibold text-foreground">
                  {resultContent.roadmap.time} :
                </strong>{" "}
                {item.estimatedTime ?? "À confirmer"}
              </span>
              <span>{item.why}</span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function DocumentsChecklist({
  documents,
  preparedDocuments,
  onChange,
}: {
  documents: ReportItem[];
  preparedDocuments: Record<string, boolean>;
  onChange: (id: string, checked: boolean) => void;
}) {
  const preparedCount = documents.filter(
    (document) => preparedDocuments[document.id],
  ).length;

  return (
    <section
      aria-labelledby="documents-title"
      className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          id="documents-title"
          eyebrow={resultContent.documents.eyebrow}
          title={resultContent.documents.title}
          description={resultContent.documents.description}
        />
        <Badge variant="outline" aria-live="polite">
          {resultContent.documents.progress(preparedCount, documents.length)}
        </Badge>
      </div>
      <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-success transition-[width] duration-300 ease-standard"
          style={{
            width: `${documents.length ? (preparedCount / documents.length) * 100 : 0}%`,
          }}
        />
      </div>
      <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
        {documents.map((document) => {
          const checked = Boolean(preparedDocuments[document.id]);

          return (
            <li key={document.id}>
              <label
                className={cn(
                  "flex h-full cursor-pointer items-start gap-3 rounded-lg border p-4 transition-colors",
                  checked
                    ? "border-success/25 bg-success-soft"
                    : "border-border bg-surface-subtle hover:border-border-strong",
                )}
              >
                <Checkbox
                  checked={checked}
                  onChange={(event) => onChange(document.id, event.target.checked)}
                  aria-label={`${checked ? "Marquer comme non préparé" : "Marquer comme préparé"} : ${document.title}`}
                />
                <span className="min-w-0">
                  <span className="block text-sm leading-5 font-semibold text-foreground">
                    {document.title}
                  </span>
                  <span className="mt-1.5 block text-xs leading-5 text-muted-foreground">
                    {document.why}
                  </span>
                  <Badge
                    variant={document.priority === "urgent" ? "primary" : "neutral"}
                    size="sm"
                    className="mt-2"
                  >
                    {document.priority === "urgent"
                      ? resultContent.documents.required
                      : resultContent.documents.conditional}
                  </Badge>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function ReportItemCollection({
  items,
  eyebrow,
  title,
  description,
}: {
  items: ReportItem[];
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-6 shadow-md sm:p-8">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ul className="mt-6 grid gap-3 lg:grid-cols-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-border bg-surface-subtle p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <PriorityBadge priority={item.priority} />
              <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {item.description}
            </p>
            <dl className="mt-3 space-y-2 border-t border-border pt-3 text-xs leading-5">
              <div>
                <dt className="font-semibold text-foreground">
                  {resultContent.item.why}
                </dt>
                <dd className="text-muted-foreground">{item.why}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">
                  {resultContent.item.risk}
                </dt>
                <dd className="text-muted-foreground">{item.riskAvoided}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}
