import { crmContent } from "@/lib/crm/config";
import type { CrmDashboardMetrics } from "@/types/crm";

export function CrmMetrics({ metrics }: { metrics: CrmDashboardMetrics }) {
  const items = [
    { key: "total", value: metrics.total, accent: "bg-primary" },
    { key: "pending", value: metrics.pending, accent: "bg-warning" },
    { key: "active", value: metrics.active, accent: "bg-info" },
    { key: "converted", value: metrics.converted, accent: "bg-success" },
  ] as const;

  return (
    <section
      aria-label="Indicateurs CRM"
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {items.map((item) => (
        <div
          key={item.key}
          className="relative overflow-hidden rounded-xl border border-border bg-surface p-4 shadow-xs sm:p-5"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 w-1 ${item.accent}`}
          />
          <p className="text-xs font-medium text-muted-foreground">
            {crmContent.metrics[item.key]}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground sm:text-3xl">
            {item.value}
          </p>
        </div>
      ))}
    </section>
  );
}
