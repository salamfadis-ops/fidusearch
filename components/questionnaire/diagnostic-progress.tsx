import { DIAGNOSTIC_PHASES } from "@/lib/questionnaire/experience";
import { cn } from "@/lib/utils";

type DiagnosticProgressProps = {
  activePhase: number;
  progress: number;
};

export function DiagnosticProgress({ activePhase, progress }: DiagnosticProgressProps) {
  const currentPhase = DIAGNOSTIC_PHASES[activePhase] ?? DIAGNOSTIC_PHASES[0];

  return (
    <div>
      <div className="flex items-center justify-between gap-4 text-xs font-medium">
        <span className="text-foreground">{currentPhase.label}</span>
        <span className="text-muted-foreground">
          {activePhase + 1}/{DIAGNOSTIC_PHASES.length} · {Math.round(progress)}%
        </span>
      </div>
      <div className="mt-3 grid grid-cols-6 gap-1.5" aria-hidden="true">
        {DIAGNOSTIC_PHASES.map((phase, index) => (
          <span
            key={phase.id}
            className={cn(
              "h-1.5 rounded-full transition-colors duration-300",
              index <= activePhase ? "bg-primary" : "bg-muted",
            )}
          />
        ))}
      </div>
      <ol
        className="mt-2 hidden grid-cols-6 gap-2 sm:grid"
        aria-label="Étapes du diagnostic"
      >
        {DIAGNOSTIC_PHASES.map((phase, index) => (
          <li
            key={phase.id}
            aria-current={index === activePhase ? "step" : undefined}
            className={cn(
              "text-[0.625rem] leading-4",
              index === activePhase
                ? "font-semibold text-foreground"
                : index < activePhase
                  ? "text-primary"
                  : "text-muted-foreground",
            )}
          >
            {phase.label}
          </li>
        ))}
      </ol>
      <div
        role="progressbar"
        aria-label="Progression du diagnostic"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        className="sr-only"
      />
    </div>
  );
}
